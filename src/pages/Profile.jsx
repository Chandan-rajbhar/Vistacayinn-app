import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  User,
  CalendarCheck,
  Heart,
  Bell,
  Headphones,
  FileText,
  Shield,
  LogOut,
  Edit3,
  ChevronRight,
} from 'lucide-react';
import MainLayout from '../layouts/MainLayout';
import Button from '../components/common/Button';
import { SkeletonProfile } from '../components/common/Skeleton';
import { useAuth } from '../hooks/useAuth';

export default function Profile() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, isAuthenticated, loading, logout } = useAuth();

  const [infoModal, setInfoModal] = useState(location.state?.section || null);

  if (loading && !user) {
    return (
      <MainLayout headerTitle="Profile" headerLoading>
        <SkeletonProfile />
      </MainLayout>
    );
  }

  const menuLinks = [
    { to: '/bookings', label: 'My Bookings', icon: CalendarCheck },
    { to: '/favorites', label: 'My Favorites', icon: Heart },
    { to: '/notifications', label: 'Notifications', icon: Bell },
    { to: '/contact', label: 'Contact Support', icon: Headphones },
  ];

  return (
    <MainLayout headerTitle="Profile">
      <div className="p-4 space-y-4">
        {isAuthenticated ? (
          <div className="bg-white rounded-2xl border border-black/5 p-4 shadow-card">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-12 h-12 rounded-full bg-vc-orange/15 text-vc-orange flex items-center justify-center font-semibold text-lg shrink-0 overflow-hidden border border-black/5">
                  {user.avatar ? (
                    <img
                      src={user.avatar}
                      alt={user.fullName || 'Profile'}
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    user.fullName?.charAt(0).toUpperCase() || 'G'
                  )}
                </div>
                <div className="min-w-0">
                  <h2 className="text-base font-medium text-vc-primary truncate">
                    {user.fullName}
                  </h2>
                  <p className="text-xs text-vc-secondary truncate">{user.email}</p>
                  <p className="text-xs text-vc-tertiary">{user.phone}</p>
                </div>
              </div>
              <Button
                size="sm"
                variant="secondary"
                onClick={() => navigate('/edit-profile')}
              >
                <Edit3 className="w-3.5 h-3.5" /> Edit
              </Button>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-black/5 p-5 text-center space-y-3 shadow-card">
            <div className="w-12 h-12 rounded-full bg-vc-canvas flex items-center justify-center mx-auto text-vc-secondary">
              <User className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-base font-medium text-vc-primary">Sign in to Vista Cay Inn</h2>
              <p className="text-xs text-vc-secondary mt-1">
                Access your bookings, saved condos, and guest preferences.
              </p>
            </div>
            <div className="flex gap-2 pt-1">
              <Button fullWidth onClick={() => navigate('/login')}>
                Log In
              </Button>
              <Button variant="outline" fullWidth onClick={() => navigate('/signup')}>
                Sign Up
              </Button>
            </div>
          </div>
        )}

        <div className="bg-white rounded-2xl border border-black/5 divide-y divide-black/5 shadow-card overflow-hidden">
          {menuLinks.map(({ to, label, icon: Icon }) => (
            <Link
              key={to}
              to={to}
              className="flex items-center justify-between px-4 py-3.5 hover:bg-vc-canvas transition-colors"
            >
              <span className="flex items-center gap-3 text-sm font-medium text-vc-primary">
                <Icon className="w-4 h-4 text-vc-orange" />
                {label}
              </span>
              <ChevronRight className="w-4 h-4 text-vc-muted" />
            </Link>
          ))}
        </div>

        <div className="bg-white rounded-2xl border border-black/5 divide-y divide-black/5 shadow-card overflow-hidden">
          <button
            type="button"
            onClick={() => setInfoModal(infoModal === 'privacy' ? null : 'privacy')}
            className="w-full flex items-center justify-between px-4 py-3.5 hover:bg-vc-canvas text-left"
          >
            <span className="flex items-center gap-3 text-sm font-medium text-vc-primary">
              <Shield className="w-4 h-4 text-vc-secondary" />
              Privacy Policy
            </span>
            <ChevronRight className="w-4 h-4 text-vc-muted" />
          </button>
          <button
            type="button"
            onClick={() => setInfoModal(infoModal === 'terms' ? null : 'terms')}
            className="w-full flex items-center justify-between px-4 py-3.5 hover:bg-vc-canvas text-left"
          >
            <span className="flex items-center gap-3 text-sm font-medium text-vc-primary">
              <FileText className="w-4 h-4 text-vc-secondary" />
              Terms &amp; Conditions
            </span>
            <ChevronRight className="w-4 h-4 text-vc-muted" />
          </button>
        </div>

        {infoModal && (
          <div className="bg-white rounded-2xl border border-black/5 p-4 text-xs text-vc-secondary space-y-1.5 shadow-card">
            <h3 className="font-semibold text-vc-primary">
              {infoModal === 'privacy' ? 'Privacy Policy' : 'Terms & Conditions'}
            </h3>
            <p className="leading-relaxed">
              {infoModal === 'privacy'
                ? 'Vista Cay Inn respects your privacy. Guest contact and reservation details are used solely to manage your stay and provide direct guest support.'
                : 'Check-in is after 4:00 PM and check-out is before 10:00 AM. Quiet hours, maximum occupancy limits, and non-smoking indoor policies apply to all Vista Cay Resort units.'}
            </p>
          </div>
        )}

        {isAuthenticated && (
          <Button
            variant="danger"
            fullWidth
            onClick={() => {
              logout();
              navigate('/home');
            }}
          >
            <LogOut className="w-4 h-4" />
            Log Out
          </Button>
        )}
      </div>
    </MainLayout>
  );
}
