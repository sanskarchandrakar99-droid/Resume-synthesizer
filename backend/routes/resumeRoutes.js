const express = require('express');
const router = express.Router();
const multer = require('multer');
const authMiddleware = require('../middleware/auth');
const synthesizerService = require('../services/synthesizerService');
const ResumeAnalysis = require('../models/ResumeAnalysis');
const { isMongoConnected, localDB } = require('../data/db');

// Multer memory storage configuration
const storage = multer.memoryStorage();
const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB limit
  fileFilter: (req, file, cb) => {
    const allowedTypes = [
      'application/pdf',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'application/msword',
      'text/plain',
      'text/markdown'
    ];
    if (allowedTypes.includes(file.mimetype) || file.originalname.match(/\.(pdf|docx|doc|txt|md)$/i)) {
      cb(null, true);
    } else {
      cb(new Error('Only .pdf, .docx, .doc, and .txt files are supported.'));
    }
  },
});

// 1. UPLOAD AND SYNTHESIZE RESUME FILE
router.post('/upload', authMiddleware, upload.single('resume'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'Please upload a resume file.' });
    }

    const { targetRole } = req.body;
    const effectiveTargetRole = targetRole || req.user.targetRole || 'Full Stack Developer';

    // Extract text
    const extractedText = await synthesizerService.extractTextFromBuffer(
      req.file.buffer,
      req.file.mimetype,
      req.file.originalname
    );

    if (!extractedText || extractedText.trim().length < 30) {
      return res.status(400).json({
        success: false,
        message: 'Could not extract readable text from the file. Please ensure the file is not scanned/image-only or try pasting the text directly.',
      });
    }

    // Synthesize & Analyze
    const synthesizedResult = synthesizerService.synthesizeResume(
      extractedText,
      req.file.originalname,
      effectiveTargetRole
    );

    // Save record
    if (isMongoConnected) {
      const newAnalysis = await ResumeAnalysis.create({
        userId: req.user.id,
        fileName: req.file.originalname,
        fileType: req.file.originalname.split('.').pop(),
        fileSize: req.file.size,
        rawText: synthesizedResult.rawText,
        parsedData: synthesizedResult.parsedData,
        analysis: synthesizedResult.analysis,
      });

      return res.status(201).json({
        success: true,
        message: 'Resume analyzed and synthesized successfully!',
        data: newAnalysis,
      });
    } else {
      const analyses = localDB.getAnalyses();
      const newRecord = {
        _id: `analysis_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        userId: req.user.id,
        fileName: req.file.originalname,
        fileType: req.file.originalname.split('.').pop(),
        fileSize: req.file.size,
        rawText: synthesizedResult.rawText,
        parsedData: synthesizedResult.parsedData,
        analysis: synthesizedResult.analysis,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      analyses.unshift(newRecord);
      localDB.saveAnalyses(analyses);

      return res.status(201).json({
        success: true,
        message: 'Resume analyzed and synthesized successfully!',
        data: newRecord,
      });
    }
  } catch (err) {
    console.error('Resume Upload Error:', err);
    return res.status(500).json({
      success: false,
      message: 'Failed to process resume: ' + err.message,
    });
  }
});

// 2. ANALYZE DIRECT TEXT INPUT
router.post('/analyze-text', authMiddleware, async (req, res) => {
  try {
    const { text, fileName, targetRole } = req.body;

    if (!text || text.trim().length < 40) {
      return res.status(400).json({
        success: false,
        message: 'Please provide valid resume text of at least 40 characters.',
      });
    }

    const effectiveTargetRole = targetRole || req.user.targetRole || 'Full Stack Developer';
    const effectiveFileName = fileName || 'Resume_Text_Input.txt';

    const synthesizedResult = synthesizerService.synthesizeResume(
      text,
      effectiveFileName,
      effectiveTargetRole
    );

    if (isMongoConnected) {
      const newAnalysis = await ResumeAnalysis.create({
        userId: req.user.id,
        fileName: effectiveFileName,
        fileType: 'txt',
        fileSize: Buffer.byteLength(text, 'utf8'),
        rawText: synthesizedResult.rawText,
        parsedData: synthesizedResult.parsedData,
        analysis: synthesizedResult.analysis,
      });

      return res.status(201).json({
        success: true,
        message: 'Resume synthesized successfully!',
        data: newAnalysis,
      });
    } else {
      const analyses = localDB.getAnalyses();
      const newRecord = {
        _id: `analysis_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        userId: req.user.id,
        fileName: effectiveFileName,
        fileType: 'txt',
        fileSize: Buffer.byteLength(text, 'utf8'),
        rawText: synthesizedResult.rawText,
        parsedData: synthesizedResult.parsedData,
        analysis: synthesizedResult.analysis,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      analyses.unshift(newRecord);
      localDB.saveAnalyses(analyses);

      return res.status(201).json({
        success: true,
        message: 'Resume synthesized successfully!',
        data: newRecord,
      });
    }
  } catch (err) {
    console.error('Resume Text Analysis Error:', err);
    return res.status(500).json({
      success: false,
      message: 'Failed to analyze text: ' + err.message,
    });
  }
});

