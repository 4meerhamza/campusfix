# Architecture

Browser (React pages, Tailwind, Recharts)
  -> Next.js server components and server actions (validate with Zod, check session)
  -> Supabase (Auth for identity, Postgres with RLS for data)

Request flow for a submission: form posts to the `createIssue` server action, which validates input, reads the session cookie, and inserts into `issues`. RLS checks that `reporter_id` matches the logged-in user and status is `Pending`. The trigger assigns the issue code. The app redirects to the issue page.

Middleware refreshes the session cookie and redirects anonymous users away from /dashboard and /admin. Layouts re-check role on the server, and the database enforces it again.

Charts are computed from query results on the server and passed to client chart components.
