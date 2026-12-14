# Database Guide

## Tables
- `profiles`: one row per auth user (`id` references `auth.users`), with `full_name` and `role` (`student` or `admin`).
- `issues`: reports with `issue_code` (unique, e.g. `CF-20261214-A1B2C3`), `reporter_id`, `title`, `description`, `category`, `location`, `priority`, `status`, and timestamps.

## Automation
- `on_auth_user_created` creates a `profiles` row with role `student` on signup. The role cannot be set by the client.
- `generate_issue_code` fills `issue_code` on insert.
- `set_updated_at` maintains `updated_at`.

## Row Level Security
- Students can read only their own issues and insert issues they own with status `Pending`.
- Admins (checked with `is_admin()`) can read all issues and update them.
- Nobody can delete issues through the API (no delete policy).
- `guard_protected_columns` blocks non-admins from changing `status`, `priority`, `reporter_id`, `issue_code`, or a profile's `role`, even if a request bypasses the frontend.

## Why this matters
The browser holds only the publishable key. Authorization happens in Postgres, so a modified frontend cannot escalate privileges.
