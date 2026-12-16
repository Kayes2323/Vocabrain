/**
 * Which Home destinations exist yet. Each flag turns on in the phase that builds the route, so Home never links to a missing page.
 */
export const HOME_ROUTES = {
  updates: true,
  videos: true,
  notifications: false,
} as const;
