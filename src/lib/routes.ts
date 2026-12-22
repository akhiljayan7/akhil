export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://akhiltj.in";

export const ROUTES = {
  home: "/",
  portfolio: "/portfolio",
  jobs: "/jobs",
  contact: "/#contact",
  adminLogin: "/admin/login",
  adminDashboard: "/admin/dashboard",
} as const;
