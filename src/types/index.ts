export const CATEGORIES = ["Electricity", "Internet", "Classroom", "Furniture", "Cleanliness", "Water", "Other"] as const;
export const PRIORITIES = ["Low", "Medium", "High", "Critical"] as const;
export const STATUSES = ["Pending", "In Progress", "Resolved"] as const;

export type Category = (typeof CATEGORIES)[number];
export type Priority = (typeof PRIORITIES)[number];
export type Status = (typeof STATUSES)[number];
export type Role = "student" | "admin";

export interface Issue {
  id: string;
  issue_code: string;
  reporter_id: string;
  title: string;
  description: string;
  category: Category;
  location: string;
  priority: Priority;
  status: Status;
  created_at: string;
  updated_at: string;
  reporter?: { full_name: string } | null;
}
