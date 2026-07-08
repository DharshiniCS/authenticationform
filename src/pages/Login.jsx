import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Loader2, Lock } from 'lucide-react';
import AuthLayout from '../components/AuthLayout.jsx';
import FormField from '../components/FormField.jsx';
import PasswordToggle from '../components/PasswordToggle.jsx';
import { useFormValidation } from '../hooks/useFormValidation.js';
import { validateEmail, validateRequired } from '../utils/validators.js';
import { useToast } from '../context/ToastContext.jsx';

const validators = {
  email: validateEmail,
  password: (v) => validateRequired(v, 'Password'),
};

export default function Login() {
  const navigate = useNavigate();
  const toast = useToast();
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const { values, errors, touched, isValid, handleChange, handleBlur, touchAll } = useFormValidation(
    { email: '', password: '' },
    validators
  );

  async function handleSubmit(e) {
    e.preventDefault();
    touchAll();
    if (!isValid) {
      toast.error('Please fix the highlighted fields.');
      return;
    }
    setSubmitting(true);
    try {
      // Simulated API call -- replace with a real request to your auth endpoint.
      await new Promise((resolve, reject) =>
        setTimeout(() => {
          if (values.password.length < 8) reject(new Error('Invalid email or password.'));
          else resolve();
        }, 1200)
      );
      toast.success(`Welcome back${remember ? ' — we’ll keep you signed in' : ''}!`);
      setTimeout(() => navigate('/'), 300);
    } catch (err) {
      toast.error(err.message || 'Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthLayout
      eyebrow="Welcome back"
      title="Pick up right where your network left off."
      tagline="Sign in to sync your projects, teams, and everything connected to your account."
    >
      <div className="rounded-2xl bg-white p-7 shadow-sm ring-1 ring-mist-300/60 sm:p-9">
        <div className="mb-7 flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-teal-500/10">
            <Lock className="h-4 w-4 text-teal-500" />
          </span>
          <div>
            <h2 className="font-display text-xl font-semibold text-ink-900">Sign in</h2>
            <p className="text-sm text-ink-600/60">Enter your details to continue.</p>
          </div>
        </div>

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

          <div>
            <FormField
              id="password"
              label="Password"
              type={showPassword ? 'text' : 'password'}
              placeholder="••••••••"
              autoComplete="current-password"
              value={values.password}
              onChange={handleChange('password')}
              onBlur={handleBlur('password')}
              error={errors.password}
              touched={touched.password}
              rightSlot={<PasswordToggle visible={showPassword} onToggle={() => setShowPassword((s) => !s)} />}
            />
            <div className="mt-1 flex justify-end">
              <Link to="/forgot-password" className="text-xs font-medium text-teal-600 hover:text-teal-500">
                Forgot password?
              </Link>
            </div>
          </div>

          <label className="flex select-none items-center gap-2 text-sm text-ink-800">
            <input
              type="checkbox"
              checked={remember}
              onChange={(e) => setRemember(e.target.checked)}
              className="h-4 w-4 rounded border-mist-300 text-teal-500 focus:ring-teal-400/40"
            />
            Remember me
          </label>

          <button
            type="submit"
            disabled={!isValid || submitting}
            className="group relative flex items-center justify-center gap-2 overflow-hidden rounded-lg bg-ink-950 px-4 py-2.5 text-sm font-semibold text-white transition
              hover:bg-ink-900 disabled:cursor-not-allowed disabled:bg-mist-300 disabled:text-ink-600/50"
          >
            {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
            {submitting ? 'Signing in…' : 'Sign in'}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-ink-600/70">
          Don't have an account?{' '}
          <Link to="/signup" className="font-semibold text-teal-600 hover:text-teal-500">
            Create one
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
}
