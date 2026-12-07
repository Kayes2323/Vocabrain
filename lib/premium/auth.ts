// Small pure helpers for Firebase ID-token auth on API routes (Master Spec
// P0-02). The routes verify the token with the Admin SDK; these helpers hold
// the rules the tests pin down, so the route and the test share one code path.

/** Extracts the token from `Authorization: Bearer <token>`; null when absent/malformed. */
export function parseBearerToken(authorization: string | null): string | null {
  if (!authorization || !authorization.startsWith('Bearer ')) return null;
  const token = authorization.slice('Bearer '.length).trim();
  return token.length > 0 ? token : null;
}

/**
 * Body-identity rule: the request body must never override the verified
 * token. A missing body userId is fine; a present one that differs from the
 * token uid is forgery (route answers 403). The body email is always
 * ignored — the token email is the source of truth.
 */
export function bodyUserIdMatchesToken(tokenUid: string, bodyUserId: unknown): boolean {
  if (bodyUserId === undefined || bodyUserId === null) return true;
  return bodyUserId === tokenUid;
}
