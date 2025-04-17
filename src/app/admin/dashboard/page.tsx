import { redirect } from 'next/navigation';

import { getKindeServerSession } from '@kinde-oss/kinde-auth-nextjs/server';

export default async function Dashboard() {
    const { isAuthenticated, getUser, getPermission } = getKindeServerSession();
    const authenticated = await isAuthenticated();
    if (!authenticated) {
        redirect('/');
    }
    const permission = await getPermission('admin-all');
    const isAdmin = permission?.isGranted;
    if (!isAdmin) {
        redirect('/');
    }
    const user = await getUser();

    console.log(user);

    return (
        <div>
            <h1>Dashboard</h1>
            <p>Welcome {user?.given_name}</p>
        </div>
    );
}
