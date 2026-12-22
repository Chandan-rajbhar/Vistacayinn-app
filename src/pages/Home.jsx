import React, { useState } from 'react';
import { Phone, Mail, MapPin, CheckCircle2 } from 'lucide-react';
import MainLayout from '../layouts/MainLayout';
import HeroSection from '../components/home/HeroSection';
import PropertySearch from '../components/home/PropertySearch';
import FeaturedProperties from '../components/home/FeaturedProperties';
import { SkeletonHero, SkeletonSearchForm } from '../components/common/Skeleton';
import { useProperties } from '../hooks/useProperties';
import { BRAND } from '../data/properties';
import { validateEmail } from '../utils/validators';
import Button from '../components/common/Button';

export default function Home() {
  const { properties, loading, error, refetch } = useProperties({ sortBy: 'popularity' });
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterError, setNewsletterError] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    const err = validateEmail(newsletterEmail);
    setNewsletterError(err);
    if (err) return;
    setSubscribed(true);
    setNewsletterEmail('');
  };

  return (
    <MainLayout headerLoading={loading && properties.length === 0}>
      {loading && properties.length === 0 ? (
        <>
          <SkeletonHero />
          <SkeletonSearchForm />
        </>
      ) : (
        <>
          <HeroSection />
          <PropertySearch />
        </>
      )}
      <FeaturedProperties
        properties={properties}
        loading={loading}
        error={error}
        onRetry={refetch}
      />

      {/* Mobile-style Concierge & Newsletter Card */}
      <section className="px-4 pb-5">
        <div className="bg-white rounded-2xl border border-black/5 shadow-card p-4 space-y-3.5">
          <div className="flex items-center justify-between gap-2">
            <img src={BRAND.logoUrl} alt={BRAND.name} className="h-6 w-auto" />
            <span className="inline-flex items-center gap-1 text-[10px] font-medium text-vc-secondary bg-vc-canvas px-2.5 py-1 rounded-full border border-black/5">
              <MapPin className="w-3 h-3 text-vc-orange shrink-0" />
              Orlando, FL
            </span>
          </div>

          <div className="grid grid-cols-[auto_1fr] gap-2">
            <a
              href={BRAND.phoneHref}
              className="flex items-center gap-2 bg-vc-canvas hover:bg-vc-subtle active:scale-[0.99] transition rounded-xl px-2.5 py-2.5 border border-black/5 min-w-0"
            >
              <span className="w-7 h-7 rounded-lg bg-vc-orange/10 text-vc-orange flex items-center justify-center shrink-0">
                <Phone className="w-3.5 h-3.5" />
              </span>
              <div className="min-w-0">
                <p className="text-[10px] text-vc-tertiary leading-none">Call Us</p>
                <p className="text-[11px] font-medium text-vc-primary whitespace-nowrap mt-0.5">
                  (407) 312-8194
                </p>
              </div>
            </a>

            <a
              href={BRAND.emailHref}
              className="flex items-center gap-2 bg-vc-canvas hover:bg-vc-subtle active:scale-[0.99] transition rounded-xl px-2.5 py-2.5 border border-black/5 min-w-0"
            >
              <span className="w-7 h-7 rounded-lg bg-vc-orange/10 text-vc-orange flex items-center justify-center shrink-0">
                <Mail className="w-3.5 h-3.5" />
              </span>
              <div className="min-w-0">
                <p className="text-[10px] text-vc-tertiary leading-none">Email</p>
                <p className="text-[11px] font-medium text-vc-primary break-all mt-0.5">
                  info@vistacayinn.com
                </p>
              </div>
            </a>
          </div>

          <div className="pt-2 border-t border-black/5">
            <p className="text-xs font-medium text-vc-primary mb-2">
              Get direct deals &amp; seasonal updates
            </p>
            {subscribed ? (
              <div className="flex items-center gap-2 text-xs text-vc-success bg-vc-success/10 rounded-xl px-3 py-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>Subscribed to Vista Cay Inn updates!</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  className="flex-1 min-w-0 rounded-xl bg-vc-canvas border border-black/10 px-3 py-2 text-xs text-vc-primary placeholder:text-vc-muted focus:outline-none focus:bg-white focus:border-vc-primary"
                />
                <Button type="submit" size="sm" className="px-4 shrink-0">
                  Join
                </Button>
              </form>
            )}
            {newsletterError && (
              <p className="text-[11px] text-vc-error mt-1">{newsletterError}</p>
            )}
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
