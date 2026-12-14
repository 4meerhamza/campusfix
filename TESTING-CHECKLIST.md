# Manual Testing Checklist

- [ ] Landing page loads with navigation, features, how-it-works and footer.
- [ ] Register rejects a weak password and invalid email with messages.
- [ ] Register creates a student account and lands on /dashboard.
- [ ] Logout returns to /login.
- [ ] Visiting /dashboard while logged out redirects to /login.
- [ ] Submitting an empty issue form shows field errors and saves nothing.
- [ ] Valid issue submission redirects to a detail page with an issue code.
- [ ] Dashboard counts match the issues shown.
- [ ] Search and status/category filters update the list.
- [ ] Student visiting /admin is redirected to /dashboard.
- [ ] Admin dashboard counts and charts reflect database rows.
- [ ] Admin can change status and priority and see a success message.
- [ ] Student sees the updated status after refresh.
- [ ] Layout works on a narrow phone width and a desktop width.
