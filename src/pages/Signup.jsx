import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Loader2, UserPlus } from 'lucide-react';
import AuthLayout from '../components/AuthLayout.jsx';
import FormField from '../components/FormField.jsx';
import PasswordToggle from '../components/PasswordToggle.jsx';
import PasswordStrengthMeter from '../components/PasswordStrengthMeter.jsx';
import { useFormValidation } from '../hooks/useFormValidation.js';
import { validateEmail, validateFullName, validatePassword, validateConfirmPassword } from '../utils/validators.js';
import { useToast } from '../context/ToastContext.jsx';

const validators = {
  fullName: validateFullName,
  email: validateEmail,
  password: validatePassword,
  confirmPassword: (v, all) => validateConfirmPassword(all.password, v),
};

export default function Signup() {
  const navigate = useNavigate();
  const toast = useToast();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const { values, errors, touched, isValid, handleChange, handleBlur, touchAll } = useFormValidation(
    { fullName: '', email: '', password: '', confirmPassword: '' },
    validators
  );

  const canSubmit = isValid && agreedToTerms;

  async function handleSubmit(e) {
    e.preventDefault();
    touchAll();
    if (!isValid) {
      toast.error('Please fix the highlighted fields.');
      return;
    }
    if (!agreedToTerms) {
      toast.warning('Please accept the Terms of Service to continue.');
      return;
    }
    setSubmitting(true);
    try {
      // Simulated API call -- replace with a real request to your signup endpoint.
      await new Promise((resolve) => setTimeout(resolve, 1400));
      toast.success('Account created! Redirecting you to sign in…');
      setTimeout(() => navigate('/'), 900);
    } catch (err) {
      toast.error('Could not create your account. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthLayout
      eyebrow="Get started"
      title="Join the network in under a minute."
      tagline="Create an account to start connecting your projects, teams, and integrations."
    >
      <div className="rounded-2xl bg-white p-7 shadow-sm ring-1 ring-mist-300/60 sm:p-9">
        <div className="mb-7 flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-violet-500/10">
            <UserPlus className="h-4 w-4 text-violet-500" />
          </span>
          <div>
            <h2 className="font-display text-xl font-semibold text-ink-900">Create your account</h2>
            <p className="text-sm text-ink-600/60">It only takes a minute.</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
          <FormField
            id="fullName"
            label="Full name"
            placeholder="Jane Doe"
            autoComplete="name"
            value={values.fullName}
            onChange={handleChange('fullName')}
            onBlur={handleBlur('fullName')}
            error={errors.fullName}
            touched={touched.fullName}
          />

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
              placeholder="Create a password"
              autoComplete="new-password"
              value={values.password}
              onChange={handleChange('password')}
              onBlur={handleBlur('password')}
              error={errors.password}
              touched={touched.password}
              rightSlot={<PasswordToggle visible={showPassword} onToggle={() => setShowPassword((s) => !s)} />}
            />
            <PasswordStrengthMeter password={values.password} />
          </div>

          <FormField
            id="confirmPassword"
            label="Confirm password"
            type={showConfirm ? 'text' : 'password'}
            placeholder="Re-enter your password"
            autoComplete="new-password"
            value={values.confirmPassword}
            onChange={handleChange('confirmPassword')}
            onBlur={handleBlur('confirmPassword')}
            error={errors.confirmPassword}
            touched={touched.confirmPassword}
            rightSlot={<PasswordToggle visible={showConfirm} onToggle={() => setShowConfirm((s) => !s)} />}
          />

          <label className="flex select-none items-start gap-2 text-sm text-ink-800">
            <input
              type="checkbox"
              checked={agreedToTerms}
              onChange={(e) => setAgreedToTerms(e.target.checked)}
              className="mt-0.5 h-4 w-4 rounded border-mist-300 text-teal-500 focus:ring-teal-400/40"
            />
            <span>
              I agree to the{' '}
              <span className="font-semibold text-ink-900 hover:text-teal-600">Terms of Service</span> and{' '}
              <span className="font-semibold text-ink-900 hover:text-teal-600">Privacy Policy</span>.
            </span>
          </label>

          <button
            type="submit"
            disabled={!canSubmit || submitting}
            className="flex items-center justify-center gap-2 rounded-lg bg-ink-950 px-4 py-2.5 text-sm font-semibold text-white transition
              hover:bg-ink-900 disabled:cursor-not-allowed disabled:bg-mist-300 disabled:text-ink-600/50"
          >
            {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
            {submitting ? 'Creating account…' : 'Create account'}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-ink-600/70">
          Already have an account?{' '}
          <Link to="/" className="font-semibold text-teal-600 hover:text-teal-500">
            Sign in
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
}
