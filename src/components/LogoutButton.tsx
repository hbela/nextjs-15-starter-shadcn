'use client';

import { useRouter } from 'next/navigation';

import { Button } from '@/components/ui/button';
import { useKindeAuth } from '@kinde-oss/kinde-auth-react';

export default function LogoutButton() {
    const router = useRouter();
    const { logout } = useKindeAuth();

    // bh logout function  doesn't work

    return (
        <Button type='button' variant={'outline'} onClick={() => logout(/* params here */)}>
            Log out
        </Button>
    );
}
