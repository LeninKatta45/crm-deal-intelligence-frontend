'use client';

import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { User, CreditCard, Bell, Shield, LogOut } from 'lucide-react';
import ThreeDCard from '@/components/ui-custom/ThreeDCard';

export default function SettingsPage() {
    const { user, signOut } = useAuth();

    return (
        <div className="container max-w-4xl mx-auto space-y-8">
            <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-[#A0A0B0]">
                Settings
            </h1>

            <div className="space-y-6">
                {/* Profile Section */}
                <ThreeDCard className="bg-[#1A1A24] p-8 rounded-3xl border border-white/5">
                    <div className="flex items-center gap-4 mb-6">
                        <div className="w-12 h-12 rounded-full bg-[#6366F1]/10 flex items-center justify-center text-[#6366F1]">
                            <User size={24} />
                        </div>
                        <div>
                            <h2 className="text-xl font-bold text-white">Profile</h2>
                            <p className="text-[#A0A0B0] text-sm">Manage your account details</p>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <div className="grid md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label className="text-[#606070]">Email</Label>
                                <div className="bg-[#0A0A0F] border border-white/10 rounded-xl px-4 py-3 text-white">
                                    {user?.email}
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label className="text-[#606070]">User ID</Label>
                                <div className="bg-[#0A0A0F] border border-white/10 rounded-xl px-4 py-3 text-[#606070] font-mono text-xs truncate">
                                    {user?.id}
                                </div>
                            </div>
                        </div>
                    </div>
                </ThreeDCard>

                {/* Subscription Section */}
                <ThreeDCard className="bg-[#1A1A24] p-8 rounded-3xl border border-white/5">
                    <div className="flex items-center gap-4 mb-6">
                        <div className="w-12 h-12 rounded-full bg-green-500/10 flex items-center justify-center text-green-500">
                            <CreditCard size={24} />
                        </div>
                        <div>
                            <h2 className="text-xl font-bold text-white">Subscription</h2>
                            <p className="text-[#A0A0B0] text-sm">Manage your plan and billing</p>
                        </div>
                    </div>

                    <div className="bg-gradient-to-r from-[#6366F1]/10 to-[#8B5CF6]/10 border border-[#6366F1]/20 rounded-2xl p-6 flex flex-col md:flex-row justify-between items-center gap-4">
                        <div>
                            <h3 className="font-bold text-white mb-1">Free Plan</h3>
                            <p className="text-sm text-[#A0A0B0]">You have limited credits remaining.</p>
                        </div>
                        <Button className="bg-[#6366F1] hover:bg-[#7C3AED] text-white border-0">
                            Upgrade to Pro
                        </Button>
                    </div>
                </ThreeDCard>

                {/* Preferences */}
                <ThreeDCard className="bg-[#1A1A24] p-8 rounded-3xl border border-white/5">
                    <div className="flex items-center gap-4 mb-6">
                        <div className="w-12 h-12 rounded-full bg-orange-500/10 flex items-center justify-center text-orange-500">
                            <Bell size={24} />
                        </div>
                        <div>
                            <h2 className="text-xl font-bold text-white">Preferences</h2>
                            <p className="text-[#A0A0B0] text-sm">Customize your experience</p>
                        </div>
                    </div>

                    <div className="space-y-6">
                        <div className="flex items-center justify-between">
                            <Label className="text-white cursor-pointer" htmlFor="marketing">Marketing Emails</Label>
                            <Switch id="marketing" />
                        </div>
                        <div className="flex items-center justify-between">
                            <Label className="text-white cursor-pointer" htmlFor="usage">Usage Alerts</Label>
                            <Switch id="usage" defaultChecked />
                        </div>
                    </div>
                </ThreeDCard>

                {/* Danger Zone */}
                <ThreeDCard className="bg-[#1A1A24] p-8 rounded-3xl border border-red-500/10">
                    <div className="flex items-center gap-4 mb-6">
                        <div className="w-12 h-12 rounded-full bg-red-500/10 flex items-center justify-center text-red-500">
                            <Shield size={24} />
                        </div>
                        <div>
                            <h2 className="text-xl font-bold text-white">Danger Zone</h2>
                            <p className="text-[#A0A0B0] text-sm">Irreversible actions</p>
                        </div>
                    </div>

                    <Button variant="destructive" onClick={signOut} className="w-full md:w-auto flex items-center gap-2">
                        <LogOut size={16} /> Sign Out
                    </Button>
                </ThreeDCard>
            </div>
        </div>
    );
}
