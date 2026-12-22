import React from 'react';

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  disabled = false,
  loading = false,
  type = 'button',
  className = '',
  onClick,
  ...props
}) {
  const base =
    'inline-flex items-center justify-center gap-2 font-medium rounded-xl transition-colors duration-150 active:scale-[0.99] focus:outline-none focus:ring-2 focus:ring-vc-orange/40 disabled:opacity-50 disabled:cursor-not-allowed';

  const variants = {
    primary: 'bg-vc-orange hover:bg-vc-orange-hover text-white',
    secondary: 'bg-vc-subtle hover:bg-[#e5e5e5] text-vc-primary',
    outline: 'border border-black/15 bg-white hover:bg-vc-canvas text-vc-primary',
    ghost: 'bg-transparent hover:bg-vc-subtle text-vc-primary',
    danger: 'bg-[#f5dcdc] hover:bg-[#f2cfcf] text-vc-error',
  };

  const sizes = {
    sm: 'px-3.5 py-2 text-xs',
    md: 'px-4 py-3 text-sm',
    lg: 'px-5 py-3.5 text-base',
  };

  return (
    <button
      type={type}
      disabled={disabled || loading}
      onClick={onClick}
      className={`${base} ${variants[variant] || variants.primary} ${sizes[size] || sizes.md} ${
        fullWidth ? 'w-full' : ''
      } ${className}`}
      {...props}
    >
      {loading && (
        <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
      )}
      {children}
    </button>
  );
}
