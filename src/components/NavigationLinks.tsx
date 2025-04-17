import LogoutButton from '@/components/LogoutButton';
import { Button } from '@/components/ui/button';
import { LoginLink, LogoutLink, RegisterLink } from '@kinde-oss/kinde-auth-nextjs/components';
import { getKindeServerSession } from '@kinde-oss/kinde-auth-nextjs/server';

export default async function AuthButton() {
    const { getUser } = getKindeServerSession();
    const user = await getUser();

    return user ? (
        <div className='flex items-center gap-4'>
            Hey, {user.given_name}!<LogoutLink>Sign out</LogoutLink>
        </div>
    ) : (
        <div className='flex gap-2'>
            <Button asChild size='sm' variant={'outline'}>
                <LoginLink className='btn btn-ghost sign-in-btn'>Sign in</LoginLink>
            </Button>
            <Button asChild size='sm' variant={'default'}>
                <RegisterLink className='btn btn-dark'>Sign up</RegisterLink>
            </Button>
        </div>
    );
}
