# Auth Module — Login & Sign-Up (React + Tailwind CSS)

A production-ready Login / Sign-Up module built with React, React Router, and Tailwind CSS.

## Design concept — "Nodeway"

The module is themed around a subtle idea: signing in or signing up is *joining a network*.
The left brand panel on desktop shows an animated constellation (dots slowly drifting, connected
by gradient lines) that echoes this concept without being loud about it.

- **Colors**: deep navy `#0B1120` / `#070B14`, teal `#2DD4BF`, violet `#8B5CF6`, amber `#FBBF24` (warnings), coral `#F1615C` (errors).
- **Type**: Space Grotesk (display), Inter (body), JetBrains Mono (labels/eyebrows).
- **Layout**: split-screen on desktop (brand panel + form card), single column on mobile/tablet.

## Getting started

```bash
npm install
npm run dev
```

Then open the printed local URL. Routes:
- `/` — Login
- `/signup` — Sign-Up
- `/forgot-password` — Forgot Password (UI only)

## Project structure

```
src/
  components/
    AuthLayout.jsx            split-screen layout + constellation graphic
    FormField.jsx             reusable labeled input with error state
    PasswordToggle.jsx        show/hide password eye icon
    PasswordStrengthMeter.jsx segmented strength bar
    ToastContainer.jsx        renders the toast stack
  context/
    ToastContext.jsx          ToastProvider + useToast() hook
  hooks/
    useFormValidation.js      generic form state/validation hook
  pages/
    Login.jsx
    Signup.jsx
    ForgotPassword.jsx
  utils/
    validators.js             email / password / confirm-password / required validators
  App.jsx                     routes
  main.jsx                    entry point
  index.css                   Tailwind directives + base styles
```

## Features implemented

- Email format validation, password strength validation (length, upper/lower, number, special char),
  confirm-password matching, and required-field checks — all client-side, live as you type.
- Toast notifications (success / error / warning / info) with enter/exit animation, auto-dismiss, and manual close.
- Show/Hide password toggle on both password fields.
- "Forgot password" link (routes to a working UI-only page) and "Remember me" checkbox on Login.
- Submit button disabled until the form passes validation (and, on Sign-Up, until Terms are accepted).
- Loading state (spinner + disabled button) while the simulated request is in flight.
- Fully responsive: stacks to a single column below the `lg` breakpoint; brand panel collapses to a compact header.
- Reduced-motion users get animations disabled automatically (`prefers-reduced-motion`).

## Wiring up a real backend

Both `Login.jsx` and `Signup.jsx` simulate the request with `setTimeout`. Replace the block marked
`// Simulated API call` with a real `fetch`/`axios` call to your auth endpoint, and adjust the
`catch` block to surface your API's real error messages via `toast.error(...)`.
