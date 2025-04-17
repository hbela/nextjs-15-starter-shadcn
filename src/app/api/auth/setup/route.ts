import { NextResponse } from 'next/server';

export async function GET() {
    return NextResponse.json({
        config: {
            redirectUri: process.env.KINDE_POST_LOGIN_REDIRECT_URL,
            logoutUri: process.env.KINDE_POST_LOGOUT_REDIRECT_URL,
            clientId: process.env.KINDE_CLIENT_ID,
            domain: process.env.KINDE_ISSUER_URL
        }
    });
}
