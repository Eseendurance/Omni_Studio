import React, { useState } from 'react';
import {
  ShieldCheck,
  Fingerprint,
  FileCheck,
  Lock,
  Eye,
  AlertTriangle,
  CheckCircle2,
} from 'lucide-react';

export default function TrustSafetyPanel() {
  const [c2paEnabled, setC2paEnabled] = useState(true);
  const [contentFilter, setContentFilter] = useState(true);
  const [auditLog, setAuditLog] = useState(true);

  const policies = [
    {
      title: 'C2PA Content Provenance',
      description: 'Cryptographically sign all exported media with C2PA manifests for content authenticity.',
      icon: Fingerprint,
      enabled: c2paEnabled,
      toggle: () => setC2paEnabled(!c2paEnabled),
      color: 'text-indigo-400',
    },
    {
      title: 'Content Safety Filter',
      description: 'AI-powered content moderation to detect and flag inappropriate or harmful material.',
      icon: Eye,
      enabled: contentFilter,
      toggle: () => setContentFilter(!contentFilter),
      color: 'text-emerald-400',
    },
    {
      title: 'Audit Logging',
      description: 'Track all content generation, exports, and modifications for compliance and transparency.',
      icon: FileCheck,
      enabled: auditLog,
      toggle: () => setAuditLog(!auditLog),
      color: 'text-cyan-400',
    },
  ];

  const recentAudits = [
    { action: 'Video generated', source: 'Website-to-Video Studio', time: '2 min ago', status: 'verified' },
    { action: 'Voice synthesized', source: 'Voice & Audio Studio', time: '15 min ago', status: 'verified' },
    { action: 'Short exported', source: 'Trending Shorts', time: '1 hour ago', status: 'verified' },
    { action: 'Brand kit updated', source: 'Brand Kit Studio', time: '3 hours ago', status: 'verified' },
    { action: 'Payment processed', source: 'Paystack Checkout', time: '1 day ago', status: 'verified' },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-slate-100 flex items-center gap-2">
          <ShieldCheck className="w-6 h-6 text-emerald-400" />
          Trust & Safety
        </h2>
        <p className="text-sm text-slate-400 mt-1">
          Content provenance, safety filters, and compliance audit logs
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Policies */}
        <div className="space-y-4">
          <h3 className="text-sm font-semibold text-slate-300">Security Policies</h3>
          {policies.map((policy) => {
            const Icon = policy.icon;
            return (
              <div key={policy.title} className="glass-card p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Icon className={`w-5 h-5 ${policy.color}`} />
                    <div>
                      <p className="text-sm font-medium text-slate-200">{policy.title}</p>
                      <p className="text-[10px] text-slate-500">{policy.description}</p>
                    </div>
                  </div>
                  <button
                    onClick={policy.toggle}
                    className={`w-12 h-6 rounded-full transition-colors relative ${
                      policy.enabled ? 'bg-emerald-500' : 'bg-slate-700'
                    }`}
                  >
                    <span className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-transform ${
                      policy.enabled ? 'left-7' : 'left-1'
                    }`} />
                  </button>
                </div>
                {policy.enabled && (
                  <div className="flex items-center gap-2 text-xs text-emerald-400">
                    <CheckCircle2 className="w-3 h-3" />
                    Active and monitoring
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Audit Log */}
        <div className="space-y-4">
          <h3 className="text-sm font-semibold text-slate-300 flex items-center gap-2">
            <Lock className="w-4 h-4 text-cyan-400" />
            Recent Audit Log
          </h3>
          <div className="glass-card divide-y divide-slate-800">
            {recentAudits.map((entry, i) => (
              <div key={i} className="flex items-center gap-3 p-3">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-slate-200">{entry.action}</p>
                  <p className="text-[10px] text-slate-500">{entry.source}</p>
                </div>
                <span className="text-[10px] text-slate-600 flex-shrink-0">{entry.time}</span>
              </div>
            ))}
          </div>

          {/* Compliance Badge */}
          <div className="glass-card p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-200">C2PA Compliant</p>
              <p className="text-[10px] text-slate-500">
                All exports include cryptographic content provenance manifests
              </p>
            </div>
          </div>

          {/* Warning */}
          <div className="glass-card p-4 flex items-start gap-3 border-amber-500/20 bg-amber-500/5">
            <AlertTriangle className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-medium text-amber-400">Content Advisory</p>
              <p className="text-[10px] text-slate-500 mt-0.5">
                AI-generated content should be reviewed before publication. Ensure compliance with platform-specific guidelines.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
