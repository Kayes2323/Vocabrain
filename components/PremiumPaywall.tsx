'use client';

import { useState } from 'react';
import type { AppUser } from '@/components/providers/AuthProvider';
import { UserSubscription } from '@/lib/subscription-service';
import { auth } from '@/lib/firebase';
import { getTrialDays, isPaymentsEnabledClient } from '@/lib/premium/payments-gate';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { X, Check, Sparkles, TrendingUp, BookOpen } from 'lucide-react';

interface PremiumPaywallProps {
  user: AppUser | null;
  subscription: UserSubscription | null;
  onClose: () => void;
  onSuccess: () => void;
}

export default function PremiumPaywall({ user, subscription, onClose, onSuccess }: PremiumPaywallProps) {
  const [selectedPlan, setSelectedPlan] = useState<'monthly' | 'yearly'>('yearly');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Trial gate (Master Spec §3): the client flag is UI copy only — the
  // server re-checks PAYMENTS_ENABLED on every charging call. While the gate
  // is closed there is no checkout at all, only "Start Free Trial".
  const trialMode = !isPaymentsEnabledClient();
  const trialDays = getTrialDays();

  const getIdToken = async (): Promise<string | null> => {
    const current = auth?.currentUser;
    if (!current) return null;
    try {
      return await current.getIdToken();
    } catch {
      return null;
    }
  };

  /** Free trial: a real entitlement (source 'free_trial', explicit expiry) via /api/premium/trial. No card, no charge, never auto-converts. */
  const handleStartTrial = async () => {
    if (!user?.uid || !user?.email) {
      setError('Please log in first');
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const token = await getIdToken();
      if (!token) {
        setError('Please log in first');
        return;
      }
      const response = await fetch('/api/premium/trial', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        if (data.error === 'trial_already_used') {
          setError('This account has already used its one free trial.');
        } else {
          throw new Error(data.error || 'Failed to start free trial');
        }
        return;
      }
      // Trial granted (or already premium): dismiss into premium.
      onSuccess();
    } catch (e) {
      console.error('[premium-paywall] Trial error:', e);
      setError(e instanceof Error ? e.message : 'Failed to start free trial');
    } finally {
      setLoading(false);
    }
  };

  const handleCheckout = async (plan: 'monthly' | 'yearly') => {
    if (!user?.uid || !user?.email) {
      setError('Please log in first');
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const token = await getIdToken();
      if (!token) {
        setError('Please log in first');
        return;
      }
      // Call checkout API — the server verifies the ID token and ignores
      // the body email; a mismatched body userId is rejected with 403.
      const response = await fetch('/api/stripe/checkout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          userId: user.uid,
          email: user.email,
          plan: plan,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        if (data.error === 'charging_disabled') {
          throw new Error('Payments are not enabled yet — please start the free trial instead.');
        }
        throw new Error(data.error || 'Failed to create checkout session');
      }

      if (!data.url) {
        throw new Error('Checkout is not available right now');
      }
      window.location.href = data.url;
    } catch (e) {
      console.error('[premium-paywall] Checkout error:', e);
      setError(e instanceof Error ? e.message : 'Failed to process checkout');
    } finally {
      setLoading(false);
    }
  };

  const features = [
    // Only what Premium unlocks today (see FREE_* limits in lib/constants.ts): every topic lesson and word-bank Bands 7-9.
    { icon: BookOpen, label: 'Every vocabulary topic lesson', included: true },
    { icon: TrendingUp, label: 'Word bank Bands 7–9', included: true },
  ];

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <Card className="w-full max-w-2xl">
        <div className="p-8">
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-lg"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>

          {/* Header */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Sparkles className="w-6 h-6 text-yellow-500" />
              <h2 className="text-3xl font-bold text-gray-800">Unlock Premium</h2>
            </div>
            <p className="text-gray-600">
              Get unlimited access to all lessons, analytics, and AI features
            </p>
          </div>

          {error && (
            <p role="alert" className="mb-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
              {error}
            </p>
          )}

          {trialMode ? (
            <>
              {/* Free trial offer — no prices, no card, no auto-renewal promise. */}
              <div className="rounded-lg bg-green-50 border border-green-200 p-6 mb-8 text-center">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Free trial — {trialDays} days</h3>
                <p className="text-sm text-gray-600">
                  Full Premium access for {trialDays} days. No card required. The trial ends
                  automatically after {trialDays} days — it never converts to a paid plan on
                  its own, and no payment is taken.
                </p>
              </div>

              {/* Features */}
              <div className="mb-8">
                <h4 className="font-semibold text-gray-800 mb-4">Premium includes:</h4>
                <div className="grid grid-cols-2 gap-3">
                  {features.map((feature, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
                      <span className="text-sm text-gray-700">{feature.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="space-y-3">
                <Button
                  onClick={handleStartTrial}
                  disabled={loading}
                  className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-6 text-lg font-semibold"
                >
                  {loading ? 'Starting your trial...' : `Start Free Trial — ${trialDays} days free`}
                </Button>
                <Button
                  onClick={onClose}
                  variant="outline"
                  className="w-full"
                  disabled={loading}
                >
                  Maybe Later
                </Button>
              </div>

              <p className="text-xs text-gray-500 text-center mt-4">
                ✓ Free trial — no card, no charge, no auto-renewal
              </p>
            </>
          ) : (
            <>
              {/* Pricing Plans */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                {/* Monthly Plan */}
                <Card
                  className={`p-6 cursor-pointer border-2 transition-all ${
                    selectedPlan === 'monthly'
                      ? 'border-blue-600 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                  onClick={() => setSelectedPlan('monthly')}
                >
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-lg font-semibold text-gray-800">Monthly</h3>
                    <input
                      type="radio"
                      checked={selectedPlan === 'monthly'}
                      onChange={() => setSelectedPlan('monthly')}
                      className="w-4 h-4"
                    />
                  </div>
                  <p className="text-3xl font-bold text-gray-800 mb-2">$4.99<span className="text-lg text-gray-600">/month</span></p>
                  <p className="text-sm text-gray-600">Perfect for trying premium features</p>
                </Card>

                {/* Yearly Plan */}
                <Card
                  className={`p-6 cursor-pointer border-2 transition-all relative ${
                    selectedPlan === 'yearly'
                      ? 'border-green-600 bg-green-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                  onClick={() => setSelectedPlan('yearly')}
                >
                  <div className="absolute top-2 right-2 bg-green-600 text-white px-2 py-1 rounded text-xs font-semibold">
                    Save 33%
                  </div>
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-lg font-semibold text-gray-800">Yearly</h3>
                    <input
                      type="radio"
                      checked={selectedPlan === 'yearly'}
                      onChange={() => setSelectedPlan('yearly')}
                      className="w-4 h-4"
                    />
                  </div>
                  <p className="text-3xl font-bold text-gray-800 mb-2">$39.99<span className="text-lg text-gray-600">/year</span></p>
                  <p className="text-sm text-gray-600">Only $3.33/month billed annually</p>
                </Card>
              </div>

              {/* Features */}
              <div className="mb-8">
                <h4 className="font-semibold text-gray-800 mb-4">Premium includes:</h4>
                <div className="grid grid-cols-2 gap-3">
                  {features.map((feature, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
                      <span className="text-sm text-gray-700">{feature.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Pricing Calculation */}
              <div className="bg-gray-50 rounded-lg p-4 mb-8">
                <div className="flex items-center justify-between mb-3 pb-3 border-b border-gray-200">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="font-semibold text-gray-800">
                    {selectedPlan === 'monthly' ? '$4.99' : '$39.99'}
                  </span>
                </div>
                <div className="flex items-center justify-between font-semibold text-lg">
                  <span className="text-gray-800">Total</span>
                  <span className="text-blue-600">
                    {selectedPlan === 'monthly' ? '$4.99' : '$39.99'}
                  </span>
                </div>
                <p className="text-xs text-gray-500 mt-2">Billing: {selectedPlan === 'monthly' ? 'Monthly' : 'Yearly'}</p>
              </div>

              {/* CTA Buttons */}
              <div className="space-y-3">
                <Button
                  onClick={() => handleCheckout(selectedPlan)}
                  disabled={loading}
                  className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-6 text-lg font-semibold"
                >
                  {loading ? 'Processing...' : `Upgrade to Premium - ${selectedPlan === 'monthly' ? '$4.99' : '$39.99'}`}
                </Button>
                <Button
                  onClick={onClose}
                  variant="outline"
                  className="w-full"
                  disabled={loading}
                >
                  Maybe Later
                </Button>
              </div>

              {/* Trust Info */}
              <p className="text-xs text-gray-500 text-center mt-4">
                ✓ Secure payment with Stripe
              </p>
            </>
          )}
        </div>
      </Card>
    </div>
  );
}
