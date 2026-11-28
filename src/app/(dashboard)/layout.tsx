'use client';

import { Sidebar } from "@/components/sidebar";
import { MainNav } from "@/components/main-nav";
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { Loader2 } from "lucide-react";

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const { user, profile, loading } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (!loading) {
            if (!user) {
                router.push('/login');
                return;
            }

            // Access Control: Strict Pricing Check
            // Valid statuses: 'founder_annual', 'team_annual', 'active' (generic)
            // Invalid: 'free', null, undefined
            const isPaid = profile?.subscription_status && profile.subscription_status !== 'free';

            if (!isPaid) {
                router.push('/?upgrade=required');
            }
        }
    }, [user, profile, loading, router]);

    if (loading) {
        return (
            <div className="h-screen w-full flex items-center justify-center bg-black text-white">
                <Loader2 className="h-8 w-8 animate-spin text-indigo-500" />
                <span className="ml-2 text-zinc-500">Verifying access...</span>
            </div>
        );
    }

    // Double check to prevent flash of content before redirect
    if (!profile || profile.subscription_status === 'free') {
        return null;
    }

    return (
        <div className="flex min-h-screen flex-col bg-[#0A0A0F]">
            <header className="border-b border-white/10 bg-[#0A0A0F]/50 backdrop-blur-md sticky top-0 z-50">
                <div className="flex h-16 items-center px-4">
                    <div className="font-bold text-xl mr-8 text-white tracking-tight">DecisionOS</div>

                    <nav className="flex items-center space-x-6 text-sm font-medium">
                        <a href="/dashboard" className="transition-colors hover:text-white text-zinc-400">Overview</a>
                        <a href="#" className="transition-colors hover:text-white text-zinc-600">Settings</a>
                    </nav>
                    <div className="ml-auto flex items-center space-x-4">
                        <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 border border-white/10" />
                    </div>
                </div>
            </header>
            <div className="flex-1 space-y-4 p-8 pt-6">
                {children}
            </div>
        </div>
    );
}

