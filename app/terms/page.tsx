import Link from 'next/link';
import type { Metadata } from 'next';
import { APP_NAME } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Terms of Service',
  robots: { index: true, follow: true },
};

export default function TermsOfServicePage() {
  return (
    <main className="mx-auto max-w-2xl px-4 py-10 text-foreground">
      <Link href="/" className="text-sm text-brand hover:underline">
        ← Back to {APP_NAME}
      </Link>

      <h1 className="mt-6 text-2xl font-semibold">Terms of Service</h1>
      <p className="mt-1 text-sm text-muted-foreground">Last updated: {new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</p>

      <div className="mt-4 rounded-md border border-border bg-muted p-3 text-sm text-muted-foreground">
        This is a plain-language set of terms written for {APP_NAME}&apos;s early-access stage. It has not been
        reviewed by a lawyer, and the governing-law section below is intentionally left for the team to fill in with
        legal advice — treat this as a good-faith draft rather than a final legal document.
      </div>

      <section className="mt-6 space-y-3 text-sm leading-relaxed">
        <h2 className="text-lg font-medium text-foreground">1. Using {APP_NAME}</h2>
        <p>
          By creating an account or using {APP_NAME}, you agree to these terms. {APP_NAME} is an IELTS preparation,
          vocabulary and study-abroad guidance app, including an AI mentor called Mino.
        </p>

        <h2 className="mt-6 text-lg font-medium text-foreground">2. {APP_NAME} is a study tool, not a guarantee</h2>
        <p>
          Mino&apos;s feedback, practice band estimates, and study plans are generated to help you practise — they
          are not official IELTS scores and do not guarantee any particular result in the real IELTS test. Treat
          them as practice guidance, not a certified assessment.
        </p>

        <h2 className="mt-6 text-lg font-medium text-foreground">3. Your account</h2>
        <p>
          You are responsible for keeping your account credentials secure and for anything that happens under your
          account. Please give us accurate information when you sign up.
        </p>

        <h2 className="mt-6 text-lg font-medium text-foreground">4. Premium subscriptions</h2>
        <p>
          Some features require a paid Premium subscription, billed monthly or yearly through Stripe. Subscriptions
          renew automatically until you cancel; you can cancel at any time to stop future renewals. Refund requests
          are considered case by case — contact us (see below) if something went wrong with a charge.
        </p>

        <h2 className="mt-6 text-lg font-medium text-foreground">5. Acceptable use</h2>
        <p>
          Please use {APP_NAME} fairly: do not try to break, scrape, or abuse the service or Mino, share your
          account with people it was not created for, or use the AI mentor to generate content unrelated to your own
          learning.
        </p>

        <h2 className="mt-6 text-lg font-medium text-foreground">6. Practice content</h2>
        <p>
          Some practice materials are adapted from third-party test-preparation publishers. We use them only for
          non-commercial, educational practice within the app, and will remove or replace any material if a rights
          holder asks us to.
        </p>

        <h2 className="mt-6 text-lg font-medium text-foreground">7. Ending your account</h2>
        <p>
          You can stop using {APP_NAME} and ask us to delete your account at any time (see Contact below). We may
          suspend or end accounts that break these terms.
        </p>

        <h2 className="mt-6 text-lg font-medium text-foreground">8. No warranty, limited liability</h2>
        <p>
          {APP_NAME} is provided &quot;as is&quot;, without warranties of any kind. To the extent allowed by law, we
          are not liable for indirect or consequential losses arising from your use of the app.
        </p>

        <h2 className="mt-6 text-lg font-medium text-foreground">9. Governing law</h2>
        <p className="text-muted-foreground">
          [To be confirmed with legal counsel — the team should decide and state which country&apos;s law governs
          these terms before relying on this section.]
        </p>

        <h2 className="mt-6 text-lg font-medium text-foreground">10. Changes to these terms</h2>
        <p>We may update these terms as {APP_NAME} changes. We will update the date at the top of this page when we do.</p>

        <h2 className="mt-6 text-lg font-medium text-foreground">Contact</h2>
        <p>
          Questions about these terms can be sent to{' '}
          {/* TODO(owner): replace with the team's real support address before this is relied on. */}
          <a className="text-brand hover:underline" href="mailto:support@vocabrain.app">
            support@vocabrain.app
          </a>
          .
        </p>
      </section>
    </main>
  );
}
