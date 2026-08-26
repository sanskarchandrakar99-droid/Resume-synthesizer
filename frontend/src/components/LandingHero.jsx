import React from 'react';
import { Sparkles, ArrowRight, ShieldCheck, Zap, Award, Target, CheckCircle2 } from 'lucide-react';

export default function LandingHero({ onGetStarted, onLoadSample }) {
  return (
    <div style={{ marginBottom: '2.5rem' }}>
      
      {/* Top Banner */}
      <div style={{ textAlign: 'center', maxWidth: '820px', margin: '0 auto 2.5rem' }}>
        
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.5rem',
          padding: '0.4rem 1rem',
          borderRadius: '999px',
          background: 'rgba(99, 102, 241, 0.12)',
          border: '1px solid rgba(99, 102, 241, 0.3)',
          marginBottom: '1.25rem',
          boxShadow: '0 0 20px rgba(99, 102, 241, 0.2)'
        }}>
          <Sparkles size={16} color="#818cf8" />
          <span style={{ fontSize: '0.85rem', fontWeight: 600, color: '#c7d2fe' }}>
            Next-Gen Resume Synthesizer & ATS Career Intelligence
          </span>
        </div>

        <h1 style={{ fontSize: 'clamp(2.2rem, 5vw, 3.4rem)', fontWeight: 800, lineHeight: 1.15, marginBottom: '1.25rem' }}>
          Synthesize Your Resume with <span className="gradient-text">AI Precision</span>
        </h1>

        <p style={{ color: '#94a3b8', fontSize: '1.1rem', lineHeight: 1.6, maxWidth: '680px', margin: '0 auto 1.75rem' }}>
          Analyze formatting, compute your live ATS compatibility score, categorize core technical proficiencies, and rewrite passive bullet points into high-impact executive statements.
        </p>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
          <button
            onClick={onGetStarted}
            className="btn-primary"
            style={{ padding: '0.85rem 1.85rem', fontSize: '1rem' }}
          >
            <span>Upload & Synthesize Resume</span>
            <ArrowRight size={18} />
          </button>

          <button
            onClick={onLoadSample}
            className="btn-secondary"
            style={{ padding: '0.85rem 1.6rem', fontSize: '1rem' }}
          >
            <Sparkles size={17} color="#38bdf8" />
            <span>Try Sample Resume Demo</span>
          </button>
        </div>

        {/* Mini Trust Indicators */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1.75rem', marginTop: '1.75rem', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#cbd5e1', fontSize: '0.82rem' }}>
            <CheckCircle2 size={15} color="#10b981" />
            <span>Multi-Format (PDF, DOCX, TXT)</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#cbd5e1', fontSize: '0.82rem' }}>
            <CheckCircle2 size={15} color="#10b981" />
            <span>MongoDB Database Persistence</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#cbd5e1', fontSize: '0.82rem' }}>
            <CheckCircle2 size={15} color="#10b981" />
            <span>JWT Secure User Auth</span>
          </div>
        </div>

      </div>

      {/* 3 Feature Pillars */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.25rem' }}>
        
        <div className="glass-card" style={{ padding: '1.5rem' }}>
          <div style={{
            width: '44px',
            height: '44px',
            borderRadius: '12px',
            background: 'rgba(99, 102, 241, 0.15)',
            border: '1px solid rgba(99, 102, 241, 0.3)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '1rem'
          }}>
            <Award size={22} color="#818cf8" />
          </div>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '0.4rem' }}>
            ATS Compatibility Scoring
          </h3>
          <p style={{ fontSize: '0.85rem', color: '#94a3b8', lineHeight: 1.5 }}>
            Granular 0–100% rating based on keyword density, quantifiable achievements, active phrasing, and section architecture.
          </p>
        </div>

        <div className="glass-card" style={{ padding: '1.5rem' }}>
          <div style={{
            width: '44px',
            height: '44px',
            borderRadius: '12px',
            background: 'rgba(6, 182, 212, 0.15)',
            border: '1px solid rgba(6, 182, 212, 0.3)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '1rem'
          }}>
            <Zap size={22} color="#38bdf8" />
          </div>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '0.4rem' }}>
            Skills & Keyword Extraction
          </h3>
          <p style={{ fontSize: '0.85rem', color: '#94a3b8', lineHeight: 1.5 }}>
            Automated categorisation into Technical stacks, DevOps/Cloud tooling, and Soft Skills, revealing missing high-value terms.
          </p>
        </div>

        <div className="glass-card" style={{ padding: '1.5rem' }}>
          <div style={{
            width: '44px',
            height: '44px',
            borderRadius: '12px',
            background: 'rgba(168, 85, 247, 0.15)',
            border: '1px solid rgba(168, 85, 247, 0.3)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '1rem'
          }}>
            <Target size={22} color="#c084fc" />
          </div>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '0.4rem' }}>
            Personal Career Dashboard
          </h3>
          <p style={{ fontSize: '0.85rem', color: '#94a3b8', lineHeight: 1.5 }}>
            Save, track, compare, and export all your resume synthesis iterations securely under your authenticated user account.
          </p>
        </div>

      </div>

    </div>
  );
}
