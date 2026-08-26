import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import AuthModal from './components/AuthModal';
import LandingHero from './components/LandingHero';
import ResumeUpload from './components/ResumeUpload';
import AnalysisReport from './components/AnalysisReport';
import Dashboard from './components/Dashboard';
import { Database, Shield, Zap, Sparkles } from 'lucide-react';

function MainApp() {
  const { user, openAuth } = useAuth();
  const [currentView, setCurrentView] = useState('synthesize'); // 'synthesize' | 'report' | 'dashboard'
  const [currentAnalysis, setCurrentAnalysis] = useState(null);

  const handleAnalysisComplete = (data) => {
    setCurrentAnalysis(data);
    setCurrentView('report');
  };

  const handleSelectFromDashboard = (analysisItem) => {
    setCurrentAnalysis(analysisItem);
    setCurrentView('report');
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Navigation */}
      <Navbar currentView={currentView} setCurrentView={setCurrentView} />

      {/* Main Container */}
      <main style={{ flex: 1, padding: '2.5rem 0' }}>
        <div className="container-custom">
          
          {/* VIEW 1: RESUME SYNTHESIZER & UPLOAD */}
          {currentView === 'synthesize' && (
            <div>
              <LandingHero
                onGetStarted={() => {
                  window.scrollTo({ top: 400, behavior: 'smooth' });
                }}
                onLoadSample={() => {
                  if (!user) {
                    openAuth('login');
                  }
                  window.scrollTo({ top: 400, behavior: 'smooth' });
                }}
              />

              <div style={{ maxWidth: '880px', margin: '0 auto' }}>
                <ResumeUpload onAnalysisComplete={handleAnalysisComplete} />
              </div>
            </div>
          )}

          {/* VIEW 2: DETAILED ANALYSIS & SYNTHESIS REPORT */}
          {currentView === 'report' && currentAnalysis && (
            <AnalysisReport
              analysisData={currentAnalysis}
              onBackToUpload={() => setCurrentView('synthesize')}
              onGoToDashboard={() => setCurrentView('dashboard')}
            />
          )}

          {/* VIEW 3: USER DASHBOARD */}
          {currentView === 'dashboard' && (
            <Dashboard
              onSelectAnalysis={handleSelectFromDashboard}
              onUploadNew={() => setCurrentView('synthesize')}
            />
          )}

        </div>
      </main>

      {/* Footer */}
      <footer style={{
        borderTop: '1px solid rgba(255, 255, 255, 0.08)',
        background: 'rgba(9, 13, 22, 0.95)',
        padding: '2rem 0',
        marginTop: 'auto',
      }}>
        <div className="container-custom">
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '1rem',
            fontSize: '0.85rem',
            color: '#64748b',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Sparkles size={16} color="#818cf8" />
              <span><strong style={{ color: '#cbd5e1' }}>SynthiCV AI</strong> • Career Intelligence Platform</span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <Database size={14} color="#10b981" />
                <span>MongoDB & Node.js Engine</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <Shield size={14} color="#38bdf8" />
                <span>JWT Authentication</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <Zap size={14} color="#ec4899" />
                <span>Instant ATS Synthesis</span>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Auth Modal */}
      <AuthModal />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <MainApp />
    </AuthProvider>
  );
}
