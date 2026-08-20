import React, { useState, useEffect, useCallback } from 'react';
import DashboardLayout from './components/DashboardLayout';
import WebsiteVideoStudio from './components/WebsiteVideoStudio';
import TrendingShortsStudio from './components/TrendingShortsStudio';
import VoiceAudioStudio from './components/VoiceAudioStudio';
import MediaBinZone from './components/MediaBinZone';
import BrandKitStudio from './components/BrandKitStudio';
import EditingEnhancementSuite from './components/EditingEnhancementSuite';
import TemplatesAndBatchHub from './components/TemplatesAndBatchHub';
import DistributionAnalyticsView from './components/DistributionAnalyticsView';
import PaystackCheckoutModal from './components/PaystackCheckoutModal';
import GitHubDeployModal from './components/GitHubDeployModal';
import IntroTourModal from './components/IntroTourModal';
import TrustSafetyPanel from './components/TrustSafetyPanel';
import UserSettingsGitHubStudio from './components/UserSettingsGitHubStudio';
import AIChatbotView from './components/AIChatbotView';
import RecentActivityWidget from './components/RecentActivityWidget';
import { ToastProvider } from './context/ToastContext';
import { MediaBinProvider } from './context/MediaBinContext';
import type { ViewId, GitHubConnection } from './types';

const API_BASE = import.meta.env.VITE_API_BASE_URL || '';

function AppContent() {
  const [activeView, setActiveView] = useState<ViewId>('website-video');
  const [darkMode, setDarkMode] = useState(true);
  const [credits, setCredits] = useState(150);
  const [showPaystack, setShowPaystack] = useState(false);
  const [showGitHubDeploy, setShowGitHubDeploy] = useState(false);
  const [showTour, setShowTour] = useState(false);
  const [githubConnection, setGithubConnection] = useState<GitHubConnection>({
    connected: false,
    repos: [],
  });

  // Check for first visit
  useEffect(() => {
    const hasVisited = localStorage.getItem('omnimedia_tour_completed');
    if (!hasVisited) {
      setShowTour(true);
    }
  }, []);

  // Theme management
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.classList.add('light');
    }
  }, [darkMode]);

  // Handle GitHub OAuth callback
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const token = params.get('github_token');
    if (token) {
      setGithubConnection((prev) => ({ ...prev, connected: true, token }));
      window.history.replaceState({}, '', '/');
      fetchRepos(token);
    }
  }, []);

  const fetchRepos = async (token: string) => {
    try {
      const res = await fetch(`${API_BASE}/api/github/repos`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token }),
      });
      const data = await res.json();
      setGithubConnection((prev) => ({
        ...prev,
        connected: true,
        username: 'user',
        repos: data.repos || [],
      }));
    } catch {
      // GitHub API offline — use mock repos
      setGithubConnection((prev) => ({
        ...prev,
        connected: true,
        username: 'demo-user',
        repos: [
          { id: 1, name: 'omnimedia-ai', fullName: 'brief-group/omnimedia-ai', description: 'AI Studio Hub', language: 'TypeScript', stars: 42, forks: 8, private: false, updatedAt: new Date().toISOString(), htmlUrl: '#', cloneUrl: '#', defaultBranch: 'main' },
          { id: 2, name: 'react-components', fullName: 'brief-group/react-components', description: 'Shared UI library', language: 'TypeScript', stars: 18, forks: 3, private: false, updatedAt: new Date().toISOString(), htmlUrl: '#', cloneUrl: '#', defaultBranch: 'main' },
        ],
      }));
    }
  };

  const handleGitHubConnect = async () => {
    try {
      const res = await fetch(`${API_BASE}/api/github/auth-url`);
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        // Fallback: simulate connection
        setGithubConnection((prev) => ({
          ...prev,
          connected: true,
          username: 'demo-user',
          repos: [
            { id: 1, name: 'omnimedia-ai', fullName: 'brief-group/omnimedia-ai', description: 'AI Studio Hub', language: 'TypeScript', stars: 42, forks: 8, private: false, updatedAt: new Date().toISOString(), htmlUrl: '#', cloneUrl: '#', defaultBranch: 'main' },
          ],
        }));
      }
    } catch {
      setGithubConnection((prev) => ({
        ...prev,
        connected: true,
        username: 'demo-user',
        repos: [
          { id: 1, name: 'omnimedia-ai', fullName: 'brief-group/omnimedia-ai', description: 'AI Studio Hub', language: 'TypeScript', stars: 42, forks: 8, private: false, updatedAt: new Date().toISOString(), htmlUrl: '#', cloneUrl: '#', defaultBranch: 'main' },
        ],
      }));
    }
  };

  const handleTourClose = () => {
    setShowTour(false);
    localStorage.setItem('omnimedia_tour_completed', 'true');
  };

  const renderView = useCallback(() => {
    switch (activeView) {
      case 'website-video':
        return <WebsiteVideoStudio />;
      case 'trending-shorts':
        return <TrendingShortsStudio />;
      case 'voice-audio':
        return <VoiceAudioStudio />;
      case 'media-bin':
        return <MediaBinZone />;
      case 'brand-kit':
        return <BrandKitStudio />;
      case 'editing-suite':
        return <EditingEnhancementSuite />;
      case 'templates-batch':
        return <TemplatesAndBatchHub />;
      case 'analytics':
        return <DistributionAnalyticsView />;
      case 'settings':
        return (
          <UserSettingsGitHubStudio
            connection={githubConnection}
            onConnect={handleGitHubConnect}
            onSelectRepo={(repo) => setGithubConnection((prev) => ({ ...prev, selectedRepo: repo }))}
          />
        );
      case 'trust-safety':
        return <TrustSafetyPanel />;
      case 'ai-chatbot':
        return <AIChatbotView />;
      case 'recent-activity':
        return <RecentActivityWidget />;
      default:
        return <WebsiteVideoStudio />;
    }
  }, [activeView, githubConnection]);

  return (
    <>
      <DashboardLayout
        activeView={activeView}
        onNavigate={setActiveView}
        darkMode={darkMode}
        toggleTheme={() => setDarkMode(!darkMode)}
        credits={credits}
        onOpenPaystack={() => setShowPaystack(true)}
      >
        {renderView()}
      </DashboardLayout>

      {/* Modals */}
      <PaystackCheckoutModal
        isOpen={showPaystack}
        onClose={() => setShowPaystack(false)}
        onCreditsAdded={(amount) => setCredits((c) => c + amount)}
      />

      <GitHubDeployModal
        isOpen={showGitHubDeploy}
        onClose={() => setShowGitHubDeploy(false)}
        connection={githubConnection}
        onConnect={handleGitHubConnect}
      />

      <IntroTourModal
        isOpen={showTour}
        onClose={handleTourClose}
      />
    </>
  );
}

export default function App() {
  return (
    <ToastProvider>
      <MediaBinProvider>
        <AppContent />
      </MediaBinProvider>
    </ToastProvider>
  );
}
