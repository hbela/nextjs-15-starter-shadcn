'use client';

import { ReactNode } from 'react';

import { ThemeProvider } from 'next-themes';

import { KindeProvider } from '@kinde-oss/kinde-auth-nextjs';

export default function Providers({ children }: { children: ReactNode }) {
    return (
        <KindeProvider>
            <ThemeProvider attribute='class'>{children}</ThemeProvider>
        </KindeProvider>
    );
}
