'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/context/AuthContext';

export function Navbar() {
    const { user, signOut } = useAuth();

    return (
        <nav className="border-b bg-background">
            <div className="container flex h-16 items-center justify-between px-4">
                <Link href="/" className="text-xl font-bold">
                    PersonalizeDM.ai
                </Link>

                <div className="flex items-center gap-4">
                    {user ? (
                        <>
                            <Link href="/dashboard">
                                <Button variant="ghost">Dashboard</Button>
                            </Link>
                            <Link href="/history">
                                <Button variant="ghost">History</Button>
                            </Link>
                            <Button onClick={() => signOut()} variant="outline">
                                Logout
                            </Button>
                        </>
                    ) : (
                        <>
                            <Link href="/login">
                                <Button variant="ghost">Login</Button>
                            </Link>
                            <Link href="/signup">
                                <Button>Get Started</Button>
                            </Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
}
