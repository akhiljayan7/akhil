export type AdminModuleSlug =
  | "overview"
  | "vacancies"
  | "submissions"
  | "institutions"
  | "users"
  | "categories"
  | "templates"
  | "ads"
  | "affiliates"
  | "sponsored"
  | "pages"
  | "analytics"
  | "logs"
  | "settings";

export interface AdminNavItem {
  slug: AdminModuleSlug;
  label: string;
  description: string;
  minRole: "moderator" | "admin" | "super_admin";
}
