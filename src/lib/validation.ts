import { z } from "zod";
import { CATEGORIES, PRIORITIES, STATUSES } from "@/types";

export const issueSchema = z.object({
  title: z.string().trim().min(5, "Title must be at least 5 characters").max(120, "Title is too long"),
  description: z.string().trim().min(10, "Description must be at least 10 characters").max(2000, "Description is too long"),
  category: z.enum(CATEGORIES, { errorMap: () => ({ message: "Choose a valid category" }) }),
  location: z.string().trim().min(2, "Enter a building or room").max(100, "Location is too long"),
  priority: z.enum(PRIORITIES, { errorMap: () => ({ message: "Choose a valid priority" }) }),
});

export const adminUpdateSchema = z.object({
  id: z.string().uuid(),
  status: z.enum(STATUSES).optional(),
  priority: z.enum(PRIORITIES).optional(),
});

export const loginSchema = z.object({
  email: z.string().trim().email("Enter a valid email"),
  password: z.string().min(1, "Password is required"),
});

export const registerSchema = z.object({
  fullName: z.string().trim().min(2, "Name must be at least 2 characters").max(100),
  email: z.string().trim().email("Enter a valid email"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .regex(/[A-Z]/, "Include an uppercase letter")
    .regex(/[a-z]/, "Include a lowercase letter")
    .regex(/[0-9]/, "Include a number"),
});
