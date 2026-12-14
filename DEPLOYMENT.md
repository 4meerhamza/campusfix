# Deployment (Supabase, GitHub, Vercel)

Free-tier notes: Supabase Free and Vercel Hobby are free for personal, non-commercial use. Limits change over time, so check each provider's pricing page before relying on them. Vercel Hobby is not for commercial use.

## 1. Supabase
Create the project, run `supabase-setup.sql`, and copy the URL and publishable key as described in README Step 7.

Authentication redirect URLs: go to **Authentication > URL Configuration**. Set **Site URL** to your Vercel domain (for example `https://campusfix-yourname.vercel.app`) and add `http://localhost:3000` and `https://campusfix-yourname.vercel.app/**` to **Redirect URLs**. This app uses direct password login and does not depend on OAuth redirects, but the site URL matters for confirmation emails.

## 2. GitHub
PowerShell, from inside the `campusfix` folder:
```powershell
git init
git add .
git status
git commit -m "Initial CampusFix project"
```
Verify `git status` does NOT list `.env.local`. The `.gitignore` excludes it.

Create an empty repository named `campusfix` at https://github.com/new (no README). Then:
```powershell
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/campusfix.git
git push -u origin main
```
macOS/Linux: the same commands work in Terminal.

Check: open the repository on GitHub and confirm `.env.example` is present but `.env.local` is absent.

## 3. Vercel
1. Sign up at https://vercel.com with GitHub.
2. **Add New > Project**, import the `campusfix` repository.
3. Framework preset: Next.js (auto-detected). Keep the default build command.
4. Under **Environment Variables**, add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`.
5. Click **Deploy** and wait for it to finish. Copy the URL shown.
6. Update Supabase redirect and site URLs (section 1) to this domain.
7. Test: register, submit, log in as admin, and update status on the live site.
8. Redeploy after changes: `git add . && git commit -m "message" && git push`. Vercel redeploys automatically.

## Troubleshooting
- Blank data or "Could not load issues": check the environment variables in Vercel and redeploy.
- Login loops: check the Site URL in Supabase.
- Build fails: run `npm run build` locally and read the first error.
