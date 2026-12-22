import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Lock, ChevronRight } from 'lucide-react';
import AuthLayout from '../layouts/AuthLayout';
import Input from '../components/common/Input';
import Button from '../components/common/Button';
import {
  AuthTopBanner,
  AuthBottomWave,
} from '../components/common/AuthHeaderBanner';
import { BRAND } from '../data/properties';
import { useAuth } from '../hooks/useAuth';
import {
  validateEmail,
  validatePassword,
  validateRequired,
} from '../utils/validators';

export default function Signup() {
  const navigate = useNavigate();
  const { signup, loading } = useAuth();

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [agreedTerms, setAgreedTerms] = useState(true);
  const [errors, setErrors] = useState({});
  const [statusMessage, setStatusMessage] = useState('');

  const update = (field, value) => setForm((prev) => ({ ...prev, [field]: value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    const nextErrors = {
      fullName: validateRequired(form.fullName, 'Full name'),
      email: validateEmail(form.email),
      password: validatePassword(form.password),
      confirmPassword:
        form.confirmPassword !== form.password ? 'Passwords do not match.' : '',
      terms: !agreedTerms ? 'Please agree to the Terms & Conditions.' : '',
    };
    setErrors(nextErrors);
    if (Object.values(nextErrors).some(Boolean)) return;

    try {
      await signup(form);
      navigate('/home', { replace: true });
    } catch (err) {
      setStatusMessage(err.message || 'Could not create account.');
    }
  };

  return (
    <AuthLayout>
      <div className="flex-1 flex flex-col justify-between bg-white">
        <div>
          <AuthTopBanner
            imageUrl="/images/auth-signup-bg.jpg"
            alt="Vista Cay Resort Living Room"
            backTo="/login"
            heightClass="h-56"
          />

          <div className="px-6 -mt-1">
            <div className="flex flex-col items-center text-center">
              <img src={BRAND.logoUrl} alt={BRAND.name} className="h-7 w-auto mb-1.5" />
              <h1 className="text-xl font-semibold text-vc-primary">Create Your Account</h1>
              <p className="text-[11px] text-vc-secondary mt-0.5">
                Join Vista Cay Inn and make every stay special.
              </p>
            </div>

            {statusMessage && (
              <div className="mt-2.5 p-2.5 rounded-xl bg-[#f5dcdc] text-vc-error text-xs text-center">
                {statusMessage}
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-4 space-y-3">
              <Input
                icon={User}
                placeholder="Full Name"
                value={form.fullName}
                onChange={(e) => update('fullName', e.target.value)}
                error={errors.fullName}
              />
              <Input
                type="email"
                icon={Mail}
                placeholder="Email Address"
                value={form.email}
                onChange={(e) => update('email', e.target.value)}
                error={errors.email}
              />
              <Input
                type="password"
                icon={Lock}
                placeholder="Create Password"
                value={form.password}
                onChange={(e) => update('password', e.target.value)}
                error={errors.password}
              />
              <Input
                type="password"
                icon={Lock}
                placeholder="Confirm Password"
                value={form.confirmPassword}
                onChange={(e) => update('confirmPassword', e.target.value)}
                error={errors.confirmPassword}
              />

              <div>
                <label className="flex items-center gap-2 text-[11px] text-vc-secondary cursor-pointer pt-0.5">
                  <input
                    type="checkbox"
                    checked={agreedTerms}
                    onChange={(e) => setAgreedTerms(e.target.checked)}
                    className="rounded border-black/20 accent-vc-orange focus:ring-vc-orange shrink-0"
                  />
                  <span>
                    I agree to the{' '}
                    <Link
                      to="/profile"
                      state={{ section: 'terms' }}
                      className="text-vc-orange hover:underline font-medium"
                    >
                      Terms &amp; Conditions
                    </Link>{' '}
                    and{' '}
                    <Link
                      to="/profile"
                      state={{ section: 'privacy' }}
                      className="text-vc-orange hover:underline font-medium"
                    >
                      Privacy Policy
                    </Link>
                    .
                  </span>
                </label>
                {errors.terms && (
                  <p className="mt-1 text-xs text-vc-error">{errors.terms}</p>
                )}
              </div>

              <Button
                type="submit"
                fullWidth
                size="lg"
                loading={loading}
                className="rounded-full py-4 text-base font-semibold mt-2 shadow-[0_8px_22px_rgba(233,114,0,0.32)]"
              >
                Create Account
                <ChevronRight className="w-4 h-4" />
              </Button>
            </form>

            <p className="text-center text-xs text-vc-secondary mt-4">
              Already have an account?{' '}
              <Link to="/login" className="font-semibold text-vc-orange hover:underline">
                Log In
              </Link>
            </p>
          </div>
        </div>

        <AuthBottomWave variant="signup" />
      </div>
    </AuthLayout>
  );
}
