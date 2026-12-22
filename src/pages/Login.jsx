import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Mail, Lock, ChevronRight, Zap } from 'lucide-react';
import AuthLayout from '../layouts/AuthLayout';
import Input from '../components/common/Input';
import Button from '../components/common/Button';
import {
  AuthLoginBanner,
  AuthBottomWave,
} from '../components/common/AuthHeaderBanner';
import { useAuth } from '../hooks/useAuth';
import { validateEmail, validateRequired } from '../utils/validators';

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, loading } = useAuth();
  const redirectTo = location.state?.from || '/home';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [errors, setErrors] = useState({});
  const [statusMessage, setStatusMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const nextErrors = {
      email: validateEmail(email),
      password: validateRequired(password, 'Password'),
    };
    setErrors(nextErrors);
    if (nextErrors.email || nextErrors.password) return;

    try {
      await login({ email, password, rememberMe });
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setStatusMessage(err.message || 'Unable to sign in. Please try again.');
    }
  };

  const handleQuickLogin = async () => {
    const demoEmail = 'guest@vistacayinn.com';
    const demoPass = 'VistaCay2027!';
    setEmail(demoEmail);
    setPassword(demoPass);
    setErrors({});
    try {
      await login({ email: demoEmail, password: demoPass, rememberMe: true });
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setStatusMessage(err.message || 'Unable to sign in.');
    }
  };

  return (
    <AuthLayout>
      <div className="flex-1 flex flex-col justify-between bg-white">
        <div>
          <AuthLoginBanner />

          <div className="px-6 -mt-3 relative z-10">
            <div className="text-center">
              <h1 className="text-2xl font-semibold text-vc-primary">Welcome Back</h1>
              <p className="text-xs text-vc-secondary mt-1">
                Your Orlando getaway is just a login away.
              </p>
            </div>

            {statusMessage && (
              <div className="mt-3 p-2.5 rounded-xl bg-vc-orange/10 border border-vc-orange/25 text-vc-primary text-[11px] text-center">
                {statusMessage}
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
              <Input
                type="email"
                icon={Mail}
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                error={errors.email}
              />

              <Input
                type="password"
                icon={Lock}
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                error={errors.password}
              />

              <div className="flex items-center justify-between text-xs pt-0.5">
                <label className="flex items-center gap-1.5 text-vc-secondary cursor-pointer">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="rounded border-black/20 accent-vc-orange focus:ring-vc-orange"
                  />
                  Remember me
                </label>
                <Link
                  to="/forgot-password"
                  className="font-medium text-vc-orange hover:underline"
                >
                  Forgot Password?
                </Link>
              </div>

              <Button
                type="submit"
                fullWidth
                size="lg"
                loading={loading}
                className="rounded-full py-4 text-base font-semibold mt-2 shadow-[0_8px_22px_rgba(233,114,0,0.32)]"
              >
                Log In
                <ChevronRight className="w-4 h-4" />
              </Button>
            </form>

            <div className="flex items-center gap-3 mt-5">
              <span className="flex-1 h-[1px] bg-black/10" />
              <p className="text-xs text-vc-secondary">
                Don&apos;t have an account?{' '}
                <Link to="/signup" className="font-semibold text-vc-orange hover:underline">
                  Sign Up
                </Link>
              </p>
              <span className="flex-1 h-[1px] bg-black/10" />
            </div>

            <button
              type="button"
              onClick={handleQuickLogin}
              disabled={loading}
              className="mt-3.5 w-full flex items-center justify-between gap-2 rounded-2xl bg-vc-canvas hover:bg-vc-subtle border border-black/10 px-3.5 py-2.5 text-left transition active:scale-[0.99] disabled:opacity-50"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="w-7 h-7 rounded-xl bg-vc-orange/15 text-vc-orange flex items-center justify-center shrink-0">
                  <Zap className="w-3.5 h-3.5" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-vc-primary">Quick Demo Login</p>
                  <p className="text-[10px] text-vc-secondary truncate">
                    guest@vistacayinn.com • VistaCay2027!
                  </p>
                </div>
              </div>
              <span className="text-[11px] font-semibold text-vc-orange shrink-0">
                Use &rarr;
              </span>
            </button>
          </div>
        </div>

        <AuthBottomWave variant="login" />
      </div>
    </AuthLayout>
  );
}
