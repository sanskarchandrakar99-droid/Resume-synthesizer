import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import {
  Award,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  TrendingUp,
  Briefcase,
  Layers,
  Code2,
  FileCheck2,
  Printer,
  ArrowLeft,
  ChevronRight,
  Zap,
  Target,
  UserCheck
} from 'lucide-react';

export default function AnalysisReport({ analysisData, onBackToUpload, onGoToDashboard }) {
  const { fileName, parsedData, analysis, createdAt } = analysisData || {};

  const atsScore = analysis?.atsScore || 85;
  const grade = analysis?.grade || 'A (Strong)';
  const breakdown = analysis?.scoreBreakdown || {
    formattingAndStructure: 22,
    keywordMatch: 20,
    actionVerbUsage: 16,
    quantifiableImpact: 12,
    skillsRelevance: 14,
  };

  useEffect(() => {
    if (atsScore >= 88) {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#6366f1', '#a855f7', '#38bdf8', '#10b981'],
      });
    }
  }, [atsScore]);

  const getScoreColor = (score) => {
    if (score >= 90) return '#10b981';
    if (score >= 80) return '#38bdf8';
    if (score >= 70) return '#f59e0b';
    return '#f43f5e';
  };

  const getScoreBadgeClass = (score) => {
    if (score >= 90) return 'badge-emerald';
    if (score >= 80) return 'badge-cyan';
    if (score >= 70) return 'badge-amber';
    return 'badge-rose';
  };

  // SVG Gauge calculations
  const radius = 64;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (atsScore / 100) * circumference;

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
      
      {/* Top Action Bar */}
      <div className="no-print" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
        <button
          onClick={onBackToUpload}
          className="btn-secondary"
          style={{ padding: '0.6rem 1.2rem', fontSize: '0.88rem' }}
        >
          <ArrowLeft size={16} />
          <span>Upload Another Resume</span>
        </button>

        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button
            onClick={() => window.print()}
            className="btn-secondary"
            style={{ padding: '0.6rem 1.2rem', fontSize: '0.88rem' }}
          >
            <Printer size={16} />
            <span>Export / Print PDF</span>
          </button>
          
          <button
            onClick={onGoToDashboard}
            className="btn-primary"
            style={{ padding: '0.6rem 1.4rem', fontSize: '0.88rem' }}
          >
            <Briefcase size={16} />
            <span>View in My Dashboard</span>
          </button>
        </div>
      </div>

      {/* Main Score Hero Card */}
      <div className="glass-card glow-border" style={{ padding: '2rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem', alignItems: 'center' }}>
          
          {/* Left: ATS Gauge */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
            <div style={{ position: 'relative', width: '160px', height: '160px', flexShrink: 0 }}>
              <svg width="160" height="160" viewBox="0 0 160 160" style={{ transform: 'rotate(-90deg)' }}>
                {/* Background Track */}
                <circle
                  cx="80"
                  cy="80"
                  r={radius}
                  stroke="rgba(255, 255, 255, 0.08)"
                  strokeWidth="12"
                  fill="transparent"
                />
                {/* Progress Circle */}
                <circle
                  className="ats-gauge-circle"
                  cx="80"
                  cy="80"
                  r={radius}
                  stroke={getScoreColor(atsScore)}
                  strokeWidth="12"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  strokeLinecap="round"
                  fill="transparent"
                />
              </svg>
              <div style={{
                position: 'absolute',
                inset: 0,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                <span style={{ fontSize: '2.5rem', fontWeight: 800, lineHeight: 1, color: '#fff' }}>
                  {atsScore}
                </span>
                <span style={{ fontSize: '0.75rem', fontWeight: 600, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  ATS Score
                </span>
              </div>
            </div>

            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.4rem' }}>
                <span className={`badge ${getScoreBadgeClass(atsScore)}`}>
                  <Award size={14} />
                  <span>Grade: {grade}</span>
                </span>
                <span className="badge badge-indigo">
                  {analysis?.seniorityLevel || 'Mid-Level Specialist'}
                </span>
              </div>
              <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#ffffff' }}>
                {fileName || 'Analyzed Resume'}
              </h2>
              <p style={{ color: '#94a3b8', fontSize: '0.85rem', marginTop: '0.25rem' }}>
                Contact: <span style={{ color: '#cbd5e1' }}>{parsedData?.contactInfo?.email || 'Detected'}</span> • {parsedData?.contactInfo?.phone || ''}
              </p>
            </div>
          </div>

          {/* Right: Sub-Score Breakdown Meters */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            <h4 style={{ fontSize: '0.9rem', color: '#cbd5e1', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              ATS Compatibility Breakdown
            </h4>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '0.2rem' }}>
                <span style={{ color: '#94a3b8' }}>Structure & Layout Formatting</span>
                <span style={{ fontWeight: 600, color: '#fff' }}>{breakdown.formattingAndStructure} / 25</span>
              </div>
              <div style={{ height: '6px', background: 'rgba(255,255,255,0.08)', borderRadius: '4px', overflow: 'hidden' }}>
                <div style={{ height: '100%', width: `${(breakdown.formattingAndStructure / 25) * 100}%`, background: '#38bdf8' }}></div>
              </div>
            </div>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '0.2rem' }}>
                <span style={{ color: '#94a3b8' }}>Technical Keyword Match</span>
                <span style={{ fontWeight: 600, color: '#fff' }}>{breakdown.keywordMatch} / 25</span>
              </div>
              <div style={{ height: '6px', background: 'rgba(255,255,255,0.08)', borderRadius: '4px', overflow: 'hidden' }}>
                <div style={{ height: '100%', width: `${(breakdown.keywordMatch / 25) * 100}%`, background: '#6366f1' }}></div>
              </div>
            </div>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '0.2rem' }}>
                <span style={{ color: '#94a3b8' }}>Action Verbs & Authority Phrasing</span>
                <span style={{ fontWeight: 600, color: '#fff' }}>{breakdown.actionVerbUsage} / 20</span>
              </div>
              <div style={{ height: '6px', background: 'rgba(255,255,255,0.08)', borderRadius: '4px', overflow: 'hidden' }}>
                <div style={{ height: '100%', width: `${(breakdown.actionVerbUsage / 20) * 100}%`, background: '#a855f7' }}></div>
              </div>
            </div>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '0.2rem' }}>
                <span style={{ color: '#94a3b8' }}>Quantifiable Metrics & Impact</span>
                <span style={{ fontWeight: 600, color: '#fff' }}>{breakdown.quantifiableImpact} / 15</span>
              </div>
              <div style={{ height: '6px', background: 'rgba(255,255,255,0.08)', borderRadius: '4px', overflow: 'hidden' }}>
                <div style={{ height: '100%', width: `${(breakdown.quantifiableImpact / 15) * 100}%`, background: '#ec4899' }}></div>
              </div>
            </div>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '0.2rem' }}>
                <span style={{ color: '#94a3b8' }}>Skills Breadth & Relevance</span>
                <span style={{ fontWeight: 600, color: '#fff' }}>{breakdown.skillsRelevance} / 15</span>
              </div>
              <div style={{ height: '6px', background: 'rgba(255,255,255,0.08)', borderRadius: '4px', overflow: 'hidden' }}>
                <div style={{ height: '100%', width: `${(breakdown.skillsRelevance / 15) * 100}%`, background: '#10b981' }}></div>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Synthesized Executive Summary */}
      <div className="glass-card" style={{ padding: '1.75rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.85rem' }}>
          <Sparkles size={20} color="#818cf8" />
          <h3 style={{ fontSize: '1.15rem', fontWeight: 700 }}>Synthesized AI Executive Summary</h3>
        </div>
        <p style={{ color: '#cbd5e1', fontSize: '0.95rem', lineHeight: '1.7', background: 'rgba(99, 102, 241, 0.06)', borderLeft: '3px solid #6366f1', padding: '1rem 1.25rem', borderRadius: '0 10px 10px 0' }}>
          {analysis?.executiveSummary}
        </p>
      </div>

      {/* Skills Matrix */}
      <div className="glass-card" style={{ padding: '1.75rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '0.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <Layers size={20} color="#38bdf8" />
            <h3 style={{ fontSize: '1.15rem', fontWeight: 700 }}>Extracted Skills & Competencies Matrix</h3>
          </div>
          <span className="badge badge-indigo">
            {(parsedData?.skills?.technical?.length || 0) + (parsedData?.skills?.tools?.length || 0)} Total Extracted
          </span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.25rem' }}>
          
          {/* Technical Skills */}
          <div className="glass-panel" style={{ padding: '1.2rem' }}>
            <div style={{ fontSize: '0.85rem', fontWeight: 700, color: '#a5b4fc', textTransform: 'uppercase', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <Code2 size={16} />
              <span>Core Technical ({parsedData?.skills?.technical?.length || 0})</span>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
              {parsedData?.skills?.technical?.length > 0 ? (
                parsedData.skills.technical.map((s, idx) => (
                  <span key={idx} className="skill-chip">{s}</span>
                ))
              ) : (
                <span style={{ color: '#64748b', fontSize: '0.85rem' }}>No core languages detected</span>
              )}
            </div>
          </div>

          {/* Tools & Cloud */}
          <div className="glass-panel" style={{ padding: '1.2rem' }}>
            <div style={{ fontSize: '0.85rem', fontWeight: 700, color: '#67e8f9', textTransform: 'uppercase', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <Target size={16} />
              <span>Tools, Cloud & DevOps ({parsedData?.skills?.tools?.length || 0})</span>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
              {parsedData?.skills?.tools?.length > 0 ? (
                parsedData.skills.tools.map((s, idx) => (
                  <span key={idx} className="skill-chip" style={{ borderColor: 'rgba(6, 182, 212, 0.2)' }}>{s}</span>
                ))
              ) : (
                <span style={{ color: '#64748b', fontSize: '0.85rem' }}>No tools detected</span>
              )}
            </div>
          </div>

          {/* Soft Skills */}
          <div className="glass-panel" style={{ padding: '1.2rem' }}>
            <div style={{ fontSize: '0.85rem', fontWeight: 700, color: '#6ee7b7', textTransform: 'uppercase', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <UserCheck size={16} />
              <span>Professional & Soft Skills ({parsedData?.skills?.softSkills?.length || 0})</span>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
              {parsedData?.skills?.softSkills?.length > 0 ? (
                parsedData.skills.softSkills.map((s, idx) => (
                  <span key={idx} className="skill-chip" style={{ borderColor: 'rgba(16, 185, 129, 0.2)' }}>{s}</span>
                ))
              ) : (
                <span style={{ color: '#64748b', fontSize: '0.85rem' }}>Standard professional attributes</span>
              )}
            </div>
          </div>

        </div>
      </div>

      {/* Two Column Grid: Strengths vs. Critical Improvements */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem' }}>
        
        {/* Strengths */}
        <div className="glass-card" style={{ padding: '1.75rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
            <div style={{ background: 'rgba(16, 185, 129, 0.15)', padding: '0.4rem', borderRadius: '8px' }}>
              <CheckCircle2 size={20} color="#10b981" />
            </div>
            <h3 style={{ fontSize: '1.15rem', fontWeight: 700 }}>Key Resume Strengths</h3>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {analysis?.topStrengths?.map((str, idx) => (
              <div key={idx} style={{
                background: 'rgba(16, 185, 129, 0.06)',
                border: '1px solid rgba(16, 185, 129, 0.2)',
                borderRadius: '10px',
                padding: '0.85rem 1rem',
                fontSize: '0.88rem',
                color: '#e2e8f0',
                display: 'flex',
                gap: '0.65rem',
                alignItems: 'flex-start'
              }}>
                <CheckCircle2 size={16} color="#34d399" style={{ flexShrink: 0, marginTop: '2px' }} />
                <span>{str}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Critical Improvements */}
        <div className="glass-card" style={{ padding: '1.75rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
            <div style={{ background: 'rgba(245, 158, 11, 0.15)', padding: '0.4rem', borderRadius: '8px' }}>
              <AlertTriangle size={20} color="#f59e0b" />
            </div>
            <h3 style={{ fontSize: '1.15rem', fontWeight: 700 }}>Actionable Improvements</h3>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {analysis?.criticalImprovements?.map((imp, idx) => (
              <div key={idx} style={{
                background: 'rgba(245, 158, 11, 0.06)',
                border: '1px solid rgba(245, 158, 11, 0.2)',
                borderRadius: '10px',
                padding: '0.85rem 1rem',
                fontSize: '0.88rem',
                color: '#e2e8f0',
                display: 'flex',
                gap: '0.65rem',
                alignItems: 'flex-start'
              }}>
                <AlertTriangle size={16} color="#fbbf24" style={{ flexShrink: 0, marginTop: '2px' }} />
                <span>{imp}</span>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Target Job Role Fit Predictor & Missing Keywords */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem' }}>
        
        {/* Role Match Prediction */}
        <div className="glass-card" style={{ padding: '1.75rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
            <TrendingUp size={20} color="#6366f1" />
            <h3 style={{ fontSize: '1.15rem', fontWeight: 700 }}>Target Job Role Compatibility</h3>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {analysis?.recommendedJobRoles?.map((role, idx) => (
              <div key={idx} className="glass-panel" style={{ padding: '0.9rem 1.1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem' }}>
                  <span style={{ fontWeight: 700, color: '#f8fafc', fontSize: '0.92rem' }}>{role.title}</span>
                  <span style={{ fontWeight: 800, color: role.matchPercentage >= 85 ? '#34d399' : '#38bdf8' }}>
                    {role.matchPercentage}% Match
                  </span>
                </div>
                <div style={{ height: '6px', background: 'rgba(255,255,255,0.08)', borderRadius: '4px', overflow: 'hidden', marginBottom: '0.45rem' }}>
                  <div style={{
                    height: '100%',
                    width: `${role.matchPercentage}%`,
                    background: role.matchPercentage >= 85 ? 'linear-gradient(90deg, #6366f1, #10b981)' : 'var(--primary-gradient)'
                  }}></div>
                </div>
                <p style={{ fontSize: '0.78rem', color: '#94a3b8' }}>{role.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Missing Keywords & Power Verbs */}
        <div className="glass-card" style={{ padding: '1.75rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
              <Zap size={20} color="#ec4899" />
              <h3 style={{ fontSize: '1.15rem', fontWeight: 700 }}>Keywords & High-Impact Verbs</h3>
            </div>

            <div style={{ marginBottom: '1.25rem' }}>
              <div style={{ fontSize: '0.82rem', fontWeight: 600, color: '#fda4af', textTransform: 'uppercase', marginBottom: '0.6rem' }}>
                High-Value Keywords to Add to Pass ATS:
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                {analysis?.missingKeywords?.map((kw, idx) => (
                  <span key={idx} className="badge badge-rose" style={{ fontSize: '0.8rem', padding: '0.35rem 0.65rem' }}>
                    + {kw}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <div style={{ fontSize: '0.82rem', fontWeight: 600, color: '#a5b4fc', textTransform: 'uppercase', marginBottom: '0.6rem' }}>
                Power Action Verbs Identified:
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                {analysis?.powerWordsFound?.map((pw, idx) => (
                  <span key={idx} className="badge badge-indigo" style={{ fontSize: '0.8rem', padding: '0.35rem 0.65rem' }}>
                    ✓ {pw}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div style={{ marginTop: '1.5rem', padding: '0.85rem', background: 'rgba(99, 102, 241, 0.08)', borderRadius: '10px', border: '1px dashed rgba(99, 102, 241, 0.3)' }}>
            <span style={{ fontSize: '0.8rem', color: '#cbd5e1' }}>
              💡 <strong>Pro Tip:</strong> Embedding 3-4 missing keywords in your Experience bullet points can boost ATS interview call rates by up to <strong>40%</strong>.
            </span>
          </div>
        </div>

      </div>

      {/* AI Bullet Point Rewrite Enhancements */}
      <div className="glass-card" style={{ padding: '1.75rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1.25rem' }}>
          <Sparkles size={20} color="#a855f7" />
          <div>
            <h3 style={{ fontSize: '1.15rem', fontWeight: 700 }}>AI Bullet Point Enhancements (Before vs. After)</h3>
            <p style={{ color: '#94a3b8', fontSize: '0.82rem' }}>
              Upgrade passive task descriptions into quantified executive achievement statements.
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {analysis?.bulletPointEnhancements?.map((enh, idx) => (
            <div key={idx} className="glass-panel" style={{ padding: '1.25rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem', marginBottom: '0.75rem' }}>
                
                {/* Original */}
                <div style={{ background: 'rgba(244, 63, 94, 0.06)', border: '1px solid rgba(244, 63, 94, 0.2)', padding: '0.85rem', borderRadius: '8px' }}>
                  <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#fda4af', textTransform: 'uppercase', marginBottom: '0.3rem' }}>
                    Original Draft (Passive)
                  </div>
                  <p style={{ fontSize: '0.85rem', color: '#cbd5e1', fontStyle: 'italic' }}>
                    "{enh.original}"
                  </p>
                </div>

                {/* Enhanced */}
                <div style={{ background: 'rgba(16, 185, 129, 0.08)', border: '1px solid rgba(16, 185, 129, 0.25)', padding: '0.85rem', borderRadius: '8px' }}>
                  <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#6ee7b7', textTransform: 'uppercase', marginBottom: '0.3rem' }}>
                    ✨ AI High-Impact Upgrade (Quantified)
                  </div>
                  <p style={{ fontSize: '0.85rem', color: '#ffffff', fontWeight: 500 }}>
                    "{enh.improved}"
                  </p>
                </div>

              </div>
              <div style={{ fontSize: '0.78rem', color: '#94a3b8', background: 'rgba(0,0,0,0.2)', padding: '0.4rem 0.75rem', borderRadius: '6px' }}>
                <strong>Why this works:</strong> {enh.reason}
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