// 3. GET ALL ANALYSES FOR CURRENT USER
router.get('/user', authMiddleware, async (req, res) => {
  try {
    const userId = req.user.id;

    if (isMongoConnected) {
      const analyses = await ResumeAnalysis.find({ userId }).sort({ createdAt: -1 });
      return res.json({ success: true, count: analyses.length, data: analyses });
    } else {
      const allAnalyses = localDB.getAnalyses();
      const userAnalyses = allAnalyses.filter((a) => a.userId === userId);
      return res.json({ success: true, count: userAnalyses.length, data: userAnalyses });
    }
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
});

// 4. GET SINGLE ANALYSIS DETAILS
router.get('/:id', authMiddleware, async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    if (isMongoConnected) {
      const record = await ResumeAnalysis.findOne({ _id: id, userId });
      if (!record) {
        return res.status(404).json({ success: false, message: 'Analysis not found' });
      }
      return res.json({ success: true, data: record });
    } else {
      const allAnalyses = localDB.getAnalyses();
      const record = allAnalyses.find((a) => a._id === id && a.userId === userId);
      if (!record) {
        return res.status(404).json({ success: false, message: 'Analysis not found' });
      }
      return res.json({ success: true, data: record });
    }
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
});

// 5. DELETE ANALYSIS
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    if (isMongoConnected) {
      const deleted = await ResumeAnalysis.findOneAndDelete({ _id: id, userId });
      if (!deleted) {
        return res.status(404).json({ success: false, message: 'Analysis not found or already deleted' });
      }
      return res.json({ success: true, message: 'Resume analysis deleted successfully' });
    } else {
      let allAnalyses = localDB.getAnalyses();
      const initialCount = allAnalyses.length;
      allAnalyses = allAnalyses.filter((a) => !(a._id === id && a.userId === userId));

      if (allAnalyses.length === initialCount) {
        return res.status(404).json({ success: false, message: 'Analysis not found' });
      }

      localDB.saveAnalyses(allAnalyses);
      return res.json({ success: true, message: 'Resume analysis deleted successfully' });
    }
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
});

// 6. SAMPLE RESUMES ENDPOINT (Provides instant demonstration data)
router.get('/data/sample-resume', (req, res) => {
  const sample = `Alex Rivera
Senior Full Stack Engineer
San Francisco, CA | alex.rivera@example.com | (555) 349-2810
LinkedIn: alexrivera-dev | GitHub: alexrivera

PROFESSIONAL SUMMARY
Dynamic Full Stack Software Engineer with 5+ years of experience engineering scalable microservices and intuitive web platforms. Adept in React, TypeScript, Node.js, and Cloud Infrastructure. Proven track record of reducing latency by 45% and leading cross-functional engineering sprints.

TECHNICAL SKILLS
• Languages: JavaScript, TypeScript, Python, SQL, HTML5, CSS3
• Frameworks & Libraries: React, Node.js, Express, Next.js, Tailwind, GraphQL
• Databases & Cloud: PostgreSQL, MongoDB, Redis, AWS (S3, EC2, Lambda), Docker
• Tools & Methodologies: Git, GitHub Actions, CI/CD, Agile, Scrum, Jest

PROFESSIONAL EXPERIENCE
Senior Software Engineer | Apex Cloud Solutions (2022 - Present)
• Architected enterprise microservices in Node.js and TypeScript handling 4.5M+ daily API transactions.
• Spearheaded frontend migration to Next.js and Tailwind, accelerating page load speeds by 52% and increasing user engagement by 28%.
• Automated deployment workflows with Docker and GitHub Actions, cutting release deployment cycle from 3 hours to 12 minutes.
• Mentored 6 junior and mid-level developers in test-driven development and modern state management.

Full Stack Developer | NexaTech Labs (2020 - 2022)
• Developed responsive SaaS dashboard features utilizing React, Redux, and Express.
• Optimized complex PostgreSQL queries and integrated Redis caching, boosting query performance by 60%.
• Collaborated in Agile bi-weekly sprints to launch 18 major product releases on schedule.

EDUCATION
Bachelor of Science in Computer Science | University of California, Berkeley (2016 - 2020)`;

  return res.json({
    success: true,
    sampleResumeText: sample,
  });
});

module.exports = router;
