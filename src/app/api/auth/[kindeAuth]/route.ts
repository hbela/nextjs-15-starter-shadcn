import { NextRequest } from 'next/server';

import { handleAuth } from '@kinde-oss/kinde-auth-nextjs/server';

export async function GET(request: NextRequest, { params }: any) {
    const endpoint = await params;
    const kindeAuth = endpoint.kindeAuth;

    return handleAuth(request, kindeAuth);
}
