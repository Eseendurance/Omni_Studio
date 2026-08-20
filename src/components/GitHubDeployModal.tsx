import React, { useState } from 'react';
import {
  X,
  Github,
  ExternalLink,
  Copy,
  CheckCircle2,
  Terminal,
  Loader2,
} from 'lucide-react';
import type { GitHubConnection } from '../types';
import { useToast } from '../context/ToastContext';

interface GitHubDeployModalProps {
  isOpen: boolean;
  onClose: () => void;
  connection: GitHubConnection;
  onConnect: () => void;
}

export default function GitHubDeployModal({ isOpen, onClose, connection, onConnect }: GitHubDeployModalProps) {
  const { addToast } = useToast();
  const [copiedCmd, setCopiedCmd] = useState<string | null>(null);

  if (!isOpen) return null;

  const deployCommands = [
    { label: 'Install Vercel CLI', cmd: 'npm i -g vercel' },
    { label: 'Login to Vercel', cmd: 'vercel login' },
    { label: 'Deploy to Production', cmd: 'vercel --prod' },
  ];

  const vercelJson = `{
  "version": 2,
  "builds": [
    { "src": "server.ts", "use": "@vercel/node" },
    { "src": "package.json", "use": "@vercel/static-build", "config": { "distDir": "dist" } }
  ],
  "routes": [
    { "src": "/api/(.*)", "dest": "server.ts" },
    { "src": "/(.*)", "dest": "/index.html" }
  ]
}`;

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopiedCmd(label);
      addToast('success', `${label} copied to clipboard`);
      setTimeout(() => setCopiedCmd(null), 2000);
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm animate-fade-in">
      <div className="glass-card w-full max-w-2xl mx-4 max-h-[80vh] overflow-y-auto animate-scale-in">
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-slate-800 sticky top-0 bg-slate-900 z-10">
          <div className="flex items-center gap-2">
            <Github className="w-5 h-5 text-slate-300" />
            <h3 className="text-lg font-bold text-slate-100">GitHub & Vercel Deploy</h3>
          </div>
          <button onClick={onClose} className="p-1 rounded-lg hover:bg-slate-800">
            <X className="w-5 h-5 text-slate-400" />
          </button>
        </div>

        <div className="p-5 space-y-6">
          {/* Connection Status */}
          <div className="flex items-center justify-between p-4 rounded-xl bg-slate-800/50 border border-slate-700/50">
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                connection.connected ? 'bg-emerald-500/20' : 'bg-slate-700'
              }`}>
                <Github className={`w-5 h-5 ${connection.connected ? 'text-emerald-400' : 'text-slate-500'}`} />
              </div>
              <div>
                <p className="text-sm font-medium text-slate-200">
                  {connection.connected ? `Connected as ${connection.username}` : 'Not Connected'}
                </p>
                <p className="text-xs text-slate-500">
                  {connection.connected ? `${connection.repos.length} repositories available` : 'Connect to access your repos'}
                </p>
              </div>
            </div>
            <button
              onClick={onConnect}
              className={connection.connected ? 'btn-secondary !py-2 text-xs' : 'btn-primary !py-2 text-xs'}
            >
              {connection.connected ? 'Reconnect' : 'Connect GitHub'}
            </button>
          </div>

          {/* Selected Repo */}
          {connection.connected && connection.selectedRepo && (
            <div className="p-3 rounded-xl bg-cyan-500/5 border border-cyan-500/20">
              <p className="text-xs text-cyan-400 font-medium">
                Active Repository: {connection.selectedRepo}
              </p>
            </div>
          )}

          {/* Deploy Instructions */}
          <div>
            <h4 className="text-sm font-semibold text-slate-300 mb-3 flex items-center gap-2">
              <Terminal className="w-4 h-4 text-cyan-400" />
              Deploy Commands
            </h4>
            <div className="space-y-2">
              {deployCommands.map((item) => (
                <div key={item.label} className="flex items-center gap-2">
                  <div className="flex-1 flex items-center gap-2 p-2.5 rounded-lg bg-slate-800 border border-slate-700">
                    <span className="text-xs text-slate-500 w-32 flex-shrink-0">{item.label}</span>
                    <code className="text-xs text-cyan-400 font-mono flex-1">{item.cmd}</code>
                  </div>
                  <button
                    onClick={() => copyToClipboard(item.cmd, item.label)}
                    className="p-2 rounded-lg hover:bg-slate-800 transition-colors"
                  >
                    {copiedCmd === item.label ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <Copy className="w-4 h-4 text-slate-500" />
                    )}
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* vercel.json */}
          <div>
            <h4 className="text-sm font-semibold text-slate-300 mb-3">vercel.json Configuration</h4>
            <div className="relative p-4 rounded-xl bg-slate-800 border border-slate-700">
              <pre className="text-xs text-slate-300 font-mono overflow-x-auto whitespace-pre">
                {vercelJson}
              </pre>
              <button
                onClick={() => copyToClipboard(vercelJson, 'vercel.json')}
                className="absolute top-2 right-2 p-1.5 rounded-lg bg-slate-700 hover:bg-slate-600"
              >
                {copiedCmd === 'vercel.json' ? (
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                ) : (
                  <Copy className="w-3.5 h-3.5 text-slate-400" />
                )}
              </button>
            </div>
          </div>

          {/* Vercel Link */}
          <a
            href="https://vercel.com/new"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary w-full justify-center"
          >
            <ExternalLink className="w-4 h-4" />
            Open Vercel Dashboard
          </a>
        </div>
      </div>
    </div>
  );
}
