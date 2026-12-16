/**
 * Central feature flags for public-facing features removed during the editorial audit.
 * Keep set to `false` unless explicitly re-enabled by the site owner.
 */
export const PUBLIC_FEATURE_FLAGS = {
  /** Advertisements, sponsor panels, affiliate cards, trending video blocks, paid review forms, and AdSense */
  showAdsAndSponsors: false,
  /** Job search and vacancy sections on the homepage (job board now lives solely on /careers/jobs) */
  showHomepageJobsAndSearch: false,
  /** Public /admin link in site footer */
  showAdminFooterLink: true,
  /** Standalone /careers overview hub (redirects directly to /careers/jobs when false) */
  showCareersHubPage: false,
  /** Show Acknowledgements link in public navigation & footer */
  showAcknowledgementsNavLink: false,
  /** Show raw Wikimedia audio filenames on /disclosures */
  showRawAudioCreditsOnDisclosures: false,
} as const;
