// Firebase Admin SDK bootstrap — SERVER ONLY.
//
// Never import this module from client code ('use client' components, or any
// module they import): it reads the service-account credentials and must only
// ever run on the server (API routes, server helpers).
//
// Credentials come from environment variables only — never commit a
// service-account JSON file or paste key material into code:
//   FIREBASE_PROJECT_ID, FIREBASE_CLIENT_EMAIL, FIREBASE_PRIVATE_KEY
// (the private key in .env / Vercel is one line with literal `\n`; the
// `\\n` -> newline replacement below handles that).
// See .env.example and docs/PAYMENT-TRIAL-MODE.md.
import { cert, getApps, initializeApp, type App } from 'firebase-admin/app';
import { getAuth, type Auth } from 'firebase-admin/auth';
import { getFirestore, type Firestore } from 'firebase-admin/firestore';

let app: App | null = null;

function readServiceAccount(): { projectId: string; clientEmail: string; privateKey: string } {
  const projectId = process.env.FIREBASE_PROJECT_ID;
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
  const privateKeyRaw = process.env.FIREBASE_PRIVATE_KEY;
  const missing = [
    !projectId ? 'FIREBASE_PROJECT_ID' : null,
    !clientEmail ? 'FIREBASE_CLIENT_EMAIL' : null,
    !privateKeyRaw ? 'FIREBASE_PRIVATE_KEY' : null,
  ].filter((x): x is string => x !== null);
  if (missing.length > 0) {
    throw new Error(
      `Firebase Admin SDK is not configured: missing ${missing.join(', ')}. ` +
        'Set them in the server environment (see .env.example). No payment, trial, or server-side entitlement code can run without them.',
    );
  }
  // Service-account private keys are stored as a single line with literal \n.
  const privateKey = privateKeyRaw!.replace(/\\n/g, '\n');
  return { projectId: projectId!, clientEmail: clientEmail!, privateKey };
}

/**
 * Lazily initialises the Admin SDK exactly once and returns the app.
 * Throws a clear error (no secret material in the message) when the
 * service-account environment variables are absent.
 */
export function getAdminApp(): App {
  if (app) return app;
  const existing = getApps();
  if (existing.length > 0) {
    app = existing[0] as App;
    return app;
  }
  const { projectId, clientEmail, privateKey } = readServiceAccount();
  app = initializeApp({ credential: cert({ projectId, clientEmail, privateKey }), projectId });
  return app;
}

/** Firebase Auth (Admin): verify ID tokens, look up users. */
export function getAdminAuth(): Auth {
  return getAuth(getAdminApp());
}

/** Firestore (Admin): bypasses security rules — only ever call from server code. */
export function getAdminDb(): Firestore {
  return getFirestore(getAdminApp());
}
