import type { AdminModuleSlug, AdminNavItem } from "@/types/admin";
import type { AppRole } from "@/types/database";

const ROLE_WEIGHT: Record<AppRole, number> = {
  candidate: 10,
  employer: 20,
  moderator: 30,
  admin: 40,
  super_admin: 50,
};

export function hasMinRole(userRole: AppRole | null | undefined, minRole: AppRole): boolean {
  if (!userRole) return false;
  return ROLE_WEIGHT[userRole] >= ROLE_WEIGHT[minRole];
}

export function canAccessAdminDashboard(role: AppRole | null | undefined): boolean {
  return hasMinRole(role, "moderator");
}

export function canChangeUserRole(
  actorId: string,
  targetUserId: string,
  actorRole: AppRole | null | undefined
): boolean {
  // Strictly enforce at app layer AND PostgreSQL trigger layer:
  // 1) No user can change their own role.
  // 2) Only active super_admin can change another user's role.
  if (actorId === targetUserId) return false;
  return actorRole === "super_admin";
}

export const ADMIN_MODULES: AdminNavItem[] = [
  { slug: "overview", label: "Dashboard Overview", description: "Platform health, queues, and quick actions.", minRole: "moderator" },
  { slug: "vacancies", label: "Vacancies", description: "Add, edit, publish, and archive verified opportunities.", minRole: "moderator" },
  { slug: "submissions", label: "Employer Submissions", description: "Approve or reject employer-submitted listings.", minRole: "moderator" },
  { slug: "institutions", label: "Institutions", description: "Verify museums, archives, conservation labs, and universities.", minRole: "admin" },
  { slug: "users", label: "Registered Users", description: "View users and manage roles (Super Admin only for role changes).", minRole: "admin" },
  { slug: "categories", label: "Career Categories", description: "Manage taxonomy and category descriptions.", minRole: "admin" },
  { slug: "templates", label: "CV & Letter Templates", description: "Configure free and premium builder templates.", minRole: "admin" },
  { slug: "ads", label: "Videos, Audio & Ads", description: "Manage video embeds, audio spots, Google AdSense, and sponsor banners.", minRole: "admin" },
  { slug: "affiliates", label: "Affiliate Links", description: "Manage affiliate books, conservation kits, and disclosures.", minRole: "admin" },
  { slug: "sponsored", label: "Sponsored Vacancies", description: "Manage sponsored opportunity placements and billing.", minRole: "admin" },
  { slug: "pages", label: "Design & Media Studio", description: "Redesign theme colors, hero text, video/audio players, and portfolio photos.", minRole: "admin" },
  { slug: "analytics", label: "Analytics & Revenue", description: "Traffic, outbound clicks, and multi-stream revenue.", minRole: "admin" },
  { slug: "logs", label: "Activity Logs", description: "Immutable audit trail of admin and moderator actions.", minRole: "admin" },
  { slug: "settings", label: "Website Settings", description: "Security policies, MFA enforcement, and feature flags.", minRole: "super_admin" },
];

export function canAccessAdminModule(role: AppRole | null | undefined, moduleSlug: AdminModuleSlug): boolean {
  const item = ADMIN_MODULES.find((m) => m.slug === moduleSlug);
  if (!item) return false;
  return hasMinRole(role, item.minRole);
}
