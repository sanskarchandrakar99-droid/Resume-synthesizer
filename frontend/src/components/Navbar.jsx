import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Sparkles, FileText, LayoutDashboard, User, LogOut, ShieldCheck, ArrowRight } from 'lucide-react';

export default function Navbar({ currentView, setCurrentView }) {
  const { user, logout, openAuth } = useAuth();

  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-slate-950/70 border-b border-white/10">
      <div className="container-custom">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '76px' }}>
          
          {/* Brand Logo */}
          <div 
            style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer' }}
            onClick={() => setCurrentView('synthesize')}
          >
            <div style={{ 
              width: '42px', 
              height: '42px', 
              borderRadius: '12px', 
              background: 'linear-gradient(135deg, #6366f1 0%, #a855f7 100%)', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              boxShadow: '0 0 20px rgba(99, 102, 241, 0.45)'
            }}>
              <Sparkles size={22} color="#ffffff" />
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <span style={{ fontSize: '1.25rem', fontWeight: 800, letterSpacing: '-0.02em', color: '#fff' }}>Synthi<span className="gradient-text">CV</span></span>
                <span className="badge badge-indigo" style={{ fontSize: '0.65rem', padding: '0.1rem 0.45rem' }}>AI 2.0</span>
              </div>
              <p style={{ fontSize: '0.75rem', color: '#94a3b8', marginTop: '-2px' }}>Resume Synthesizer & Career Hub</p>
            </div>
          </div>

          {/* Navigation Items */}
          <nav style={{ display: 'flex', alignItems: 'center', gap: '1.75rem' }}>
            <button
              onClick={() => setCurrentView('synthesize')}
              style={{
                background: 'none',
                border: 'none',
                color: currentView === 'synthesize' ? '#818cf8' : '#94a3b8',
                fontWeight: currentView === 'synthesize' ? 600 : 500,
                fontSize: '0.92rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
                padding: '0.4rem 0.6rem',
                borderRadius: '8px',
                transition: 'color 0.2s',
              }}
            >
              <FileText size={17} />
              <span>Resume Synthesizer</span>
            </button>

            <button
              onClick={() => {
                if (!user) {
                  openAuth('login');
                } else {
                  setCurrentView('dashboard');
                }
              }}
              style={{
                background: 'none',
                border: 'none',
                color: currentView === 'dashboard' ? '#818cf8' : '#94a3b8',
                fontWeight: currentView === 'dashboard' ? 600 : 500,
                fontSize: '0.92rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
                padding: '0.4rem 0.6rem',
                borderRadius: '8px',
                transition: 'color 0.2s',
              }}
            >
              <LayoutDashboard size={17} />
              <span>User Dashboard</span>
            </button>
          </nav>

          {/* User Profile / Auth Action */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
            {user ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div style={{ 
                  background: 'rgba(255,255,255,0.05)', 
                  border: '1px solid rgba(255,255,255,0.1)', 
                  borderRadius: '12px', 
                  padding: '0.4rem 0.85rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.6rem'
                }}>
                  <div style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '8px',
                    background: 'linear-gradient(135deg, #06b6d4, #6366f1)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 700,
                    fontSize: '0.85rem',
                    color: '#fff'
                  }}>
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                  <div style={{ textAlign: 'left' }}>
                    <div style={{ fontSize: '0.85rem', fontWeight: 600, color: '#fff', lineHeight: 1.2 }}>
                      {user.name}
                    </div>
                    <div style={{ fontSize: '0.7rem', color: '#38bdf8' }}>
                      {user.targetRole || 'Candidate'}
                    </div>
                  </div>
                </div>

                <button
                  onClick={logout}
                  title="Log out"
                  style={{
                    background: 'rgba(244, 63, 94, 0.1)',
                    border: '1px solid rgba(244, 63, 94, 0.25)',
                    color: '#fda4af',
                    padding: '0.5rem',
                    borderRadius: '10px',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <LogOut size={16} />
                </button>
              </div>
            ) : (
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <button
                  onClick={() => openAuth('login')}
                  className="btn-secondary"
                  style={{ padding: '0.55rem 1.1rem', fontSize: '0.88rem' }}
                >
                  Log In
                </button>
                <button
                  onClick={() => openAuth('register')}
                  className="btn-primary"
                  style={{ padding: '0.55rem 1.2rem', fontSize: '0.88rem' }}
                >
                  <span>Sign Up</span>
                  <ArrowRight size={15} />
                </button>
              </div>
            )}
          </div>

        </div>
      </div>
    </header>
  );
}
