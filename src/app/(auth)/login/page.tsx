'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase';
import api from '@/lib/api';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { PremiumCard } from '@/components/ui-premium/PremiumCard';
import TextReveal from '@/components/ui/TextReveal';
import { Eye, EyeOff } from 'lucide-react';
import { toast } from 'sonner';

export default function LoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const router = useRouter();
    const supabase = createClient();

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            // Using DecisionOS Backend API for Login
            const response = await api.post('/api/v1/auth/login', {
                email,
                password,
            });

            const { access_token, refresh_token } = response.data;

            if (!access_token || !refresh_token) {
                throw new Error("Invalid response from server");
            }

            // Manually set session in Supabase client
            const { error: sessionError } = await supabase.auth.setSession({
                access_token,
                refresh_token,
            });

            if (sessionError) {
                throw sessionError;
            }

            toast.success('Logged in successfully');
            router.push('/dashboard');
            router.refresh();
        } catch (error: any) {
            console.error("Login error:", error);
            const msg = error.response?.data?.detail || error.message || 'Something went wrong';
            toast.error(msg);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black text-white">
            {/* Background */}
            <div className="absolute inset-0 z-0 pointer-events-none">
                <img
                    src="/images/backgrounds/background-nebula.jpg"
                    alt="Nebula Background"
                    className="w-full h-full object-cover opacity-60 blur-sm"
                />
                <div className="absolute inset-0 bg-black/40" />
            </div>

            <div className="relative z-10 w-full max-w-md px-4">
                <div className="mb-8 text-center relative">
                    {/* Glow Effect */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 bg-blue-500/20 blur-[60px] rounded-full pointer-events-none" />

                    <h1 className="text-3xl font-bold tracking-tight mb-2 text-white relative z-10">Welcome Back</h1>
                    <p className="text-zinc-400 relative z-10">Login to your workspace</p>
                </div>

                <PremiumCard glowColor="#6366F1" className="w-full">
                    <div className="p-8">
                        {/* Google Sign In */}
                        <Button
                            type="button"
                            onClick={async () => {
                                await supabase.auth.signInWithOAuth({
                                    provider: 'google',
                                    options: {
                                        redirectTo: `${location.origin}/auth/callback`,
                                    }
                                });
                            }}
                            className="w-full h-12 rounded-xl bg-white text-black hover:bg-zinc-200 font-medium transition-all mb-6 flex items-center justify-center gap-2"
                        >
                            <svg className="w-5 h-5" viewBox="0 0 24 24">
                                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                            </svg>
                            Continue with Google
                        </Button>

                        <div className="relative mb-6">
                            <div className="absolute inset-0 flex items-center">
                                <span className="w-full border-t border-white/10" />
                            </div>
                            <div className="relative flex justify-center text-xs uppercase">
                                <span className="bg-[#0A0A0F] px-2 text-zinc-500">Or continue with email</span>
                            </div>
                        </div>

                        <form onSubmit={handleLogin} className="space-y-6">
                            <div className="space-y-2">
                                <Label htmlFor="email" className="text-xs uppercase tracking-widest text-zinc-500 font-bold ml-1">Email</Label>
                                <Input
                                    id="email"
                                    type="email"
                                    placeholder="name@company.com"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                    className="glass-input h-12 rounded-xl border-white/10 focus:border-indigo-500/50 placeholder:text-zinc-700"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="password" className="text-xs uppercase tracking-widest text-zinc-500 font-bold ml-1">Password</Label>
                                <div className="relative">
                                    <Input
                                        id="password"
                                        type={showPassword ? "text" : "password"}
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        required
                                        className="glass-input h-12 rounded-xl border-white/10 focus:border-indigo-500/50 pr-10"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white transition-colors"
                                    >
                                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                    </button>
                                </div>
                            </div>
                            <Button
                                type="submit"
                                className="w-full h-12 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-medium transition-all shadow-[0_0_20px_-5px_rgba(99,102,241,0.5)]"
                                disabled={loading}
                            >
                                {loading ? 'Logging in...' : 'Login'}
                            </Button>
                        </form>

                        <div className="mt-8 text-center text-sm text-zinc-500">
                            Don't have an account?{' '}
                            <Link href="/signup" className="text-indigo-400 hover:text-indigo-300 transition-colors font-medium">
                                Sign up
                            </Link>
                        </div>
                    </div>
                </PremiumCard>
            </div>
        </div>
    );
}
