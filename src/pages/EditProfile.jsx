import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Camera, User, Mail, Phone, Trash2 } from 'lucide-react';
import MainLayout from '../layouts/MainLayout';
import Input from '../components/common/Input';
import Button from '../components/common/Button';
import { useAuth } from '../hooks/useAuth';
import { validateEmail, validatePhone, validateRequired } from '../utils/validators';

function resizeImageToDataUrl(file, maxSize = 320) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read image.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image file.'));
      img.onload = () => {
        const scale = Math.min(1, maxSize / Math.max(img.width, img.height));
        const width = Math.round(img.width * scale);
        const height = Math.round(img.height * scale);
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.85));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

export default function EditProfile() {
  const navigate = useNavigate();
  const { user, isAuthenticated, updateProfile, loading } = useAuth();
  const fileInputRef = useRef(null);

  const [form, setForm] = useState({
    fullName: user?.fullName || '',
    email: user?.email || '',
    phone: user?.phone || '',
    avatar: user?.avatar || '',
  });
  const [errors, setErrors] = useState({});
  const [uploadError, setUploadError] = useState('');

  if (!isAuthenticated) {
    navigate('/login', { replace: true });
    return null;
  }

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadError('');
    try {
      const dataUrl = await resizeImageToDataUrl(file);
      setForm((prev) => ({ ...prev, avatar: dataUrl }));
    } catch (err) {
      setUploadError(err.message || 'Could not process image.');
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    const nextErrors = {
      fullName: validateRequired(form.fullName, 'Full name'),
      email: validateEmail(form.email),
      phone: validatePhone(form.phone),
    };
    setErrors(nextErrors);
    if (Object.values(nextErrors).some(Boolean)) return;

    await updateProfile({
      fullName: form.fullName.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      avatar: form.avatar || null,
    });
    navigate('/profile', { replace: true });
  };

  return (
    <MainLayout headerTitle="Edit Profile" showBack hideBottomNav>
      <div className="p-4 space-y-4">
        <form
          onSubmit={handleSave}
          className="bg-white rounded-2xl border border-black/5 p-5 space-y-4 shadow-card"
        >
          {/* Avatar Upload */}
          <div className="flex flex-col items-center text-center">
            <div className="relative">
              <div className="w-24 h-24 rounded-full bg-vc-orange/15 text-vc-orange flex items-center justify-center overflow-hidden border-2 border-vc-orange/25 shadow-sm">
                {form.avatar ? (
                  <img
                    src={form.avatar}
                    alt={form.fullName || 'Profile'}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <span className="text-3xl font-semibold">
                    {form.fullName?.charAt(0).toUpperCase() || 'G'}
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                aria-label="Upload profile picture"
                className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-vc-orange hover:bg-vc-orange-hover text-white flex items-center justify-center shadow-md active:scale-95 transition border-2 border-white"
              >
                <Camera className="w-4 h-4" />
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />
            </div>

            <div className="flex items-center gap-3 mt-2.5">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="text-xs font-semibold text-vc-orange hover:underline"
              >
                {form.avatar ? 'Change Photo' : 'Upload Photo'}
              </button>
              {form.avatar && (
                <button
                  type="button"
                  onClick={() => setForm((prev) => ({ ...prev, avatar: '' }))}
                  className="inline-flex items-center gap-1 text-xs font-medium text-vc-error hover:underline"
                >
                  <Trash2 className="w-3 h-3" /> Remove
                </button>
              )}
            </div>
            {uploadError && <p className="text-xs text-vc-error mt-1">{uploadError}</p>}
          </div>

          <Input
            label="Full Name"
            icon={User}
            value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            error={errors.fullName}
          />

          <Input
            label="Email Address"
            type="email"
            icon={Mail}
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            error={errors.email}
          />

          <Input
            label="Phone Number"
            type="tel"
            icon={Phone}
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            error={errors.phone}
          />

          <div className="grid grid-cols-2 gap-2.5 pt-2">
            <Button
              type="button"
              variant="secondary"
              fullWidth
              onClick={() => navigate('/profile')}
            >
              Cancel
            </Button>
            <Button type="submit" fullWidth loading={loading}>
              Save Changes
            </Button>
          </div>
        </form>
      </div>
    </MainLayout>
  );
}
