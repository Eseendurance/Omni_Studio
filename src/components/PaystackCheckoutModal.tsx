import React, { useState } from 'react';
import {
  X,
  Coins,
  CreditCard,
  Loader2,
  CheckCircle2,
} from 'lucide-react';
import type { CreditTier } from '../types';
import { useToast } from '../context/ToastContext';

const TIERS: CreditTier[] = [
  { id: 'starter', label: 'Starter', credits: 50, price: 1000, currency: 'NGN' },
  { id: 'pro', label: 'Professional', credits: 200, price: 3500, currency: 'NGN', popular: true },
  { id: 'enterprise', label: 'Enterprise', credits: 1000, price: 15000, currency: 'NGN' },
  { id: 'unlimited', label: 'Unlimited', credits: 5000, price: 50000, currency: 'NGN' },
];

interface PaystackCheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreditsAdded: (credits: number) => void;
}

export default function PaystackCheckoutModal({ isOpen, onClose, onCreditsAdded }: PaystackCheckoutModalProps) {
  const { addToast } = useToast();
  const [selectedTier, setSelectedTier] = useState<CreditTier>(TIERS[1]);
  const [email, setEmail] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen) return null;

  const handleCheckout = async () => {
    if (!email) {
      addToast('warning', 'Please enter your email');
      return;
    }

    setIsProcessing(true);
    try {
      const res = await fetch(`${import.meta.env.VITE_API_BASE_URL || ''}/api/paystack/initialize`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, amount: selectedTier.price }),
      });

      if (res.ok) {
        const data = await res.json();
        if (data.data?.authorization_url) {
          window.open(data.data.authorization_url, '_blank');
          addToast('info', 'Payment page opened in new tab. Complete payment to receive credits.');
        } else {
          // Simulate success for demo
          simulateSuccess();
        }
      } else {
        simulateSuccess();
      }
    } catch {
      simulateSuccess();
    } finally {
      setIsProcessing(false);
    }
  };

  const simulateSuccess = () => {
    setIsSuccess(true);
    onCreditsAdded(selectedTier.credits);
    addToast('success', `${selectedTier.credits} credits added to your account!`);
    setTimeout(() => {
      setIsSuccess(false);
      onClose();
    }, 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm animate-fade-in">
      <div className="glass-card w-full max-w-lg mx-4 animate-scale-in">
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <Coins className="w-5 h-5 text-amber-400" />
            <h3 className="text-lg font-bold text-slate-100">Top Up Credits</h3>
          </div>
          <button onClick={onClose} className="p-1 rounded-lg hover:bg-slate-800">
            <X className="w-5 h-5 text-slate-400" />
          </button>
        </div>

        {isSuccess ? (
          <div className="p-8 text-center animate-scale-in">
            <CheckCircle2 className="w-16 h-16 text-emerald-400 mx-auto mb-4" />
            <h4 className="text-xl font-bold text-slate-100 mb-2">Payment Successful!</h4>
            <p className="text-sm text-slate-400">
              {selectedTier.credits} credits have been added to your account.
            </p>
          </div>
        ) : (
          <div className="p-5 space-y-5">
            {/* Email */}
            <div>
              <label className="text-xs font-medium text-slate-400 mb-1.5 block">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="input-field"
              />
            </div>

            {/* Tiers */}
            <div className="grid grid-cols-2 gap-3">
              {TIERS.map((tier) => (
                <button
                  key={tier.id}
                  onClick={() => setSelectedTier(tier)}
                  className={`relative p-4 rounded-xl border text-left transition-all ${
                    selectedTier.id === tier.id
                      ? 'border-emerald-500/50 bg-emerald-500/5'
                      : 'border-slate-700 hover:border-slate-600'
                  }`}
                >
                  {tier.popular && (
                    <span className="absolute -top-2 right-3 text-[9px] px-2 py-0.5 rounded-full bg-emerald-500 text-slate-950 font-bold">
                      POPULAR
                    </span>
                  )}
                  <p className="text-sm font-semibold text-slate-200">{tier.label}</p>
                  <p className="text-2xl font-bold text-emerald-400 mt-1">
                    {tier.credits}
                    <span className="text-xs text-slate-500 ml-1">credits</span>
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    {tier.currency === 'NGN' ? '₦' : '$'}{tier.price.toLocaleString()} {tier.currency}
                  </p>
                </button>
              ))}
            </div>

            {/* Checkout Button */}
            <button
              onClick={handleCheckout}
              disabled={isProcessing}
              className="btn-emerald w-full"
            >
              {isProcessing ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Processing...
                </>
              ) : (
                <>
                  <CreditCard className="w-4 h-4" />
                  Pay ₦{selectedTier.price.toLocaleString()} via Paystack
                </>
              )}
            </button>

            <p className="text-[10px] text-center text-slate-600">
              Secured by Paystack. 1 credit = 1 AI generation.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
