import Link from 'next/link';
import type { Metadata } from 'next';
import { APP_NAME } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  robots: { index: true, follow: true },
};

export default function PrivacyPolicyPage() {
  return (
    <main className="mx-auto max-w-2xl px-4 py-10 text-foreground">
      <Link href="/" className="text-sm text-brand hover:underline">
        ← Back to {APP_NAME}
      </Link>

      <h1 className="mt-6 text-2xl font-semibold">Privacy Policy</h1>
      <p className="mt-1 text-sm text-muted-foreground">Last updated: {new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</p>

      <div className="mt-4 rounded-md border border-border bg-muted p-3 text-sm text-muted-foreground">
        This is a plain-language policy written for {APP_NAME}&apos;s early-access stage. It describes what the app
        actually does today, as accurately as we can. It has not been reviewed by a lawyer, so treat it as a good-faith
        description rather than a final legal document.
      </div>

      <section className="mt-6 space-y-3 text-sm leading-relaxed">
        <h2 className="text-lg font-medium text-foreground">What we collect</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>Account information</strong>: your name and email address, through Firebase Authentication,
            when you sign up or sign in.
          </li>
          <li>
            <strong>Learning data</strong>: your lesson progress, test scores, mistakes, and practice history, stored
            in our database (Firestore) so your progress is saved between sessions.
          </li>
          <li>
            <strong>Content you write or say</strong>: essays, speaking answers, and chat messages you send to Mino
            (our AI mentor) are sent to Google&apos;s Gemini AI to generate feedback. We do not sell this content or
            use it to train third-party models beyond what Google&apos;s own API terms describe.
          </li>
          <li>
            <strong>Speech</strong>: in the Speaking test, your browser converts your voice into text so Mino can read
            it. On some browsers (for example Chrome) this means your voice is sent to that browser&apos;s own speech
            service, not to us. The audio recording you make is kept only on your device and is never uploaded by us.
          </li>
          <li>
            <strong>Payment information</strong>: if you subscribe to Premium, payments are handled entirely by
            Stripe. We never see or store your full card number — only a reference (like your subscription status)
            that Stripe sends us.
          </li>
        </ul>

        <h2 className="mt-6 text-lg font-medium text-foreground">Who we share data with</h2>
        <p>
          We use a small number of service providers to run {APP_NAME}, and each only sees the data it needs to do
          its job: Firebase/Google Cloud (accounts and database), Google Gemini (AI feedback on writing, speaking and
          chat), Stripe (payments), and your browser&apos;s own speech-to-text engine (converting your voice to
          text). We do not sell your personal data to anyone.
        </p>

        <h2 className="mt-6 text-lg font-medium text-foreground">Children and age</h2>
        <p>
          Many {APP_NAME} users are preparing for IELTS as students, and some are under 18. Sign-up today does not
          have a separate parental-consent step or age-verification check. If you are under 13, please only use{' '}
          {APP_NAME} with a parent or guardian&apos;s permission and supervision.
        </p>

        <h2 className="mt-6 text-lg font-medium text-foreground">How long we keep data</h2>
        <p>
          We keep your account and learning data for as long as your account exists, so your progress stays
          available to you. You can ask us to delete your account and associated data at any time (see Contact
          below).
        </p>

        <h2 className="mt-6 text-lg font-medium text-foreground">Security</h2>
        <p>
          Your data is protected by Firestore security rules so that, by default, you can only read and write your
          own data. No system is completely secure, and we cannot guarantee absolute security of information
          transmitted over the internet.
        </p>

        <h2 className="mt-6 text-lg font-medium text-foreground">Changes to this policy</h2>
        <p>
          We may update this policy as {APP_NAME} changes. We will update the date at the top of this page when we
          do.
        </p>

        <h2 className="mt-6 text-lg font-medium text-foreground">Contact</h2>
        <p>
          Questions about this policy, or requests to see or delete your data, can be sent to{' '}
          {/* TODO(owner): replace with the team's real support address before this is relied on. */}
          <a className="text-brand hover:underline" href="mailto:privacy@vocabrain.app">
            privacy@vocabrain.app
          </a>
          .
        </p>
      </section>
    </main>
  );
}
