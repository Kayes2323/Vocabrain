'use client';

import { useState } from 'react';
import { auth } from '@/lib/firebase';
import type { AppUser } from '@/components/providers/AuthProvider';
import { UserSubscription } from '@/lib/subscription-service';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { X, Check, Sparkles, TrendingUp } from 'lucide-react';

interface PremiumPaywallProps {
  user: AppUser | null;
  subscription: UserSubscription | null;
  onClose: () => void;
  onSuccess: () => void;
}

export default function PremiumPaywall({ user, subscription, onClose, onSuccess }: PremiumPaywallProps) {
  const [selectedPlan, setSelectedPlan] = useState<'monthly' | 'yearly'>('yearly');
  const [loading, setLoading] = useState(false);

  const handleCheckout = async (plan: 'monthly' | 'yearly') => {
    if (!user?.uid || !user?.email) {
      alert('Please log in first');
      return;
    }
    const firebaseUser = auth?.currentUser;
    if (!firebaseUser) {
      alert('Please log in first');
      return;
    }

    setLoading(true);
    try {
      const token = await firebaseUser.getIdToken();
      // Call checkout API — the server derives who you are from this token,
      // never from anything this request body could claim.
      const response = await fetch('/api/stripe/checkout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ plan }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to create checkout session');
      }

      if (!data.url) {
        throw new Error('Checkout is not available right now');
      }
      window.location.href = data.url;
    } catch (error) {
      console.error('[v0] Checkout error:', error);
      alert(error instanceof Error ? error.message : 'Failed to process checkout');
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
    // Scrolls when the card is taller than the screen, so the title is never cut off at the top.
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/50">
      <div className="flex min-h-full items-center justify-center p-4">
      <Card className="relative w-full max-w-2xl">
        <div className="p-8">
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 hover:bg-muted rounded-lg"
          >
            <X className="w-5 h-5 text-muted-foreground" />
          </button>

          {/* Header */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Sparkles className="w-6 h-6 text-warning" />
              <h2 className="text-3xl font-bold text-foreground">Unlock Premium</h2>
            </div>
            <p className="text-muted-foreground">
              Get unlimited access to all lessons, analytics, and AI features
            </p>
          </div>

          {/* Pricing Plans */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            {/* Monthly Plan */}
            <Card
              className={`p-6 cursor-pointer border-2 transition-all ${
                selectedPlan === 'monthly'
                  ? 'border-brand bg-brand-soft'
                  : 'border-border hover:border-foreground/30'
              }`}
              onClick={() => setSelectedPlan('monthly')}
            >
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-lg font-semibold text-foreground">Monthly</h3>
                <input
                  type="radio"
                  checked={selectedPlan === 'monthly'}
                  onChange={() => setSelectedPlan('monthly')}
                  className="w-4 h-4"
                />
              </div>
              <p className="text-3xl font-bold text-foreground mb-2">$4.99<span className="text-lg text-muted-foreground">/month</span></p>
              <p className="text-sm text-muted-foreground">Perfect for trying premium features</p>
            </Card>

            {/* Yearly Plan */}
            <Card
              className={`p-6 cursor-pointer border-2 transition-all relative ${
                selectedPlan === 'yearly'
                  ? 'border-success bg-success-soft'
                  : 'border-border hover:border-foreground/30'
              }`}
              onClick={() => setSelectedPlan('yearly')}
            >
              <div className="absolute top-2 right-2 bg-success text-background px-2 py-1 rounded text-xs font-semibold">
                Save 33%
              </div>
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-lg font-semibold text-foreground">Yearly</h3>
                <input
                  type="radio"
                  checked={selectedPlan === 'yearly'}
                  onChange={() => setSelectedPlan('yearly')}
                  className="w-4 h-4"
                />
              </div>
              <p className="text-3xl font-bold text-foreground mb-2">$39.99<span className="text-lg text-muted-foreground">/year</span></p>
              <p className="text-sm text-muted-foreground">Only $3.33/month billed annually</p>
            </Card>
          </div>

          {/* Features */}
          <div className="mb-8">
            <h4 className="font-semibold text-foreground mb-4">Premium includes:</h4>
            <div className="grid grid-cols-2 gap-3">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center gap-2">
                  <Check className="w-5 h-5 text-success flex-shrink-0" />
                  <span className="text-sm text-foreground/80">{feature.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Pricing Calculation */}
          <div className="bg-muted rounded-lg p-4 mb-8">
            <div className="flex items-center justify-between mb-3 pb-3 border-b border-border">
              <span className="text-muted-foreground">Subtotal</span>
              <span className="font-semibold text-foreground">
                {selectedPlan === 'monthly' ? '$4.99' : '$39.99'}
              </span>
            </div>
            <div className="flex items-center justify-between font-semibold text-lg">
              <span className="text-foreground">Total</span>
              <span className="text-brand">
                {selectedPlan === 'monthly' ? '$4.99' : '$39.99'}
              </span>
            </div>
            <p className="text-xs text-muted-foreground mt-2">Billing: {selectedPlan === 'monthly' ? 'Monthly' : 'Yearly'}</p>
          </div>

          {/* CTA Buttons */}
          <div className="space-y-3">
            <Button
              onClick={() => handleCheckout(selectedPlan)}
              disabled={loading}
              className="w-full bg-brand text-brand-foreground hover:bg-brand/90 py-6 text-lg font-semibold"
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
          <p className="text-xs text-muted-foreground text-center mt-4">
            ✓ Secure payment with Stripe · By subscribing you agree to our{' '}
            <a href="/terms" className="underline">Terms</a> and{' '}
            <a href="/privacy" className="underline">Privacy Policy</a>
          </p>
        </div>
      </Card>
      </div>
    </div>
  );
}

// Import BookOpen icon
import { BookOpen } from 'lucide-react';
