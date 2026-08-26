const mongoose = require('mongoose');

const ResumeAnalysisSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    fileName: {
      type: String,
      required: true,
    },
    fileType: {
      type: String,
      default: 'pdf',
    },
    fileSize: {
      type: Number,
      default: 0,
    },
    rawText: {
      type: String,
      default: '',
    },
    parsedData: {
      contactInfo: {
        name: String,
        email: String,
        phone: String,
        linkedin: String,
        github: String,
        location: String,
      },
      skills: {
        technical: [String],
        softSkills: [String],
        tools: [String],
        languages: [String],
      },
      education: [
        {
          degree: String,
          institution: String,
          year: String,
          details: String,
        },
      ],
      experience: [
        {
          role: String,
          company: String,
          duration: String,
          highlights: [String],
        },
      ],
      certifications: [String],
    },
    analysis: {
      atsScore: {
        type: Number,
        min: 0,
        max: 100,
        required: true,
      },
      grade: {
        type: String,
        enum: ['A+ (Elite)', 'A (Strong)', 'B (Good)', 'C (Average)', 'D (Needs Work)'],
        default: 'B (Good)',
      },
      scoreBreakdown: {
        keywordMatch: Number,
        formattingAndStructure: Number,
        actionVerbUsage: Number,
        quantifiableImpact: Number,
        skillsRelevance: Number,
      },
      executiveSummary: String,
      seniorityLevel: String,
      topStrengths: [String],
      criticalImprovements: [String],
      missingKeywords: [String],
      powerWordsFound: [String],
      recommendedJobRoles: [
        {
          title: String,
          matchPercentage: Number,
          description: String,
        },
      ],
      bulletPointEnhancements: [
        {
          original: String,
          improved: String,
          reason: String,
        },
      ],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('ResumeAnalysis', ResumeAnalysisSchema);
