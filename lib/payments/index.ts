// Provider registry for local (Bangladesh) payment gateways.
import { aamarpayProvider } from './aamarpay';
import { sslcommerzProvider } from './sslcommerz';
import type { LocalProviderId, PaymentProvider } from './types';

export * from './types';
export { sslcommerzProvider } from './sslcommerz';
export { aamarpayProvider } from './aamarpay';

const PROVIDERS: Record<LocalProviderId, PaymentProvider> = {
  sslcommerz: sslcommerzProvider,
  aamarpay: aamarpayProvider,
};

export function isLocalProviderId(value: unknown): value is LocalProviderId {
  return value === 'sslcommerz' || value === 'aamarpay';
}

export function getLocalProvider(id: LocalProviderId): PaymentProvider {
  return PROVIDERS[id];
}
