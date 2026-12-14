# CampusFix: Hackathon Presentation

## Problem
Campus issues are reported through scattered channels. Administrators lack one queue, and students never learn if a report was acted on.

## Solution
A cloud web app where students report issues with structured fields and track status, while administrators triage, update and measure resolution.

## Objectives
Structured reporting, real-time status visibility, secure role separation, and data-driven administration.

## Features
Registration and login, student dashboard, issue submission with validation, tracking with search and filters, admin dashboard with three charts, admin status and priority management.

## Technology stack
Next.js (App Router), React, TypeScript, Tailwind CSS, Recharts, Lucide icons, Supabase (Postgres, Auth, RLS), Zod, Vercel, GitHub.

## Architecture
Browser, then Next.js server, then Supabase. See ARCHITECTURE.md.

## Database design
Two tables (`profiles`, `issues`), indexes on status, category, priority and date, and Row Level Security policies.

## Authentication
Supabase Auth issues a session stored in cookies. Middleware and server checks enforce it.

## Security
RLS in Postgres, guard triggers for protected columns, server-side role checks, input validation, and only the publishable key in the browser.

## Cloud deployment
GitHub holds the code. Vercel builds and hosts the app. Supabase hosts the database and auth.

## Technical decisions
Server actions instead of a separate API keep the code small. RLS keeps security at the data layer. Zod validates on the server.

## Limitations
No email notifications. No file attachments. No image uploads. No comments thread. Admin accounts are created manually via SQL.

## Future improvements
Notifications, attachments, comments, per-building analytics, and an audit log of status changes.

## Demo script (60 to 90 seconds)
1. Show the landing page and the problem statement.
2. Register as a student, then submit a projector issue.
3. Show the generated issue code on the detail page.
4. Log in as admin, show the charts updating, and move the issue to In Progress.
5. Log in as the student and show the status change.

## Two-minute technical explanation
The browser talks to Next.js server actions. Each action checks the Supabase session, validates input with Zod, and writes to Postgres. RLS policies and triggers decide what each role can read or change. The database is the final authority, not the frontend.

## Ten likely judge questions
1. How do you stop students from becoming admins? Roles are set only by SQL; a trigger blocks role changes by non-admins.
2. Is the service-role key exposed? No. The app uses only the publishable key.
3. Why Supabase? Auth, Postgres and RLS in one free tier.
4. How are charts computed? From live query results, not hardcoded numbers.
5. What happens with bad input? Zod rejects it on the server and the form shows field errors.
6. Can a student see another student's issues? No, RLS filters rows by reporter_id.
7. How is it deployed? GitHub push triggers a Vercel build.
8. What is not tested? See the limitations section of the delivery notes.
9. How do you scale? Postgres indexes and pagination limits are in place; more would be added as usage grows.
10. Why not microservices? The problem fits one app; simpler is safer for a 120-minute build and a beginner team.
