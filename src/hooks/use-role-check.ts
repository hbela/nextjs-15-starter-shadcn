'use client';

import { useEffect, useState } from 'react';

import { useKindeBrowserClient } from '@kinde-oss/kinde-auth-nextjs';

export function usePermissionCheck(requiredPermission: string) {
    const { user, isLoading, getPermissions } = useKindeBrowserClient();
    const [hasPermission, setHasPermission] = useState(false);
    const [isCheckingPermission, setIsCheckingPermission] = useState(true);

    useEffect(() => {
        async function checkPermission() {
            if (!isLoading && user) {
                try {
                    const permissions = await getPermissions();
                    setHasPermission(permissions.permissions.some((p) => p.key === requiredPermission));
                } catch (error) {
                    console.error('Error checking permissions:', error);
                    setHasPermission(false);
                }
                setIsCheckingPermission(false);
            } else if (!isLoading) {
                setIsCheckingPermission(false);
                setHasPermission(false);
            }
        }

        checkPermission();
    }, [user, isLoading, getPermissions, requiredPermission]);

    return {
        hasPermission,
        isLoading: isLoading || isCheckingPermission,
        user
    };
}
