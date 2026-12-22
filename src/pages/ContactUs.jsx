import React, { useState } from 'react';
import { Phone, Mail, MapPin, CheckCircle2 } from 'lucide-react';
import MainLayout from '../layouts/MainLayout';
import Input from '../components/common/Input';
import Button from '../components/common/Button';
import { BRAND } from '../data/properties';
import { validateEmail, validatePhone, validateRequired } from '../utils/validators';

export default function ContactUs() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {
      name: validateRequired(form.name, 'Name'),
      email: validateEmail(form.email),
      phone: validatePhone(form.phone),
      message: validateRequired(form.message, 'Message'),
    };
    setErrors(nextErrors);
    if (Object.values(nextErrors).some(Boolean)) return;
    setSubmitted(true);
    setForm({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <MainLayout headerTitle="Contact Us" showBack>
      <div className="p-4 space-y-4">
        <div className="bg-white rounded-2xl border border-black/5 p-4 space-y-3 shadow-card">
          <h2 className="text-base font-medium text-vc-primary">Direct Guest Support</h2>
          <p className="text-xs text-vc-secondary leading-relaxed">
            Reach the local Vista Cay Inn management team directly for reservation questions,
            special requests, or on-site assistance.
          </p>

          <div className="space-y-2.5 pt-1">
            <a
              href={BRAND.phoneHref}
              className="flex items-center gap-3 p-3 rounded-xl bg-vc-canvas hover:bg-vc-subtle transition-colors"
            >
              <Phone className="w-4 h-4 text-vc-orange shrink-0" />
              <div>
                <p className="text-[11px] text-vc-tertiary">Phone</p>
                <p className="text-sm font-medium text-vc-primary">{BRAND.phone}</p>
              </div>
            </a>

            <a
              href={BRAND.emailHref}
              className="flex items-center gap-3 p-3 rounded-xl bg-vc-canvas hover:bg-vc-subtle transition-colors"
            >
              <Mail className="w-4 h-4 text-vc-orange shrink-0" />
              <div>
                <p className="text-[11px] text-vc-tertiary">Email</p>
                <p className="text-sm font-medium text-vc-primary">{BRAND.email}</p>
              </div>
            </a>

            <div className="flex items-center gap-3 p-3 rounded-xl bg-vc-canvas">
              <MapPin className="w-4 h-4 text-vc-orange shrink-0" />
              <div>
                <p className="text-[11px] text-vc-tertiary">Office Address</p>
                <p className="text-xs font-medium text-vc-primary">{BRAND.address}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-black/5 p-4 space-y-3.5 shadow-card">
          <h3 className="text-sm font-semibold text-vc-primary">Send us a message</h3>

          {submitted ? (
            <div className="p-4 rounded-xl bg-vc-success/10 text-vc-success text-xs flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold">Message received!</p>
                <p className="mt-0.5">
                  Our Vista Cay Inn team will reply to your inquiry shortly.
                </p>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3">
              <Input
                label="Name"
                placeholder="Your full name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                error={errors.name}
              />
              <Input
                label="Email"
                type="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                error={errors.email}
              />
              <Input
                label="Phone"
                type="tel"
                placeholder="+1 (407) 555-0123"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                error={errors.phone}
              />
              <div>
                <label className="block text-xs font-medium text-vc-secondary mb-1.5">
                  Message
                </label>
                <textarea
                  rows={4}
                  placeholder="How can we help with your Orlando stay?"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className={`w-full rounded-xl bg-vc-canvas border ${
                    errors.message ? 'border-vc-error' : 'border-black/10'
                  } p-3 text-sm text-vc-primary placeholder:text-vc-muted focus:outline-none focus:bg-white`}
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-vc-error">{errors.message}</p>
                )}
              </div>
              <Button type="submit" fullWidth size="md">
                Send Message
              </Button>
            </form>
          )}
        </div>
      </div>
    </MainLayout>
  );
}
