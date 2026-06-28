import React from 'react';
import { Loader2 } from 'lucide-react';

export default function LoadingSpinner({ size = 'md', text = 'Memuat...' }) {
  const sizes = {
    sm: 'h-5 w-5',
    md: 'h-8 w-8',
    lg: 'h-12 w-12',
  };

  return (
    <div className="flex flex-col items-center justify-center gap-3 py-16">
      <Loader2 className={`${sizes[size]} animate-spin-slow text-brand-600`} />
      {text && <p className="text-sm text-slate-500">{text}</p>}
    </div>
  );
}
