// app/api/env-check/route.ts
import { NextRequest } from 'next/server';

export async function GET(request: NextRequest) {
  // Only return boolean indicators, not the actual values for security
  const envVars = {
    hasGoogleId: !!process.env.AUTH_GOOGLE_ID,
    hasGoogleSecret: !!process.env.AUTH_GOOGLE_SECRET,
    hasNextAuthSecret: !!process.env.NEXTAUTH_SECRET,
  };

  return Response.json(envVars);
}