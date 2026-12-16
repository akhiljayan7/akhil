export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://akhiltj.in";

export const ROUTES = {
  home: "/",
  portfolio: "/portfolio",
  careers: "/careers",
  jobs: "/careers/jobs",
  cvBuilder: "/careers/cv-builder",
  letterBuilder: "/careers/letter-builder",
  resources: "/careers/resources",
  employers: "/careers/employers",
  careersAccount: "/careers/account",
  adminLogin: "/admin/login",
  adminDashboard: "/admin/dashboard",
  disclosures: "/disclosures",
  privacy: "/privacy",
  terms: "/terms",
  acknowledgements: "/acknowledgements",
} as const;

export type AppRouteKey = keyof typeof ROUTES;
