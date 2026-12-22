import React from 'react';
import Button from './Button';

export default function EmptyState({
  icon: Icon,
  title,
  description,
  actionLabel,
  onAction,
}) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-12 px-6 bg-white rounded-2xl border border-black/5">
      {Icon && (
        <div className="w-12 h-12 rounded-2xl bg-vc-canvas flex items-center justify-center text-vc-secondary mb-3">
          <Icon className="w-6 h-6" />
        </div>
      )}
      <h3 className="text-base font-medium text-vc-primary">{title}</h3>
      {description && (
        <p className="text-xs text-vc-secondary mt-1.5 max-w-[260px] leading-relaxed">
          {description}
        </p>
      )}
      {actionLabel && onAction && (
        <Button onClick={onAction} size="sm" className="mt-4">
          {actionLabel}
        </Button>
      )}
    </div>
  );
}
