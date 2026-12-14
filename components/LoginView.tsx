'use client';

import { useEffect, useState } from 'react';
import { BookOpen, GraduationCap, MailCheck, Plane } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Callout } from '@/components/ds';
import { SIGNED_OUT_KEY, useAuth } from '@/components/providers/AuthProvider';
import { useLocale } from '@/components/providers/LocaleProvider';
import { BrandMark } from '@/components/shell/BrandMark';
import { MinoCoachMascot } from '@/components/mino/MinoCoachMascot';
import { authErrorKey } from '@/lib/auth-errors';
import { cn } from '@/lib/utils';

const PILLAR_ICONS = [GraduationCap, BookOpen, Plane];

function LanguageToggle() {
  const { locale, setLocale } = useLocale();
  return (
    <div role="group" aria-label="Language" className="inline-flex rounded-full bg-primary-foreground/10 p-0.5 text-sm">
      {(['bn', 'en'] as const).map((l) => (
        <button
          key={l}
          type="button"
          aria-pressed={locale === l}
          onClick={() => setLocale(l)}
          className={cn(
            'rounded-full px-3 py-1 font-medium transition-colors',
            locale === l ? 'bg-primary-foreground text-primary' : 'text-primary-foreground/80 hover:text-primary-foreground',
          )}
        >
          {l === 'bn' ? 'বাংলা' : 'English'}
        </button>
      ))}
    </div>
  );
}

type Mode = 'signin' | 'signup' | 'reset';

