import React, { useState } from 'react';
import Header from './Header';
import Navbar from './Navbar';
import type { ViewId } from '../types';

interface DashboardLayoutProps {
  children: React.ReactNode;
  activeView: ViewId;
  onNavigate: (view: ViewId) => void;
  darkMode: boolean;
  toggleTheme: () => void;
  credits: number;
  onOpenPaystack: () => void;
  onNavigateLanding?: () => void;
}

export default function DashboardLayout({
  children,
  activeView,
  onNavigate,
  darkMode,
  toggleTheme,
  credits,
  onOpenPaystack,
  onNavigateLanding,
}: DashboardLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Header
        darkMode={darkMode}
        toggleTheme={toggleTheme}
        credits={credits}
        onOpenPaystack={onOpenPaystack}
        onToggleSidebar={() => setSidebarOpen((p) => !p)}
        onNavigateLanding={onNavigateLanding}
      />
      <Navbar
        activeView={activeView}
        onNavigate={onNavigate}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        onNavigateLanding={onNavigateLanding}
      />
      <main className="lg:ml-64 min-h-[calc(100vh-4rem)] p-4 lg:p-6 transition-all duration-300">
        {children}
      </main>
    </div>
  );
}

