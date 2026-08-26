import React, { useState, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  UploadCloud, 
  FileText, 
  Sparkles, 
  CheckCircle2, 
  AlertCircle, 
  FileCode, 
  Zap, 
  Target, 
  ArrowRight,
  RefreshCw,
  Edit3
} from 'lucide-react';

export default function ResumeUpload({ onAnalysisComplete }) {
  const { user, token, openAuth } = useAuth();
  
  const [activeTab, setActiveTab] = useState('upload'); // 'upload' | 'paste'
  const [file, setFile] = useState(null);
  const [pasteText, setPasteText] = useState('');
  const [targetRole, setTargetRole] = useState(user?.targetRole || 'Full Stack Software Engineer');
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [processStep, setProcessStep] = useState(0);
  const [errorMsg, setErrorMsg] = useState('');
  
  const fileInputRef = useRef(null);

  const steps = [
    'Parsing file structure & extracting text...',
    'Extracting technical skills, tools & experience metrics...',
    'Evaluating ATS keywords & scoring compatibility...',
    'Synthesizing AI summary & generating improvement recommendations...'
  ];

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      validateAndSetFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      validateAndSetFile(e.target.files[0]);
    }
  };

  const validateAndSetFile = (selectedFile) => {
    setErrorMsg('');
    const validExtensions = ['.pdf', '.docx', '.doc', '.txt'];
    const hasValidExt = validExtensions.some(ext => selectedFile.name.toLowerCase().endsWith(ext));

    if (!hasValidExt) {
      setErrorMsg('Please select a valid resume document (.pdf, .docx, or .txt)');
      return;
    }

    if (selectedFile.size > 10 * 1024 * 1024) {
      setErrorMsg('File size must be under 10MB.');
      return;
    }

    setFile(selectedFile);
  };

  const runSynthesisAnimation = async () => {
    for (let i = 0; i < steps.length; i++) {
      setProcessStep(i);
      await new Promise(r => setTimeout(r, 450));
    }
  };

  const handleSubmit = async () => {
    if (!token) {
      openAuth('login');
      return;
    }

    setErrorMsg('');

    if (activeTab === 'upload') {
      if (!file) {
        setErrorMsg('Please select or drop a resume file first.');
        return;
      }

      setIsProcessing(true);
      const formData = new FormData();
      formData.append('resume', file);
      formData.append('targetRole', targetRole);

      try {
        const synthPromise = fetch('/api/resumes/upload', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${token}`,
          },
          body: formData,
        });

        await Promise.all([synthPromise, runSynthesisAnimation()]);
        const res = await synthPromise;
        const data = await res.json();

        if (!res.ok || !data.success) {
          throw new Error(data.message || 'Failed to analyze resume.');
        }

        onAnalysisComplete(data.data);
      } catch (err) {
        setErrorMsg(err.message || 'Error processing resume file.');
      } finally {
        setIsProcessing(false);
      }
    } else {
      // Paste text mode
      if (!pasteText || pasteText.trim().length < 40) {
        setErrorMsg('Please paste resume text of at least 40 characters.');
        return;
      }

      setIsProcessing(true);
      try {
        const synthPromise = fetch('/api/resumes/analyze-text', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            text: pasteText,
            fileName: 'Synthesized_Resume.txt',
            targetRole,
          }),
        });

        await Promise.all([synthPromise, runSynthesisAnimation()]);
        const res = await synthPromise;
        const data = await res.json();

        if (!res.ok || !data.success) {
          throw new Error(data.message || 'Failed to synthesize text.');
        }

        onAnalysisComplete(data.data);
      } catch (err) {
        setErrorMsg(err.message || 'Error synthesizing resume text.');
      } finally {
        setIsProcessing(false);
      }
    }
  };

  const handleLoadSample = async () => {
    try {
      const res = await fetch('/api/resumes/data/sample-resume');
      const data = await res.json();
      if (data.sampleResumeText) {
        setPasteText(data.sampleResumeText);
        setActiveTab('paste');
        setErrorMsg('');
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="glass-card glow-border" style={{ padding: '2.25rem', position: 'relative' }}>
      
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.5rem' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
            <div style={{
              padding: '0.35rem 0.75rem',
              borderRadius: '999px',
              background: 'rgba(99, 102, 241, 0.15)',
              border: '1px solid rgba(99, 102, 241, 0.3)',
              color: '#818cf8',
              fontSize: '0.8rem',
              fontWeight: 600,
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.35rem'
            }}>
              <Zap size={14} />
              <span>Instant AI Synthesis Engine</span>
            </div>
          </div>
          <h2 style={{ fontSize: '1.75rem', fontWeight: 800 }}>Upload or Paste Your Resume</h2>
          <p style={{ color: '#94a3b8', fontSize: '0.9rem', marginTop: '0.2rem' }}>
            Get an ATS score breakdown, categorized skills matrix, and actionable AI improvements.
          </p>
        </div>

        {/* 1-Click Sample Pre-fill Button */}
        <button
          type="button"
          onClick={handleLoadSample}
          className="btn-outline-cyan"
          style={{ fontSize: '0.85rem' }}
        >
          <Sparkles size={16} />
          <span>Load Ready Sample Resume</span>
        </button>
      </div>

      {/* Target Role Selector */}
      <div style={{
        background: 'rgba(15, 23, 42, 0.6)',
        border: '1px solid rgba(255, 255, 255, 0.08)',
        borderRadius: '12px',
        padding: '1rem 1.25rem',
        marginBottom: '1.5rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '0.75rem'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <Target size={20} color="#38bdf8" />
          <div>
            <div style={{ fontSize: '0.88rem', fontWeight: 600, color: '#f1f5f9' }}>Target Job Role Alignment</div>
            <div style={{ fontSize: '0.75rem', color: '#94a3b8' }}>Keywords and ATS scoring are tailored against this role</div>
          </div>
        </div>
        <select
          className="input-field"
          value={targetRole}
          onChange={(e) => setTargetRole(e.target.value)}
          style={{ maxWidth: '280px', cursor: 'pointer', padding: '0.5rem 0.85rem' }}
        >
          <option value="Full Stack Software Engineer">Full Stack Software Engineer</option>
          <option value="Frontend Engineer / UI Specialist">Frontend Engineer / UI Specialist</option>
          <option value="Backend & Cloud Systems Engineer">Backend & Cloud Systems Engineer</option>
          <option value="DevOps & Cloud Infrastructure Engineer">DevOps & Infrastructure Engineer</option>
          <option value="AI & Data Solutions Engineer">AI & Data Solutions Engineer</option>
        </select>
      </div>

      {/* Tab Selectors */}
      <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1.25rem' }}>
        <button
          type="button"
          onClick={() => setActiveTab('upload')}
          style={{
            flex: 1,
            padding: '0.75rem',
            borderRadius: '10px',
            border: '1px solid',
            borderColor: activeTab === 'upload' ? '#6366f1' : 'rgba(255,255,255,0.08)',
            background: activeTab === 'upload' ? 'rgba(99, 102, 241, 0.18)' : 'rgba(15, 23, 42, 0.5)',
            color: activeTab === 'upload' ? '#ffffff' : '#94a3b8',
            fontWeight: 600,
            fontSize: '0.9rem',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.5rem',
            transition: 'all 0.2s',
          }}
        >
          <UploadCloud size={18} />
          <span>Upload File (PDF / DOCX / TXT)</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('paste')}
          style={{
            flex: 1,
            padding: '0.75rem',
            borderRadius: '10px',
            border: '1px solid',
            borderColor: activeTab === 'paste' ? '#6366f1' : 'rgba(255,255,255,0.08)',
            background: activeTab === 'paste' ? 'rgba(99, 102, 241, 0.18)' : 'rgba(15, 23, 42, 0.5)',
            color: activeTab === 'paste' ? '#ffffff' : '#94a3b8',
            fontWeight: 600,
            fontSize: '0.9rem',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.5rem',
            transition: 'all 0.2s',
          }}
        >
          <Edit3 size={18} />
          <span>Paste Resume Text</span>
        </button>
      </div>

      {/* Error Message */}
      {errorMsg && (
        <div style={{
          background: 'rgba(244, 63, 94, 0.15)',
          border: '1px solid rgba(244, 63, 94, 0.3)',
          color: '#fda4af',
          padding: '0.75rem 1rem',
          borderRadius: '10px',
          fontSize: '0.88rem',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          marginBottom: '1.25rem',
        }}>
          <AlertCircle size={18} style={{ flexShrink: 0 }} />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Tab Content: Upload Zone */}
      {activeTab === 'upload' && (
        <div>
          <div
            className={`upload-dropzone ${isDragging ? 'dragging' : ''}`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
          >
            {isProcessing && <div className="scanner-line"></div>}

            <input
              type="file"
              ref={fileInputRef}
              style={{ display: 'none' }}
              accept=".pdf,.docx,.doc,.txt"
              onChange={handleFileChange}
            />

            <div style={{
              width: '64px',
              height: '64px',
              borderRadius: '20px',
              background: 'rgba(99, 102, 241, 0.15)',
              border: '1px solid rgba(99, 102, 241, 0.3)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 1rem',
            }}>
              <UploadCloud size={32} color="#818cf8" />
            </div>

            {file ? (
              <div>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(16, 185, 129, 0.15)', border: '1px solid rgba(16, 185, 129, 0.3)', padding: '0.4rem 0.85rem', borderRadius: '10px', color: '#6ee7b7', fontWeight: 600, fontSize: '0.9rem' }}>
                  <CheckCircle2 size={16} />
                  <span>{file.name}</span>
                  <span style={{ fontSize: '0.75rem', opacity: 0.8 }}>({(file.size / 1024).toFixed(1)} KB)</span>
                </div>
                <p style={{ fontSize: '0.8rem', color: '#94a3b8', marginTop: '0.5rem' }}>
                  Click to replace or drag in another file
                </p>
              </div>
            ) : (
              <div>
                <p style={{ fontSize: '1.05rem', fontWeight: 600, color: '#f8fafc', marginBottom: '0.35rem' }}>
                  Click to upload or drag & drop your resume
                </p>
                <p style={{ fontSize: '0.82rem', color: '#94a3b8' }}>
                  Supported Formats: <strong style={{ color: '#cbd5e1' }}>PDF, DOCX, TXT</strong> (Max 10MB)
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Tab Content: Direct Paste Text */}
      {activeTab === 'paste' && (
        <div>
          <textarea
            className="input-field"
            rows={10}
            placeholder="Paste your complete resume text here (including contact info, experience, education, and skills)..."
            value={pasteText}
            onChange={(e) => setPasteText(e.target.value)}
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.85rem',
              lineHeight: '1.5',
              resize: 'vertical',
            }}
          ></textarea>
        </div>
      )}

      {/* Processing Animation Modal / Box */}
      {isProcessing && (
        <div style={{
          marginTop: '1.5rem',
          background: 'rgba(15, 23, 42, 0.85)',
          border: '1px solid rgba(99, 102, 241, 0.35)',
          borderRadius: '14px',
          padding: '1.25rem',
          animation: 'fadeIn 0.3s ease-out'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
            <RefreshCw size={20} color="#38bdf8" style={{ animation: 'spin 1.5s linear infinite' }} />
            <span style={{ fontWeight: 700, color: '#fff', fontSize: '0.95rem' }}>
              Synthesizing Resume with AI...
            </span>
          </div>
          <div style={{
            height: '6px',
            width: '100%',
            background: 'rgba(255,255,255,0.08)',
            borderRadius: '4px',
            overflow: 'hidden',
            marginBottom: '0.75rem'
          }}>
            <div style={{
              height: '100%',
              width: `${((processStep + 1) / steps.length) * 100}%`,
              background: 'var(--primary-gradient)',
              transition: 'width 0.4s ease'
            }}></div>
          </div>
          <div style={{ fontSize: '0.82rem', color: '#94a3b8', fontStyle: 'italic' }}>
            {steps[processStep]}
          </div>
        </div>
      )}

      {/* Action Button */}
      <div style={{ marginTop: '1.5rem', display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
        <button
          type="button"
          disabled={isProcessing}
          onClick={handleSubmit}
          className="btn-primary"
          style={{ padding: '0.85rem 2rem', fontSize: '1rem' }}
        >
          <Sparkles size={18} />
          <span>{isProcessing ? 'Synthesizing...' : 'Synthesize Resume Now'}</span>
          <ArrowRight size={18} />
        </button>
      </div>

    </div>
  );
}
