'use client';

import TextReveal from '@/components/ui/TextReveal';
import { useState } from 'react';
import api from '@/lib/api';
import { Button } from '@/components/ui/button';
import { PremiumCard } from '@/components/ui-premium/PremiumCard';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';

export default function PricingPage() {
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const handlePurchase = async (planType: string) => {
        setLoading(true);
        try {
            // 1. Create Order
            const { data: order } = await api.post('/payments/create-order', { plan_type: planType });

            // 2. Load Razorpay
            const res = await loadRazorpay();
            if (!res) {
                toast.error("Razorpay SDK failed to load");
                return;
            }

            // 3. Open Checkout
            const options = {
                key: order.razorpay_key,
                amount: order.amount,
                currency: order.currency,
                name: "PersonalizeDM.ai",
                description: `Payment for ${planType}`,
                order_id: order.order_id,
                handler: async function (response: any) {
                    try {
                        // 4. Verify Payment
                        await api.post('/payments/verify', {
                            razorpay_order_id: response.razorpay_order_id,
                            razorpay_payment_id: response.razorpay_payment_id,
                            razorpay_signature: response.razorpay_signature
                        });
                        toast.success("Payment Successful! Credits updated.");
                        router.push('/dashboard');
                        router.refresh();
                    } catch (verifyError) {
                        toast.error("Payment verification failed");
                    }
                },
                prefill: {
                    name: "User",
                    email: "user@example.com", // Get from auth context if possible
                },
                theme: {
                    color: "#0f172a",
                },
            };

            const paymentObject = new (window as any).Razorpay(options);
            paymentObject.open();

        } catch (error) {
            toast.error("Something went wrong");
        } finally {
            setLoading(false);
        }
    };

    const loadRazorpay = () => {
        return new Promise((resolve) => {
            const script = document.createElement("script");
            script.src = "https://checkout.razorpay.com/v1/checkout.js";
            script.onload = () => {
                resolve(true);
            };
            script.onerror = () => {
                resolve(false);
            };
            document.body.appendChild(script);
        });
    };

    return (
        <div className="relative min-h-screen">
            {/* Generated Nebula Background */}
            {/* Fixed Background Image - User Requested */}
            <div className="fixed inset-0 z-[5] select-none pointer-events-none">
                <img
                    src="/images/backgrounds/background-nebula.jpg"
                    alt="Nebula Background"
                    className="w-full h-full object-cover opacity-80"
                />
                <div className="absolute inset-0 bg-black/60" /> {/* Dimmer */}
            </div>

            <div className="container max-w-5xl mx-auto space-y-8 relative z-[20] pt-20 pb-20">
                <div className="text-center space-y-4 mb-16">
                    <div className="text-4xl md:text-6xl font-bold tracking-tight text-white drop-shadow-2xl">
                        <TextReveal text="Flexible Solutions" />
                        <span className="block text-2xl md:text-3xl mt-2 font-light text-white/60">for Every Stage</span>
                    </div>
                    <div className="text-xl text-[#A0A0B0] font-light flex justify-center max-w-2xl mx-auto">
                        <TextReveal text="Choose the right growth infrastructure for your business." className="justify-center" />
                    </div>
                </div>

                <div className="grid md:grid-cols-3 gap-8 pt-8">

                    {/* Pack */}
                    <PremiumCard glowColor="#3b82f6" className="p-1">
                        <div className="p-8 h-full flex flex-col relative overflow-hidden">
                            <div className="mb-8">
                                <h3 className="text-[#A0A0B0] font-medium tracking-wide text-sm uppercase">Starter Pack</h3>
                                <div className="mt-4 flex items-baseline gap-1">
                                    <span className="text-4xl font-bold text-white">₹99</span>
                                    <span className="text-white/40 font-light">/ one-time</span>
                                </div>
                                <p className="text-white/40 text-sm mt-4 font-light">Perfect for testing the waters.</p>
                            </div>

                            <div className="space-y-4 mb-8 flex-1">
                                {[
                                    "10 Pro Generations",
                                    "No Expiry Date",
                                    "All AI Models",
                                    "Basic Support"
                                ].map((feature, i) => (
                                    <div key={i} className="flex items-center gap-3 text-sm text-white/70">
                                        <div className="w-5 h-5 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-400">✓</div>
                                        {feature}
                                    </div>
                                ))}
                            </div>

                            <Button
                                className="w-full h-12 rounded-xl bg-white/5 hover:bg-white/10 text-white border border-white/5 transition-all"
                                variant="ghost"
                                onClick={() => handlePurchase('pack_10')}
                                disabled={loading}
                            >
                                Get Started
                            </Button>
                        </div>
                    </PremiumCard>

                    {/* Monthly - Highlighted */}
                    <PremiumCard glowColor="#8b5cf6" className="scale-105 shadow-[0_0_50px_-10px_rgba(139,92,246,0.15)] z-10 border-white/10">
                        {/* Top Highlight Badge */}
                        <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#8b5cf6] to-transparent shadow-[0_0_20px_2px_#8b5cf6]" />

                        <div className="p-8 h-full flex flex-col relative bg-[#13131F]/50">
                            <div className="mb-8">
                                <div className="bg-[#8b5cf6]/10 text-[#8b5cf6] text-[10px] font-bold uppercase tracking-widest py-1 px-3 rounded-full w-fit mb-4 border border-[#8b5cf6]/20">
                                    Most Popular
                                </div>
                                <h3 className="text-white font-medium tracking-wide text-sm uppercase">Pro Monthly</h3>
                                <div className="mt-4 flex items-baseline gap-1">
                                    <span className="text-5xl font-bold text-white">₹999</span>
                                    <span className="text-white/40 font-light">/ mo</span>
                                </div>
                                <p className="text-white/40 text-sm mt-4 font-light">For serious growth & scaling.</p>
                            </div>

                            <div className="space-y-4 mb-8 flex-1">
                                {[
                                    "Unlimited Generations",
                                    "Priority Queuing",
                                    "Early Access Features",
                                    "Strategy Insights",
                                    "Priority Support"
                                ].map((feature, i) => (
                                    <div key={i} className="flex items-center gap-3 text-sm text-white">
                                        <div className="w-5 h-5 rounded-full bg-purple-500/20 flex items-center justify-center text-purple-400 shadow-[0_0_10px_-2px_#a78bfa]">✓</div>
                                        {feature}
                                    </div>
                                ))}
                            </div>

                            <Button
                                className="w-full h-14 rounded-xl bg-[#8b5cf6] hover:bg-[#7c3aed] text-white font-semibold transition-all shadow-[0_0_20px_-5px_#8b5cf6]"
                                onClick={() => handlePurchase('monthly')}
                                disabled={loading}
                            >
                                Subscribe Now
                            </Button>
                        </div>
                    </PremiumCard>

                    {/* Lifetime */}
                    <PremiumCard glowColor="#10b981" className="p-1">
                        <div className="p-8 h-full flex flex-col relative overflow-hidden">
                            <div className="mb-8">
                                <h3 className="text-[#A0A0B0] font-medium tracking-wide text-sm uppercase">Lifetime Deal</h3>
                                <div className="mt-4 flex items-baseline gap-1">
                                    <span className="text-4xl font-bold text-white">₹1,999</span>
                                    <span className="text-white/40 font-light">/ once</span>
                                </div>
                                <p className="text-white/40 text-sm mt-4 font-light">Pay once, own it forever.</p>
                            </div>

                            <div className="space-y-4 mb-8 flex-1">
                                {[
                                    "Unlimited Forever",
                                    "Founder's Club Badge",
                                    "Direct Dev Access",
                                    "All Future Updates"
                                ].map((feature, i) => (
                                    <div key={i} className="flex items-center gap-3 text-sm text-white/70">
                                        <div className="w-5 h-5 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-400">✓</div>
                                        {feature}
                                    </div>
                                ))}
                            </div>

                            <Button
                                className="w-full h-12 rounded-xl bg-white/5 hover:bg-white/10 text-white border border-white/5 transition-all"
                                variant="ghost"
                                onClick={() => handlePurchase('lifetime')}
                                disabled={loading}
                            >
                                Get Lifetime
                            </Button>
                        </div>
                    </PremiumCard>
                </div>
            </div>
        </div>
    );
}
