'use client';

import { useState, useEffect } from 'react';
import { signIn, signOut, useSession } from 'next-auth/react';

export default function DebugPage() {
  const { data: session, status } = useSession();
  const [envVars, setEnvVars] = useState({
    hasGoogleId: false,
    hasGoogleSecret: false,
    hasNextAuthSecret: false
  });

  useEffect(() => {
    // Check environment variables (server-side)
    fetch('/api/env-check')
      .then(res => res.json())
      .then(setEnvVars)
      .catch(console.error);
  }, []);

  if (status === 'loading') {
    return <div className="p-4">Loading...</div>;
  }

  return (
    <div className="p-8 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Debug Page</h1>
      
      <div className="mb-6 p-4 bg-gray-100 rounded">
        <h2 className="text-xl font-semibold mb-2">Environment Variables Status</h2>
        <p>Google Client ID: {envVars.hasGoogleId ? '✅ Present' : '❌ Missing'}</p>
        <p>Google Client Secret: {envVars.hasGoogleSecret ? '✅ Present' : '❌ Missing'}</p>
        <p>NextAuth Secret: {envVars.hasNextAuthSecret ? '✅ Present' : '❌ Missing'}</p>
      </div>

      <div className="mb-6 p-4 bg-gray-100 rounded">
        <h2 className="text-xl font-semibold mb-2">Session Status</h2>
        <p>Status: {status}</p>
        {session && (
          <div className="mt-2">
            <p>User: {session.user?.name || 'No name'}</p>
            <p>Email: {session.user?.email || 'No email'}</p>
          </div>
        )}
      </div>

      <div className="space-y-4">
        {!session && (
          <button
            onClick={() => signIn('google')}
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
          >
            Sign in with Google
          </button>
        )}
        
        {session && (
          <button
            onClick={() => signOut()}
            className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
          >
            Sign out
          </button>
        )}
      </div>
    </div>
  );
}