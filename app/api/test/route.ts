import { auth } from "@/app/api/auth/[...nextauth]/route";
import { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  try {
    const session = await auth();
    
    if (!session?.user || !session.accessToken) {
      return Response.json({ error: 'Not authenticated' }, { status: 401 });
    }

    // Test if we can access basic user info
    const userInfoResponse = await fetch(
      'https://www.googleapis.com/oauth2/v2/userinfo',
      {
        headers: {
          Authorization: `Bearer ${session.accessToken}`,
        },
      }
    );

    if (!userInfoResponse.ok) {
      return Response.json({ 
        error: 'Failed to fetch user info', 
        status: userInfoResponse.status 
      }, { status: 500 });
    }

    const userInfo = await userInfoResponse.json();

    // Test if we can access Gmail
    const gmailResponse = await fetch(
      'https://www.googleapis.com/gmail/v1/users/me/profile',
      {
        headers: {
          Authorization: `Bearer ${session.accessToken}`,
        },
      }
    );

    const hasGmailAccess = gmailResponse.ok;
    const gmailError = !gmailResponse.ok ? await gmailResponse.text() : null;

    return Response.json({
      user: userInfo,
      hasGmailAccess,
      gmailError: gmailResponse.ok ? null : gmailError,
      accessTokenAvailable: !!session.accessToken,
    });
  } catch (error) {
    console.error('Error in test route:', error);
    return Response.json({ error: 'Internal server error' }, { status: 500 });
  }
}