/** True from tablet width up. Starts false so the server and first client render agree (the phone layout). */
function useWide() {
  const [wide, setWide] = useState(false);
  useEffect(() => {
    const query = window.matchMedia('(min-width: 768px)');
    const update = () => setWide(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);
  return wide;
}

export default function LoginView() {
  const { signIn, signUp, signInWithGoogle, resetPassword, continueAsGuest, canSignIn } = useAuth();
  const { t, list } = useLocale();
  // A first visit is most likely a new student: the sign-up form comes first, sign in is one tap away.
  const [mode, setMode] = useState<Mode>('signup');
  // Just signed out: they have an account, so open on "Sign in" (once).
  useEffect(() => {
    try {
      if (sessionStorage.getItem(SIGNED_OUT_KEY)) {
        sessionStorage.removeItem(SIGNED_OUT_KEY);
        setMode('signin');
      }
    } catch {
      // ignore
    }
  }, []);
  const wide = useWide();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [resetSentTo, setResetSentTo] = useState('');
  // Set when Firebase says the email/password method is switched off for this project: the email forms would only fail, so they step aside.
  const [emailOff, setEmailOff] = useState(false);

  const run = async (action: () => Promise<unknown>, { email = false }: { email?: boolean } = {}) => {
    setLoading(true);
    setError('');
    try {
      await action();
    } catch (err) {
      const key = authErrorKey(err);
      if (email && key === 'auth.errors.notEnabled') {
        setEmailOff(true);
        setError('login.emailOff');
      } else setError(key);
    } finally {
      setLoading(false);
    }
  };

  const switchMode = (next: Mode) => {
    setMode(next);
    setError('');
    setResetSentTo('');
  };

  const emailField = (id: string) => (
    <div className="space-y-2">
      <Label htmlFor={id}>{t('login.email')}</Label>
      <Input
        id={id}
        type="email"
        inputMode="email"
        autoComplete="email"
        autoCapitalize="none"
        className="h-11"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        disabled={loading}
        required
      />
    </div>
  );

  const passwordField = (id: string, isNew: boolean) => (
    <div className="space-y-2">
      <Label htmlFor={id}>{t('login.password')}</Label>
      <Input
        id={id}
        type="password"
        autoComplete={isNew ? 'new-password' : 'current-password'}
        placeholder={isNew ? t('login.passwordHint') : undefined}
        minLength={isNew ? 6 : undefined}
        className="h-11"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        disabled={loading}
        required
      />
    </div>
  );

  const errorBox = error && (
    <Callout tone="danger" className="py-3">
      <span role="alert">{t(error)}</span>
    </Callout>
  );

  const resetView = (
    <div className="space-y-5">
      <div className="space-y-1">
        <h2 className="text-2xl font-semibold tracking-tight">{t('auth.resetTitle')}</h2>
        <p className="text-muted-foreground">{t('auth.resetBody')}</p>
      </div>
      {resetSentTo ? (
        <Callout tone="success" icon={MailCheck}>
          <span role="status">{t('auth.resetSent', { email: resetSentTo })}</span>
        </Callout>
      ) : (
        <form
          className="space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            run(async () => {
              await resetPassword(email);
              setResetSentTo(email.trim());
            }, { email: true });
          }}
        >
          {emailField('reset-email')}
          <Button type="submit" size="lg" className="w-full" disabled={loading}>
            {loading ? t('auth.resetSending') : t('auth.resetCta')}
          </Button>
        </form>
      )}
      {errorBox}
      <Button variant="ghost" className="w-full" onClick={() => switchMode('signin')}>
        {t('auth.backToSignIn')}
      </Button>
    </div>
  );

  const signup = mode === 'signup';

  const mainView = (
    <div className="space-y-5">
      <div className="space-y-1">
        <h2 className="text-2xl font-semibold tracking-tight">{t('login.welcome')}</h2>
        <p className="text-muted-foreground">{canSignIn ? t(signup ? 'login.subtitleSignup' : 'login.subtitleSignin') : t('login.guestNote')}</p>
      </div>

      {canSignIn && (
        <>
          <Button onClick={() => run(signInWithGoogle)} variant={emailOff ? 'default' : 'outline'} size="lg" className="w-full" disabled={loading} data-testid="google-signin">
            {t('login.google')}
          </Button>

          {!emailOff && (
            <>
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <span className="h-px flex-1 bg-border" />
            {t('login.orEmail')}
            <span className="h-px flex-1 bg-border" />
          </div>

          {signup ? (
            <form
              className="space-y-4"
              onSubmit={(e) => {
                e.preventDefault();
                run(() => signUp(name, email, password), { email: true });
              }}
            >
              <div className="space-y-2">
                <Label htmlFor="signup-name">{t('auth.name')}</Label>
                <Input
                  id="signup-name"
                  autoComplete="name"
                  placeholder={t('auth.namePlaceholder')}
                  className="h-11"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  disabled={loading}
                />
              </div>
              {emailField('signup-email')}
              {passwordField('signup-password', true)}
              <Button type="submit" size="lg" className="w-full" disabled={loading}>
                {loading ? t('login.starting') : t('login.startFree')}
              </Button>
            </form>
          ) : (
            <form
              className="space-y-4"
              onSubmit={(e) => {
                e.preventDefault();
                run(() => signIn(email, password), { email: true });
              }}
            >
              {emailField('signin-email')}
              {passwordField('signin-password', false)}
              <div className="-mt-1 text-right">
                <button type="button" onClick={() => switchMode('reset')} className="text-sm font-medium text-brand hover:underline">
                  {t('auth.forgot')}
                </button>
              </div>
              <Button type="submit" size="lg" className="w-full" disabled={loading}>
                {loading ? t('login.signingIn') : t('login.signIn')}
              </Button>
            </form>
          )}

            </>
          )}

          {errorBox}

          {!emailOff && (
          <p className="text-center text-sm text-muted-foreground">
            {t(signup ? 'login.haveAccount' : 'login.noAccount')}{' '}
            <button type="button" onClick={() => switchMode(signup ? 'signin' : 'signup')} className="font-medium text-brand hover:underline">
              {t(signup ? 'login.signIn' : 'login.createFree')}
            </button>
          </p>
          )}
        </>
      )}

      <div className="space-y-2 border-t pt-4">
        <Button onClick={continueAsGuest} variant="secondary" size="lg" className="w-full" disabled={loading}>
          {t('login.guestTry')}
        </Button>
        <p className="text-center text-xs text-muted-foreground">{t('login.guestNote')}</p>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-dvh flex-col bg-background md:flex-row">
      <section className="flex flex-col justify-between gap-5 bg-primary px-6 py-5 text-primary-foreground md:w-1/2 md:gap-10 md:px-12 md:py-12">
        <div className="flex items-center justify-between gap-3">
          <BrandMark />
          <LanguageToggle />
        </div>
        <div className="flex items-center gap-4 md:max-w-lg md:flex-col md:items-start md:gap-6">
          {/* Mino greets first: the exact approved mascot, never a substitute. */}
          <MinoCoachMascot pose="welcome" size={wide ? 'lg' : 'sm'} className="shrink-0" />
          <div className="min-w-0 space-y-3">
            <h1 className="text-xl leading-snug font-semibold tracking-tight text-balance md:text-4xl">{t('login.hero')}</h1>
            <p className="hidden text-primary-foreground/80 md:block">{t('login.heroSub')}</p>
          </div>
        </div>
        {/* Phone: three short chips (the full list needs room). Tablet and up: the full list. */}
        <ul className="flex flex-wrap gap-2 md:hidden" aria-label={t('login.hero')}>
          {list('login.chips').map((text) => (
            <li key={text} className="rounded-full bg-primary-foreground/10 px-3 py-1 text-xs font-medium">
              {text}
            </li>
          ))}
        </ul>
        <ul className="hidden space-y-3 md:block">
          {list('login.pillars').map((text, i) => {
            const Icon = PILLAR_ICONS[i];
            return (
              <li key={text} className="flex items-start gap-3 text-primary-foreground/80">
                <Icon className="mt-0.5 size-5 shrink-0" aria-hidden />
                <span>{text}</span>
              </li>
            );
          })}
        </ul>
        <p className="hidden text-sm text-primary-foreground/70 md:block">{t('login.trust')}</p>
      </section>

      <section className="flex flex-1 items-center justify-center px-6 py-8 md:py-10">
        <div className="w-full max-w-sm">{mode === 'reset' ? resetView : mainView}</div>
      </section>
    </div>
  );
}
