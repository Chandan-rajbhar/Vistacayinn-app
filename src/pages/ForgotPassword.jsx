import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, ChevronLeft, CheckCircle2 } from 'lucide-react';
import AuthLayout from '../layouts/AuthLayout';
import Input from '../components/common/Input';
import Button from '../components/common/Button';
import { validateEmail } from '../utils/validators';

export default function ForgotPassword() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const err = validateEmail(email);
    setError(err);
    if (err) return;
    setSent(true);
  };

  return (
    <AuthLayout>
      <div className="p-5 flex-1 flex flex-col">
        <button
          type="button"
          onClick={() => navigate('/login')}
          className="inline-flex items-center gap-1 text-xs font-medium text-vc-secondary hover:text-vc-primary mb-6"
        >
          <ChevronLeft className="w-4 h-4" /> Back to Login
        </button>

        <h1 className="text-2xl font-medium text-vc-primary">Reset password</h1>
        <p className="text-xs text-vc-secondary mt-1">
          Enter the email associated with your account and we&apos;ll send reset instructions.
        </p>

        {sent ? (
          <div className="mt-6 bg-vc-canvas border border-black/5 rounded-2xl p-5 text-center space-y-3">
            <CheckCircle2 className="w-10 h-10 text-vc-success mx-auto" />
            <h2 className="text-sm font-semibold text-vc-primary">Check your email</h2>
            <p className="text-xs text-vc-secondary">
              If an account exists for <span className="font-medium text-vc-primary">{email}</span>,
              password reset instructions have been sent.
            </p>
            <Link to="/login" className="block pt-2">
              <Button fullWidth size="md">
                Return to Login
              </Button>
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <Input
              label="Email Address"
              type="email"
              icon={Mail}
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              error={error}
            />
            <Button type="submit" fullWidth size="lg">
              Send Reset Link
            </Button>
          </form>
        )}
      </div>
    </AuthLayout>
  );
}
