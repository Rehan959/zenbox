'use client';

import { useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

export default function AuthErrorPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const error = searchParams.get('error');

  useEffect(() => {
    if (error) {
      console.error('Auth error:', error);
    }
  }, [error]);

  const handleGoHome = () => {
    router.push('/');
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <div className="w-full max-w-md rounded-lg border bg-card p-6 shadow-lg">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-destructive">Authentication Error</h1>
          <p className="mt-2 text-muted-foreground">
            {error === 'Configuration' 
              ? 'Invalid configuration. Please check your Google OAuth credentials.' 
              : error === 'OAuthAccountNotLinked'
              ? 'Account is already linked to another user.'
              : error === 'AccessDenied'
              ? 'Access denied. Please make sure you grant the required permissions.'
              : 'An authentication error occurred.'}
          </p>
          <div className="mt-6">
            <button
              onClick={handleGoHome}
              className="inline-flex items-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
            >
              Go Back Home
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}