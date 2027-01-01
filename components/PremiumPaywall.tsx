'use client';

import { useState } from 'react';
import { auth } from '@/lib/firebase';
import type { AppUser } from '@/components/providers/AuthProvider';
import type { UserSubscription } from '@/lib/subscription-service';
import { useLocale } from '@/components/providers/LocaleProvider';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { Check, Crown, ShieldCheck } from 'lucide-react';
import { annualSaving, formatPremiumPrice, type PremiumPlan } from '@/lib/premium-pricing';

interface PremiumPaywallProps {
  user: AppUser | null;
  subscription: UserSubscription | null;
  onClose: () => void;
  onSuccess: () => void;
}

export default function PremiumPaywall({ user, subscription, onClose }: PremiumPaywallProps) {
  const bn = useLocale().locale === 'bn';
  const [selectedPlan, setSelectedPlan] = useState<PremiumPlan>('yearly');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const active = subscription?.plan === 'premium' || subscription?.isAdmin;

  const handleCheckout = async () => {
    if (loading || active) return;
    const firebaseUser = auth?.currentUser;
    if (!user?.uid || !user?.email || !firebaseUser) {
      setError(bn ? 'সাবস্ক্রিপশন নিতে আগে সাইন ইন করুন।' : 'Sign in before subscribing.');
      return;
    }
    setLoading(true);
    setError('');
    try {
      const token = await firebaseUser.getIdToken();
      const response = await fetch('/api/stripe/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ plan: selectedPlan }),
      });
      const data = await response.json();
      if (!response.ok || typeof data.url !== 'string') throw new Error('Checkout unavailable');
      window.location.href = data.url;
    } catch {
      setError(bn ? 'Checkout শুরু করা যায়নি। আবার চেষ্টা করুন।' : 'Could not start checkout. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open onOpenChange={open => { if (!open && !loading) onClose(); }}>
      <DialogContent className="max-h-[90dvh] overflow-y-auto sm:max-w-lg">
        <div className="space-y-2 pr-6">
          <span className="inline-flex rounded-2xl bg-brand-soft p-3 text-brand"><Crown className="size-6" aria-hidden /></span>
          <DialogTitle className="text-2xl font-semibold">MINO Premium</DialogTitle>
          <DialogDescription>{bn ? 'Vocabulary শেখার সব টপিক ও উচ্চ Band-এর শব্দভান্ডার খুলুন।' : 'Unlock all vocabulary topics and higher-band word banks.'}</DialogDescription>
        </div>
        <div className="space-y-2 rounded-xl border bg-muted/40 p-4 text-sm">
          {[bn ? 'সব Vocabulary topic lesson' : 'All vocabulary topic lessons', bn ? 'Band 7–9 Word Bank' : 'Band 7–9 word banks'].map(label => (
            <div key={label} className="flex items-center gap-2"><Check className="size-4 shrink-0 text-success" aria-hidden />{label}</div>
          ))}
        </div>
        {active ? <p className="rounded-xl bg-brand-soft p-4 text-brand">{bn ? 'আপনার Premium অ্যাক্সেস সক্রিয়।' : 'Your Premium access is active.'}</p> : <>
          <fieldset className="grid gap-3 sm:grid-cols-2" disabled={loading}>
            <legend className="mb-2 text-sm font-medium">{bn ? 'প্ল্যান বেছে নিন' : 'Choose a plan'}</legend>
            {(['monthly', 'yearly'] as const).map(plan => (
              <label key={plan} className={`cursor-pointer space-y-2 rounded-2xl border-2 p-4 ${selectedPlan === plan ? 'border-brand bg-brand-soft' : 'border-border hover:border-brand/50'}`}>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-medium">{plan === 'monthly' ? (bn ? 'মাসিক' : 'Monthly') : (bn ? 'বার্ষিক' : 'Yearly')}</span>
                  <input type="radio" name="premium-plan" className="accent-emerald-700" checked={selectedPlan === plan} onChange={() => setSelectedPlan(plan)} />
                </div>
                <p className="text-2xl font-semibold tabular-nums">{formatPremiumPrice(plan)}</p>
                <p className="text-xs text-muted-foreground">{plan === 'monthly' ? (bn ? 'প্রতি মাসে বিল' : 'Billed monthly') : (bn ? 'প্রতি বছরে বিল' : 'Billed annually')}</p>
                {plan === 'yearly' && <span className="text-xs font-semibold text-brand">{bn ? 'সাশ্রয়' : 'Save'} {annualSaving}%</span>}
              </label>
            ))}
          </fieldset>
          <div className="flex items-center justify-between border-t pt-4 text-sm">
            <span>{bn ? 'সাবস্ক্রিপশনের মূল্য (USD)' : 'Subscription price (USD)'}</span><strong>{formatPremiumPrice(selectedPlan)}</strong>
          </div>
          {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
          <Button variant="brand" className="h-12 w-full" onClick={handleCheckout} disabled={loading}>
            {loading ? (bn ? 'অপেক্ষা করুন…' : 'Opening checkout…') : (bn ? 'Stripe Checkout-এ যান' : 'Continue to Stripe Checkout')}
          </Button>
          <p className="flex items-start gap-2 text-xs text-muted-foreground"><ShieldCheck className="size-4 shrink-0" aria-hidden />
            {bn ? 'কার্ড দিয়ে Stripe-এ পেমেন্ট। বাতিল না করলে প্ল্যান স্বয়ংক্রিয়ভাবে নবায়ন হবে। চূড়ান্ত মূল্য Checkout-এ দেখুন।' : 'Card payment via Stripe. Your plan renews until cancelled. Review the final price at checkout.'}
          </p>
        </>}
      </DialogContent>
    </Dialog>
  );
}
