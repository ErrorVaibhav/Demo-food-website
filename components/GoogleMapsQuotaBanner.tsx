'use client';

import { useEffect, useState } from 'react';
import { X } from 'lucide-react';

declare global {
  interface Window {
    gm_authFailure?: () => void;
    __gmpQuotaListenerInstalled?: boolean;
  }
}

export function GoogleMapsQuotaBanner() {
  const [quotaReached, setQuotaReached] = useState(false);

  useEffect(() => {
    const handleQuotaEvent = () => setQuotaReached(true);
    window.addEventListener('gmp-quota-exceeded', handleQuotaEvent);

    if (!window.__gmpQuotaListenerInstalled) {
      window.__gmpQuotaListenerInstalled = true;
      const prevAuthFailure = window.gm_authFailure;
      window.gm_authFailure = () => {
        prevAuthFailure?.();
        window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
      };
      const origError = console.error;
      console.error = (...args: unknown[]) => {
        origError.apply(console, args);
        const msg = args.map((a) => String(a)).join(' ');
        if (msg.includes('OverQuotaMapError') || msg.includes('QuotaExceededError')) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
      };
    }

    return () => {
      window.removeEventListener('gmp-quota-exceeded', handleQuotaEvent);
    };
  }, []);

  if (!quotaReached) return null;

  return (
    <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm flex items-center justify-center gap-3">
      <span>
        Google Maps Platform quota reached. If you are the app owner, visit{' '}
        <a
          href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
          target="_blank"
          rel="noopener noreferrer"
          className="underline font-semibold text-amber-950 hover:text-amber-800"
        >
          maps developer site
        </a>{' '}
        for instructions to update your account.
      </span>
      <button
        type="button"
        onClick={() => setQuotaReached(false)}
        aria-label="Dismiss banner"
        className="p-1 rounded hover:bg-amber-200/70 transition-colors cursor-pointer"
      >
        <X className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
    </div>
  );
}
