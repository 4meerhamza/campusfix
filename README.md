# CampusFix: Smart Campus Issue Reporting & Tracking

Students report campus problems (broken projectors, Wi-Fi, leaks). Administrators triage them, change status and priority, and watch resolution on live charts. Built with Next.js (App Router), TypeScript, Tailwind, Supabase (Postgres, Auth, RLS) and deployable to Vercel.

## Step 1: Extract the project
Right-click `campusfix-complete-project.zip` and choose **Extract All**. Pick a folder you will remember, such as `Documents\campusfix`.

## Step 2: Open it in VS Code
Open VS Code, choose **File > Open Folder**, and select the `campusfix` folder (the one containing `package.json`).

## Step 3: Install Node.js (if needed)
Install the LTS version from https://nodejs.org. Check in a terminal with `node -v` (v20 or newer) and `npm -v`.

## Step 4: Open the terminal
In VS Code press `` Ctrl+` `` or choose **Terminal > New Terminal**.

## Step 5: Install dependencies
```powershell
npm install
```

## Step 6: Create `.env.local`
Copy `.env.local.example` to `.env.local` (in PowerShell: `Copy-Item .env.local.example .env.local`). Keep it out of Git.

## Step 7: Create the Supabase project
1. Sign up at https://supabase.com and click **New project**. Choose a name, a region, and a database password (store it safely).
2. Wait for provisioning to finish (about 2 minutes).
3. Go to **Project Settings > API**. Copy the **Project URL** into `NEXT_PUBLIC_SUPABASE_URL` and the **publishable** (or anon) key into `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` in `.env.local`.
4. Go to **Authentication > Providers > Email**. For fast local testing, you may turn **Confirm email** off. If it stays on, students must confirm by email before logging in.

**Public vs secret:** the URL and publishable key are safe in browser code. Never put the `service_role` key in this project or in any `NEXT_PUBLIC_` variable.

## Step 8: Run the database SQL
1. In Supabase, open **SQL Editor > New query**.
2. Paste the entire contents of `supabase-setup.sql` and click **Run**. It should report "Success".
3. Optional demo data: register a student account first, then run `supabase/seed.sql`.

## Step 9: Start the app
```powershell
npm run dev
```
Open http://localhost:3000.

## Step 10: Test the features
1. **Register:** go to /register, create a student account, and confirm you land on the dashboard.
2. **Submit an issue:** click "Report an issue", fill in the form, and submit. You should be redirected to the issue detail page with a code like `CF-20261214-A1B2C3`.
3. **Track:** return to the dashboard. Search, and filter by status and category.
4. **Make an admin:** register a second account, e.g. `admin@youruniversity.edu`. In SQL Editor run the admin provisioning statement at the bottom of `supabase-setup.sql` with that email.
5. **Admin:** log in as the admin. Open the admin dashboard (charts and counts come from the database), open an issue, change its status to In Progress, then Resolved, and save.
6. **Verify the student sees the change:** log in as the student and refresh the issue page.
7. **Security check:** as a student, try to open `/admin` (you should be redirected). Students cannot change status through the API because the database blocks it.

## Project layout
```
src/app/            pages (landing, login, register, dashboard, admin)
src/components/     UI pieces (forms, tables, charts, badges)
src/lib/            server actions, validation, Supabase clients
src/middleware.ts   protects /dashboard and /admin
supabase/           migration and optional seed SQL
supabase-setup.sql  full database script to run in the SQL Editor
```

See DEPLOYMENT.md to publish online, DATABASE-GUIDE.md for the schema and security model, ARCHITECTURE.md for how the pieces connect, and TESTING-CHECKLIST.md for full manual testing.
