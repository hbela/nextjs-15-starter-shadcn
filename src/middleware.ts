import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

import { getKindeServerSession } from '@kinde-oss/kinde-auth-nextjs/server';

export async function middleware(req: NextRequest) {
    const { getPermission, getUser, isAuthenticated } = getKindeServerSession();

    const authenticated = await isAuthenticated();

    // Clear adminRedirected cookie if user is not authenticated
    if (!authenticated) {
        const response = NextResponse.next();
        response.cookies.delete('adminRedirected');

        return response;
    }
    const user = await getUser();
    const pathname = req.nextUrl.pathname;
    const adminPermission = await getPermission('admin-all');
    const isAdmin = adminPermission?.isGranted || false; // Ensure boolean
    // Check if we have already redirected this user
    const hasRedirected = req.cookies.get('adminRedirected');

    console.log('Middleware Check:', {
        pathname,
        isAdmin,
        hasUser: !!user,
        hasRedirected: !!hasRedirected,
        authenticated
    });

    // Only redirect if user is admin and hasn't been redirected yet
    if (authenticated && isAdmin && !hasRedirected && pathname === '/') {
        const response = NextResponse.redirect(new URL('/admin/dashboard', req.url));
        // Set a cookie to remember we've redirected
        response.cookies.set('adminRedirected', 'true', {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            maxAge: 60 * 60 * 24 * 7 // 1 week
        });

        return response;
    }

    //console.log(' Proceeding with request:', pathname);

    return NextResponse.next();
}

export const config = {
    matcher: ['/']
};
