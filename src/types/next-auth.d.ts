import { KindeUser } from '@kinde-oss/kinde-auth-nextjs/dist/types';

declare module 'next/server' {
    interface NextRequest {
        kindeAuth?: {
            getClaims: () => { roles?: string[] };
            getUser: () => Promise<KindeUser>;
        };
    }
}
