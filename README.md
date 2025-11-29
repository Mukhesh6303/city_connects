# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:


## Login CAPTCHA

A simple client-side CAPTCHA was added to the Login page to prevent automated login attempts in the demo app. The CAPTCHA is a small arithmetic challenge (e.g. "What is 7 + 4?") that must be answered correctly before the login request is accepted.

How it works:
- The login form generates a random arithmetic question when the page loads.
- You must enter the correct numeric answer and submit the form.
- The front-end validates the answer and passes a captchaVerified flag to the mock auth service.

Demo credentials:
- Admin: `admin@smartcity.com` / `admin123`
- User: `user@smartcity.com` / `user123`

To test the CAPTCHA flow:
1. Start the dev server: `npm run dev` (or the command you usually use).
2. Open the Login page.
3. Answer the arithmetic question shown in the captcha box and click Login.
4. If the captcha answer is incorrect, you'll see an error preventing login.

## Local persistence for demo data

Changes you make in the UI (adding services, reports, feedback, registering new users, etc.) are now saved to your browser's localStorage for this demo project. That means edits will survive page reloads on the same machine and browser profile.

Notes:
- This is a client-side, browser-only persistence mechanism (no backend). It is intended for demo and local development convenience.
- For production you should use a server-side database and proper API endpoints — localStorage is not secure and can be cleared by the user.

Status handling:
- Status strings for reports and feedback are normalized internally (lowercase, underscores) so the admin and user views stay consistent. UI components show a human-friendly label and color for each status (e.g. "Pending", "In Progress", "Resolved").

Live updates between admin and user dashboards:
- The mock service exposes a small subscription API so UI components can listen for report changes. When reports are added/updated via the admin dashboard, subscribers (including the user dashboard) will get notified and refresh their local lists automatically in the demo. This keeps status changes — like moving a report from "Pending" to "Resolved" — in sync across views.

Force re-login on back/undo navigation:
- To increase demo security for the dashboard, the Login page now detects browser back/forward (POP) navigation to the login route and automatically logs out any existing session. That means if you log in to a dashboard and then use the browser back (undo) navigation to return to the login page, you'll be asked to re-enter credentials rather than staying logged in.

Persisted state migration:
- On load we normalize persisted statuses for reports and feedback so older values (for example stored as "In Progress" or "in-progress") are interpreted correctly as the canonical form ("in_progress"). This keeps the app compatible with previously-saved demo data and fixes cases where selects in the UI wouldn't match the stored value.
