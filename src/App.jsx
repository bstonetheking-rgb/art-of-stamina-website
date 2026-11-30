import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import FunnelLanding from './components/FunnelLanding';
import BlogIndexPage from './pages/BlogIndexPage';
import BlogPostPage from './pages/BlogPostPage';
import LegalPage from './pages/LegalPage';
import LegalModals from './components/LegalModals';
import ScrollToTop from './components/ScrollToTop';

// Automatically upgrade any legacy #/ links to clean / URLs
function LegacyHashRedirect() {
  const navigate = useNavigate();

  useEffect(() => {
    try {
      if (window.location.hash && window.location.hash.startsWith('#/')) {
        const cleanPath = window.location.hash.slice(1);
        if (cleanPath) {
          navigate(cleanPath, { replace: true });
        }
      }
    } catch (err) {
      console.warn('Legacy hash redirect error:', err);
    }
  }, [navigate]);

  return null;
}

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('App Error Caught:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#0b0c10] text-[#eae8e3] flex flex-col items-center justify-center p-6 text-center">
          <h1 className="font-serif text-3xl font-bold text-[#dfc58b] mb-3">Art of Stamina</h1>
          <p className="text-[#8e909a] mb-6 max-w-md">An unexpected loading error occurred. Click below to reload the main book page.</p>
          <button 
            onClick={() => { window.location.href = window.location.origin + '/'; window.location.reload(); }}
            className="px-6 py-3 rounded-xl bg-[#c5a059] text-black font-bold cursor-pointer"
          >
            Reload Website
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function App() {
  const [activeLegalModal, setActiveLegalModal] = useState(null);

  return (
    <ErrorBoundary>
      <BrowserRouter>
        <ScrollToTop />
        <LegacyHashRedirect />

        <Routes>
          {/* 1. Main Landing Funnel Route (URL: /) */}
          <Route 
            path="/" 
            element={
              <FunnelLanding 
                onOpenLegal={(modalKey) => setActiveLegalModal(modalKey)}
              />
            } 
          />

          {/* 2. Dedicated Blog Hub / Index Route (URL: /blog) */}
          <Route 
            path="/blog" 
            element={<BlogIndexPage />} 
          />

          {/* 3. Dedicated Individual Blog Post Routes (URL: /blog/nitric-oxide-blueprint-nutrition, etc.) */}
          <Route 
            path="/blog/:slug" 
            element={<BlogPostPage />} 
          />

          {/* 4. Standalone Legal Routes (URL: /privacy-policy, etc.) */}
          <Route 
            path="/privacy-policy" 
            element={<LegalPage />} 
          />
          <Route 
            path="/terms-of-service" 
            element={<LegalPage />} 
          />
          <Route 
            path="/medical-disclaimer" 
            element={<LegalPage />} 
          />

          {/* 5. Fallback Route */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>

        {/* Global Legal & Policy Modals */}
        <LegalModals 
          activeModal={activeLegalModal} 
          onClose={() => setActiveLegalModal(null)} 
        />
      </BrowserRouter>
    </ErrorBoundary>
  );
}
