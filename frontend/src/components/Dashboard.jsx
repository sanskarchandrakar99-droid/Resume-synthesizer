import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import {
  FileText,
  Award,
  TrendingUp,
  Clock,
  Trash2,
  Eye,
  Plus,
  Zap,
  CheckCircle,
  AlertCircle,
  Briefcase,
  Layers,
  Sparkles
} from 'lucide-react';

export default function Dashboard({ onSelectAnalysis, onUploadNew }) {
  const { user, token } = useAuth();
  const [analyses, setAnalyses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchAnalyses = async () => {
    if (!token) return;
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/resumes/user', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (data.success) {
        setAnalyses(data.data || []);
      } else {
        setError(data.message || 'Failed to load resume history.');
      }
    } catch (err) {
      setError('Could not connect to server.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAnalyses();
  }, [token]);

  const handleDelete = async (id, e) => {
    e.stopPropagation();
    if (!window.confirm('Are you sure you want to delete this resume analysis record?')) {
      return;
    }

    try {
      const res = await fetch(`/api/resumes/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (data.success) {
        setAnalyses(prev => prev.filter(item => (item._id || item.id) !== id));
      } else {
        alert(data.message || 'Failed to delete record.');
      }
    } catch (err) {
      alert('Error deleting resume analysis.');
    }
  };

  // Compute summary stats
  const totalCount = analyses.length;
  const highestScore = totalCount > 0 
    ? Math.max(...analyses.map(a => a.analysis?.atsScore || 0)) 
    : 0;
  const avgScore = totalCount > 0 
    ? Math.round(analyses.reduce((acc, curr) => acc + (curr.analysis?.atsScore || 0), 0) / totalCount) 
    : 0;

  // Aggregate unique skills across all resumes
  const allUniqueSkills = new Set();
  analyses.forEach(a => {
    (a.parsedData?.skills?.technical || []).forEach(s => allUniqueSkills.add(s));
    (a.parsedData?.skills?.tools || []).forEach(s => allUniqueSkills.add(s));
  });

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      
      {/* User Welcome & Quick Stats */}
      <div className="glass-card glow-border" style={{ padding: '2rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1.5rem', marginBottom: '2rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.4rem' }}>
              <span className="badge badge-indigo">Candidate Hub</span>
              <span style={{ fontSize: '0.8rem', color: '#94a3b8' }}>• Target: <strong style={{ color: '#38bdf8' }}>{user?.targetRole || 'Full Stack Engineer'}</strong></span>
            </div>
            <h2 style={{ fontSize: '1.85rem', fontWeight: 800 }}>
              Welcome back, <span className="gradient-text">{user?.name || 'Engineer'}</span>
            </h2>
            <p style={{ color: '#94a3b8', fontSize: '0.9rem', marginTop: '0.2rem' }}>
              Track your ATS performance benchmarks and manage synthesized career records.
            </p>
          </div>

          <button
            onClick={onUploadNew}
            className="btn-primary"
            style={{ padding: '0.8rem 1.6rem', fontSize: '0.95rem' }}
          >
            <Plus size={18} />
            <span>Synthesize New Resume</span>
          </button>
        </div>

        {/* 4 Stat Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.25rem' }}>
          
          <div className="glass-panel" style={{ padding: '1.25rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <span style={{ fontSize: '0.8rem', color: '#94a3b8', textTransform: 'uppercase', fontWeight: 600 }}>Total Resumes</span>
              <FileText size={18} color="#818cf8" />
            </div>
            <div style={{ fontSize: '2rem', fontWeight: 800, color: '#fff' }}>{totalCount}</div>
            <div style={{ fontSize: '0.75rem', color: '#38bdf8', marginTop: '0.2rem' }}>Stored in Database</div>
          </div>

          <div className="glass-panel" style={{ padding: '1.25rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <span style={{ fontSize: '0.8rem', color: '#94a3b8', textTransform: 'uppercase', fontWeight: 600 }}>Top ATS Score</span>
              <Award size={18} color="#10b981" />
            </div>
            <div style={{ fontSize: '2rem', fontWeight: 800, color: highestScore >= 80 ? '#34d399' : '#fff' }}>
              {highestScore > 0 ? `${highestScore}%` : 'N/A'}
            </div>
            <div style={{ fontSize: '0.75rem', color: '#6ee7b7', marginTop: '0.2rem' }}>
              {highestScore >= 90 ? 'Elite Match Tier' : highestScore >= 80 ? 'Strong Tier' : 'Needs Optimization'}
            </div>
          </div>

          <div className="glass-panel" style={{ padding: '1.25rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <span style={{ fontSize: '0.8rem', color: '#94a3b8', textTransform: 'uppercase', fontWeight: 600 }}>Average Score</span>
              <TrendingUp size={18} color="#38bdf8" />
            </div>
            <div style={{ fontSize: '2rem', fontWeight: 800, color: '#fff' }}>
              {avgScore > 0 ? `${avgScore}%` : 'N/A'}
            </div>
            <div style={{ fontSize: '0.75rem', color: '#94a3b8', marginTop: '0.2rem' }}>Across all uploaded iterations</div>
          </div>

          <div className="glass-panel" style={{ padding: '1.25rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <span style={{ fontSize: '0.8rem', color: '#94a3b8', textTransform: 'uppercase', fontWeight: 600 }}>Skills Tracked</span>
              <Layers size={18} color="#ec4899" />
            </div>
            <div style={{ fontSize: '2rem', fontWeight: 800, color: '#fff' }}>{allUniqueSkills.size}</div>
            <div style={{ fontSize: '0.75rem', color: '#fda4af', marginTop: '0.2rem' }}>Indexed across profile</div>
          </div>

        </div>
      </div>

      {/* Resume History List */}
      <div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Clock size={20} color="#818cf8" />
            <h3 style={{ fontSize: '1.3rem', fontWeight: 700 }}>Resume Synthesis History</h3>
          </div>
          <span style={{ fontSize: '0.85rem', color: '#94a3b8' }}>{totalCount} saved record{totalCount === 1 ? '' : 's'}</span>
        </div>

        {loading ? (
          <div className="glass-card" style={{ padding: '3rem', textAlign: 'center', color: '#94a3b8' }}>
            <Sparkles size={28} color="#818cf8" style={{ animation: 'pulse 1.5s infinite', margin: '0 auto 0.75rem' }} />
            <div>Loading your resume records...</div>
          </div>
        ) : error ? (
          <div className="glass-card" style={{ padding: '2rem', textAlign: 'center', color: '#fda4af' }}>
            <AlertCircle size={24} style={{ margin: '0 auto 0.5rem' }} />
            <div>{error}</div>
          </div>
        ) : analyses.length === 0 ? (
          <div className="glass-card" style={{ padding: '3.5rem 2rem', textAlign: 'center' }}>
            <FileText size={48} color="#64748b" style={{ margin: '0 auto 1rem' }} />
            <h4 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#fff', marginBottom: '0.5rem' }}>
              No Resumes Synthesized Yet
            </h4>
            <p style={{ color: '#94a3b8', fontSize: '0.9rem', maxWidth: '420px', margin: '0 auto 1.5rem' }}>
              Upload your first resume document (PDF, DOCX, TXT) to generate your full ATS score breakdown and career recommendations.
            </p>
            <button
              onClick={onUploadNew}
              className="btn-primary"
              style={{ padding: '0.75rem 1.75rem' }}
            >
              <Plus size={18} />
              <span>Upload Your First Resume</span>
            </button>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {analyses.map((item) => {
              const recordId = item._id || item.id;
              const ats = item.analysis?.atsScore || 0;
              const dateStr = item.createdAt ? new Date(item.createdAt).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
              }) : 'Recent';

              return (
                <div
                  key={recordId}
                  className="glass-card"
                  onClick={() => onSelectAnalysis(item)}
                  style={{
                    padding: '1.25rem 1.5rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    flexWrap: 'wrap',
                    gap: '1rem',
                    cursor: 'pointer',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', flex: 1, minWidth: '260px' }}>
                    <div style={{
                      width: '46px',
                      height: '46px',
                      borderRadius: '12px',
                      background: 'rgba(99, 102, 241, 0.15)',
                      border: '1px solid rgba(99, 102, 241, 0.3)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0
                    }}>
                      <FileText size={22} color="#818cf8" />
                    </div>

                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
                        <span style={{ fontSize: '1.05rem', fontWeight: 700, color: '#ffffff' }}>
                          {item.fileName || 'Resume Document'}
                        </span>
                        <span className={`badge ${ats >= 90 ? 'badge-emerald' : ats >= 80 ? 'badge-cyan' : 'badge-amber'}`}>
                          ATS {ats}% • {item.analysis?.grade || 'Graded'}
                        </span>
                      </div>
                      <div style={{ fontSize: '0.8rem', color: '#94a3b8', marginTop: '0.2rem' }}>
                        Analyzed on {dateStr} • {item.analysis?.seniorityLevel || 'Professional'}
                      </div>
                    </div>
                  </div>

                  {/* Skills Mini-Pills */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', maxWidth: '340px' }}>
                    {(item.parsedData?.skills?.technical || []).slice(0, 4).map((s, idx) => (
                      <span key={idx} className="skill-chip" style={{ fontSize: '0.75rem', padding: '0.2rem 0.5rem' }}>
                        {s}
                      </span>
                    ))}
                    {(item.parsedData?.skills?.technical || []).length > 4 && (
                      <span style={{ fontSize: '0.75rem', color: '#94a3b8', padding: '0.2rem 0.4rem' }}>
                        +{(item.parsedData?.skills?.technical || []).length - 4} more
                      </span>
                    )}
                  </div>

                  {/* Actions */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }} onClick={(e) => e.stopPropagation()}>
                    <button
                      onClick={() => onSelectAnalysis(item)}
                      className="btn-outline-cyan"
                      style={{ padding: '0.45rem 0.9rem', fontSize: '0.82rem' }}
                    >
                      <Eye size={15} />
                      <span>View Report</span>
                    </button>

                    <button
                      onClick={(e) => handleDelete(recordId, e)}
                      title="Delete Resume Record"
                      style={{
                        background: 'rgba(244, 63, 94, 0.1)',
                        border: '1px solid rgba(244, 63, 94, 0.25)',
                        color: '#fda4af',
                        padding: '0.5rem',
                        borderRadius: '8px',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>

                </div>
              );
            })}
          </div>
        )}
      </div>

    </div>
  );
}
