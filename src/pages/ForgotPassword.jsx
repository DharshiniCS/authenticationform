import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { KeyRound, Loader2 } from 'lucide-react';
import AuthLayout from '../components/AuthLayout.jsx';
import FormField from '../components/FormField.jsx';
import { useFormValidation } from '../hooks/useFormValidation.js';
import { validateEmail } from '../utils/validators.js';
import { useToast } from '../context/ToastContext.jsx';

export default function ForgotPassword() {
  const toast = useToast();
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const { values, errors, touched, isValid, handleChange, handleBlur, touchAll } = useFormValidation(
    { email: '' },
    { email: validateEmail }
  );

  async function handleSubmit(e) {
    e.preventDefault();
    touchAll();
    if (!isValid) {
      toast.error('Enter a valid email address.');
      return;
    }
    setSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setSubmitting(false);
    setSent(true);
    toast.success('Reset link sent — check your inbox.');
  }

  return (
    <AuthLayout
      eyebrow="Reset access"
      title="Losing the thread happens to everyone."
      tagline="Tell us your email and we'll send a link to reconnect you to your account."
    >
      <div className="rounded-2xl bg-white p-7 shadow-sm ring-1 ring-mist-300/60 sm:p-9">
        <div className="mb-7 flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-400/10">
            <KeyRound className="h-4 w-4 text-amber-500" />
          </span>
          <div>
            <h2 className="font-display text-xl font-semibold text-ink-900">Forgot password</h2>
            <p className="text-sm text-ink-600/60">We'll email you a reset link.</p>
          </div>
        </div>

        {sent ? (
          <p className="rounded-lg bg-teal-500/10 px-4 py-3 text-sm text-teal-700">
            If an account exists for <span className="font-semibold">{values.email}</span>, a reset link is on its way.
          </p>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
            <FormField
              id="email"
              label="Email address"
              type="email"
              placeholder="you@example.com"
              autoComplete="email"
              value={values.email}
              onChange={handleChange('email')}
              onBlur={handleBlur('email')}
              error={errors.email}
              touched={touched.email}
            />
            <button
              type="submit"
              disabled={!isValid || submitting}
              className="flex items-center justify-center gap-2 rounded-lg bg-ink-950 px-4 py-2.5 text-sm font-semibold text-white transition
                hover:bg-ink-900 disabled:cursor-not-allowed disabled:bg-mist-300 disabled:text-ink-600/50"
            >
              {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
              {submitting ? 'Sending…' : 'Send reset link'}
            </button>
          </form>
        )}

        <p className="mt-6 text-center text-sm text-ink-600/70">
          Remembered it?{' '}
          <Link to="/" className="font-semibold text-teal-600 hover:text-teal-500">
            Back to sign in
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
}
