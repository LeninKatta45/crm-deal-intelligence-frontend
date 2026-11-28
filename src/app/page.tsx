'use client';

import dynamic from 'next/dynamic';
import { Navbar } from '@/components/layout/Navbar';
import HeroOverlay from '@/components/ui-premium/HeroOverlay';
import ThreeDCard from '@/components/ui-custom/ThreeDCard';
import { Button } from '@/components/ui/button';
import { PremiumCard } from '@/components/ui-premium/PremiumCard';
import Link from 'next/link';
import { Target, Cpu, TrendingUp, Check, Globe, Shield, Star, BarChart3, Mail } from 'lucide-react';
import GradientButton from '@/components/ui-custom/GradientButton';
import TextReveal from '@/components/ui/TextReveal';
import ParticleBackground from '@/components/ui-premium/ParticleBackground';
import { FadeIn } from '@/components/ui/FadeIn';
import { usePayment } from '@/hooks/usePayment';
import { toast } from 'sonner';

// Lazy load 3D scene for performance
const CinematicStage = dynamic(() => import('@/components/3d-premium/CinematicStage'), {
  ssr: false,
  loading: () => <div className="absolute inset-0 bg-[#000000]" />
});

import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, Suspense } from 'react';

function HomeContent() {
  const { initiateCheckout, loading: paymentLoading } = usePayment();
  const searchParams = useSearchParams();

  useEffect(() => {
    if (searchParams.get('upgrade') === 'required') {
      toast.error('Dashboard Access Denied', {
        description: 'Please subscribe to a plan to access the dashboard.',
        duration: 5000,
      });
      // Smooth scroll to pricing
      document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [searchParams]);

  return (
    <div className="min-h-screen bg-[#000000] text-white overflow-hidden selection:bg-indigo-500/30">
      <Navbar />

      <main className="relative">

        {/* HERO SECTION */}
        <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
          {/* 3D Background */}
          <CinematicStage />
          <ParticleBackground />

          <div className="container px-4 mx-auto relative z-10 grid lg:grid-cols-2 gap-12 items-center pointer-events-none">
            <div className="text-left space-y-6">
              <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-tight pointer-events-auto">
                Personalize<br />
                Scale. <span className="gradient-text">Convert.</span>
              </h1>
              <div className="text-xl text-[#888899] font-light max-w-lg pointer-events-auto">
                <TextReveal text="The AI agent that researches prospects and writes hyper-personalized outreach. No generic templates. No spam folders." />
              </div>
              <div className="flex gap-4 pt-4 pointer-events-auto">
                <Link href="/signup">
                  <GradientButton className="h-12 px-8 text-lg font-medium shadow-[0_0_30px_rgba(79,70,229,0.3)] hover:shadow-[0_0_50px_rgba(79,70,229,0.5)] transition-shadow">
                    Get Started
                  </GradientButton>
                </Link>
                <Button variant="outline" className="h-12 px-8 border-white/10 bg-white/5 hover:bg-white/10 text-white rounded-xl backdrop-blur-sm">
                  Watch Demo
                </Button>
              </div>
            </div>

            {/* Hero Visual - Phone Mockup */}
            <div className="relative hidden lg:block perspective-1000 pointer-events-auto">
              <FadeIn delay={0.3}>
                <div className="relative w-full aspect-[9/16] max-w-sm mx-auto transform rotate-[-5deg] hover:rotate-0 transition-transform duration-700 ease-out">
                  {/* Fallback/Mockup Container since image might be missing */}
                  <div className="absolute inset-0 bg-[#0A0A12] rounded-[3rem] border-8 border-[#1A1A24] shadow-[0_40px_80px_rgba(99,102,241,0.2)] overflow-hidden">
                    {/* Detailed CSS Fallback UI (Visible if image missing) */}
                    <div className="absolute inset-0 flex flex-col bg-gradient-to-b from-[#050510] to-[#1a1a2e]">
                      {/* Status Bar */}
                      <div className="h-6 w-full flex justify-between items-center px-6 pt-4 pb-2 text-[10px] text-zinc-500">
                        <span>9:41</span>
                        <div className="flex gap-1">
                          <div className="w-4 h-3 rounded-sm border border-zinc-600" />
                        </div>
                      </div>
                      {/* App Header */}
                      <div className="p-4 border-b border-white/5 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-indigo-500/20 flex items-center justify-center text-indigo-400 font-bold">A</div>
                          <div>
                            <div className="text-xs font-bold text-white">Alex (Prospect)</div>
                            <div className="text-[10px] text-green-400">Online</div>
                          </div>
                        </div>
                      </div>
                      {/* Chat Area */}
                      <div className="flex-1 p-4 space-y-4">
                        <div className="bg-white/5 p-3 rounded-2xl rounded-tl-none max-w-[80%] text-xs text-zinc-300">
                          Hey Alex, noticed your recent post about scaling issues.
                        </div>
                        <div className="bg-indigo-600 p-3 rounded-2xl rounded-tr-none max-w-[80%] ml-auto text-xs text-white shadow-lg shadow-indigo-500/20">
                          We helped TechCorp solve similar latency problems last week.
                        </div>
                        <div className="bg-white/5 p-3 rounded-2xl rounded-tl-none max-w-[80%] text-xs text-zinc-300 animate-pulse">
                          ...
                        </div>
                      </div>
                      {/* Input Area */}
                      <div className="p-4 border-t border-white/5">
                        <div className="h-10 bg-white/5 rounded-full flex items-center px-4 text-xs text-zinc-600">
                          Type a message...
                        </div>
                      </div>
                      {/* Home Indicator */}
                      <div className="h-1 w-1/3 bg-white/20 mx-auto rounded-full mb-2 mt-auto" />
                    </div>


                  </div>
                </div>
              </FadeIn>
            </div>
          </div>

          {/* Fade to content */}
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#000000] to-transparent z-10 pointer-events-none" />
        </section>

        {/* FEATURES GRID */}
        <section id="how-it-works" className="py-32 relative z-10">
          <div className="container px-4 mx-auto">
            <div className="mb-24 text-center max-w-2xl mx-auto">
              <FadeIn>
                <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">
                  Power, meet <span className="text-zinc-500">Precision.</span>
                </h2>
                <p className="text-xl text-[#888899] font-light">
                  Our engine analyzes thousands of datapoints to craft messages
                  that resonate on a human level.
                </p>
              </FadeIn>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  icon: Target,
                  title: "Deep Profiling",
                  desc: "We analyze recent posts, company news, and writing style.",
                  color: "text-blue-500",
                  bg: "/images/features/deep-profiling-bg.png"
                },
                {
                  icon: Cpu,
                  title: "Psychometric AI",
                  desc: "Matches the prospect's personality type for maximum rapport.",
                  color: "text-purple-500",
                  bg: "/images/features/psychometric-ai-bg.png"
                },
                {
                  icon: TrendingUp,
                  title: "Conversion Scoring",
                  desc: "Predicts reply probability before you hit send.",
                  color: "text-green-500",
                  bg: "/images/features/conversion-scoring-bg.png"
                }
              ].map((step, i) => (
                <FadeIn key={i} delay={i * 0.1}>
                  <PremiumCard
                    glowColor={step.color.includes("blue") ? "#3b82f6" : step.color.includes("purple") ? "#a855f7" : "#22c55e"}
                    duration="10s"
                    className="h-full"
                    innerClassName="bg-[#0A0A12]"
                  >
                    {/* Background Image with Overlay */}
                    <div
                      className="absolute inset-0 bg-cover bg-center z-0 transition-transform duration-700 group-hover:scale-110 opacity-70"
                      style={{ backgroundImage: `url(${step.bg})` }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-br from-[#0A0A12]/50 via-[#0A0A12]/80 to-[#0A0A12] z-10" />

                    {/* Content */}
                    <div className="relative z-20 p-8 h-full flex flex-col">
                      <div className={`w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500 ${step.color} backdrop-blur-md border border-white/10`}>
                        <step.icon size={24} />
                      </div>
                      <h3 className="text-xl font-medium mb-4 text-white">{step.title}</h3>
                      <p className="text-[#888899] leading-relaxed font-light">{step.desc}</p>
                    </div>
                  </PremiumCard>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* DASHBOARD PREVIEW SECTION */}
        <section className="py-24 relative overflow-hidden">
          <div className="container px-4 mx-auto relative z-10">
            <div className="relative rounded-3xl border border-white/10 p-2 bg-white/5 backdrop-blur-sm shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/10 via-transparent to-pink-500/10 rounded-3xl opacity-50" />
              {/* Dashboard Image Simulated UI */}
              <div className="aspect-[16/10] w-full bg-[#050510] rounded-2xl overflow-hidden relative group border border-white/5">
                {/* Mock UI Header */}
                <div className="h-14 border-b border-white/5 flex items-center px-6 gap-4 bg-[#0A0A12]">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/30" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/30" />
                    <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/30" />
                  </div>
                  <div className="ml-4 px-4 py-1.5 h-8 bg-[#000000] rounded-lg flex items-center gap-2 text-[11px] text-zinc-500 font-mono border border-white/10 w-96 shadow-inner">
                    <Globe size={10} className="text-indigo-500" />
                    <span className="opacity-50">https://</span>
                    <span className="text-zinc-300">app.personalizedm.ai</span>
                    <span className="opacity-50">/dashboard/generate</span>
                  </div>
                </div>
                {/* Mock UI Body */}
                <div className="flex h-full bg-[#050510]">
                  {/* Sidebar */}
                  <div className="w-64 border-r border-white/5 p-4 space-y-1 hidden md:block bg-[#0A0A12]/50">
                    <div className="px-3 py-3 text-[10px] font-bold text-zinc-600 uppercase tracking-widest mb-2">Workspace</div>

                    <div className="flex items-center gap-3 px-3 py-2 bg-indigo-500/10 text-indigo-400 rounded-lg border border-indigo-500/10 cursor-default">
                      <Target size={14} /> <span className="text-sm font-medium">Generator</span>
                    </div>
                    <div className="flex items-center gap-3 px-3 py-2 text-zinc-400 hover:bg-white/5 rounded-lg transition-colors cursor-default">
                      <Mail size={14} /> <span className="text-sm font-medium">Templates</span>
                    </div>
                    <div className="flex items-center gap-3 px-3 py-2 text-zinc-400 hover:bg-white/5 rounded-lg transition-colors cursor-default">
                      <BarChart3 size={14} /> <span className="text-sm font-medium">History</span>
                    </div>
                    <div className="px-3 py-3 text-[10px] font-bold text-zinc-600 uppercase tracking-widest mt-6 mb-2">Account</div>
                    <div className="flex items-center gap-3 px-3 py-2 text-zinc-400 hover:bg-white/5 rounded-lg transition-colors cursor-default">
                      <div className="w-4 h-4 rounded-full bg-gradient-to-tr from-orange-400 to-pink-500" /> <span className="text-sm font-medium gap-2 flex items-center">Credits <span className="text-[10px] bg-white/10 px-1.5 py-0.5 rounded text-white">24</span></span>
                    </div>
                  </div>

                  {/* Main Content */}
                  <div className="flex-1 p-8 overflow-hidden relative">
                    <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />

                    <div className="flex items-center justify-between mb-8">
                      <div>
                        <h4 className="text-lg font-semibold text-white mb-1">Generated Output</h4>
                        <p className="text-xs text-zinc-500">Based on analysis of 12 recent posts</p>
                      </div>
                      <div className="flex gap-2">
                        <div className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-xs text-white hover:bg-white/10 transition-colors cursor-default">Copy All</div>
                        <div className="px-3 py-1.5 bg-indigo-500 text-white rounded-lg text-xs font-medium hover:bg-indigo-600 transition-colors shadow-lg shadow-indigo-500/20 cursor-default">Save to CRM</div>
                      </div>
                    </div>

                    {/* Main Card */}
                    <div className="h-48 w-full bg-gradient-to-br from-indigo-900/10 to-purple-900/5 rounded-xl border border-white/5 mb-6 p-6 relative overflow-hidden group/card hover:border-indigo-500/20 transition-colors">
                      <div className="absolute top-0 right-0 p-4 opacity-50 group-hover/card:opacity-100 transition-opacity">
                        <div className="flex gap-1">
                          <Star size={12} className="text-yellow-500 fill-yellow-500" />
                          <Star size={12} className="text-yellow-500 fill-yellow-500" />
                          <Star size={12} className="text-yellow-500 fill-yellow-500" />
                          <Star size={12} className="text-yellow-500 fill-yellow-500" />
                          <Star size={12} className="text-yellow-500 fill-yellow-500" />
                        </div>
                      </div>
                      <div className="flex items-center gap-2 mb-4">
                        <div className="px-2 py-0.5 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-[10px] font-mono uppercase tracking-wide">
                          High Conversion
                        </div>
                        <span className="text-zinc-500 text-xs">· Strategy: Common Ground</span>
                      </div>
                      <p className="text-zinc-300 text-sm leading-7 font-light">
                        "Hey <span className="bg-indigo-500/20 text-indigo-300 px-1 rounded">Alex</span>, just caught your deep dive on vertical scaling—couldn't agree more about the database bottlenecks being the silent killer of growth. We actually solved a very similar latency issue for <span className="text-white font-medium">TechCorp</span> last week by implementing..."
                      </p>
                      <div className="absolute bottom-4 left-6 flex gap-3 text-xs text-zinc-500">
                        <span>Word count: 42</span>
                        <span>Tone: Professional</span>
                      </div>
                    </div>

                    <div className="mb-4 flex items-center justify-between mt-8">
                      <h5 className="text-xs font-medium text-zinc-400 uppercase tracking-widest">Recent Activity</h5>
                    </div>

                    <div className="space-y-3">
                      {[
                        { name: "Sarah Chen", role: "VP Engineering", company: "DataFlow", match: "98%", time: "2m ago" },
                        { name: "Mike Ross", role: "Head of Sales", company: "Pipeline", match: "94%", time: "15m ago" }
                      ].map((lead, i) => (
                        <div key={i} className="h-14 w-full bg-white/[0.02] rounded-lg border border-white/5 flex items-center px-4 gap-4 hover:bg-white/[0.04] transition-colors cursor-default group/item">
                          <div className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center text-[10px] font-bold border border-white/5 group-hover/item:border-white/20 transition-colors">
                            {lead.name.charAt(0)}
                          </div>
                          <div>
                            <div className="text-xs font-medium text-white">{lead.name}</div>
                            <div className="text-[10px] text-zinc-500">{lead.role} @ {lead.company}</div>
                          </div>
                          <div className="ml-auto flex items-center gap-3">
                            <span className="text-[10px] text-zinc-600">{lead.time}</span>
                            <div className="px-2 py-0.5 bg-green-900/20 text-green-400 text-[10px] rounded border border-green-500/20 font-mono">{lead.match}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PRICING */}
        <section id="pricing" className="py-32 relative overflow-hidden">

          {/* Nebula Background for Pricing Section */}
          <div className="absolute inset-0 z-0 pointer-events-none">
            <img
              src="/images/backgrounds/background-nebula.jpg"
              alt="Nebula Background"
              className="w-full h-full object-cover opacity-60"
            />
            <div className="absolute inset-0 bg-black/40" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black" />
          </div>

          <div className="container px-4 mx-auto max-w-7xl relative z-10">
            <h2 className="text-3xl md:text-5xl font-bold text-center mb-6 text-white text-transparent bg-clip-text bg-gradient-to-r from-white to-zinc-500">
              Pricing built for <span className="text-indigo-400">Founders</span>
            </h2>
            <p className="text-zinc-500 text-center mb-16 max-w-lg mx-auto text-lg">
              Start with the Founder plan. Scale when you're ready.
              <br />
              <span className="text-indigo-400 font-medium text-sm">30-Day Money Back Guarantee. No questions asked.</span>
            </p>

            <div className="grid md:grid-cols-3 gap-8 items-stretch pt-4">

              {/* FOUNDER PLAN (MVP Target) */}
              <PremiumCard glowColor="#6366F1" className="scale-105 shadow-[0_0_60px_-15px_rgba(99,102,241,0.3)] z-10 border-indigo-500/30">
                <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-indigo-500 to-transparent shadow-[0_0_20px_2px_#6366f1]" />

                <div className="p-8 h-full flex flex-col relative bg-[#0A0A12]/80 backdrop-blur-xl">
                  <div className="mb-8">
                    <div className="flex justify-between items-start mb-4">
                      <div className="bg-indigo-500/10 text-indigo-400 text-[10px] font-bold uppercase tracking-widest py-1 px-3 rounded-full border border-indigo-500/20">
                        Top Pick for Founders
                      </div>
                    </div>

                    <h3 className="text-white font-bold tracking-wide text-2xl">Founder</h3>
                    <p className="text-zinc-400 text-sm mt-1 mb-6">Solo Founders & VP Sales</p>

                    <div className="flex items-baseline gap-1">
                      <span className="text-5xl font-bold text-white">$299</span>
                      <span className="text-zinc-500 font-light">/ year</span>
                    </div>
                    <p className="text-emerald-400 text-xs mt-2 font-medium flex items-center gap-1">
                      <Shield size={12} /> 100% Risk-Free Guarantee
                    </p>
                  </div>

                  <div className="space-y-4 mb-10 flex-1">
                    {[
                      "~100 Active Deals (Scale Limit)",
                      "HubSpot Integration",
                      "Deal Health Analysis",
                      "Last 6 Months History",
                      "Daily Email Digest",
                      "Standard Email Support"
                    ].map((feature, i) => (
                      <div key={i} className="flex items-start gap-3 text-sm text-zinc-300">
                        <div className="w-5 h-5 rounded-full bg-indigo-500/10 flex items-center justify-center text-indigo-400 shrink-0 mt-0.5"><Check size={12} /></div>
                        {feature}
                      </div>
                    ))}
                  </div>

                  <Button
                    onClick={() => initiateCheckout('founder_annual')}
                    disabled={paymentLoading}
                    className="w-full h-14 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold tracking-wide transition-all shadow-lg shadow-indigo-500/25"
                  >
                    {paymentLoading ? 'Processing...' : 'Get Founder Access'}
                  </Button>
                  <p className="text-center text-[10px] text-zinc-600 mt-4">
                    Billed annually. Cancel anytime.
                  </p>
                </div>
              </PremiumCard>

              {/* TEAM PLAN (Disabled) */}
              <PremiumCard glowColor="#A855F7" className="p-1 opacity-80 hover:opacity-100 transition-opacity">
                <div className="p-8 h-full flex flex-col relative bg-[#0A0A12]/50">
                  <div className="mb-8">
                    <h3 className="text-white font-bold tracking-wide text-2xl">Team</h3>
                    <p className="text-zinc-500 text-sm mt-1 mb-6">Revenue Teams (5+ Reps)</p>

                    <div className="flex items-baseline gap-1 grayscale opacity-70">
                      <span className="text-5xl font-bold text-white">$999</span>
                      <span className="text-zinc-500 font-light">/ year</span>
                    </div>
                  </div>

                  <div className="space-y-4 mb-10 flex-1 opacity-70 grayscale">
                    {[
                      "Unlimited Active Deals",
                      "HubSpot + Slack Integration",
                      "Everything in Founder",
                      "Real-time Slack Alerts",
                      "Churn Risk Analysis",
                      "Unlimited History"
                    ].map((feature, i) => (
                      <div key={i} className="flex items-start gap-3 text-sm text-zinc-400">
                        <div className="w-5 h-5 rounded-full bg-zinc-800 flex items-center justify-center text-zinc-500 shrink-0 mt-0.5"><Check size={12} /></div>
                        {feature}
                      </div>
                    ))}
                  </div>

                  <Button
                    disabled
                    variant="outline"
                    className="w-full h-14 rounded-xl border-white/10 bg-transparent text-zinc-500 cursor-not-allowed font-medium"
                  >
                    Coming Soon
                  </Button>
                </div>
              </PremiumCard>

              {/* ENTERPRISE (Contact Sales) */}
              <PremiumCard glowColor="#E2E8F0" className="p-1 opacity-80 hover:opacity-100 transition-opacity">
                <div className="p-8 h-full flex flex-col relative bg-[#0A0A12]/50">
                  <div className="mb-8">
                    <h3 className="text-white font-bold tracking-wide text-2xl">Enterprise</h3>
                    <p className="text-zinc-500 text-sm mt-1 mb-6">Multi-Org & Series B+</p>

                    <div className="flex items-baseline gap-1">
                      <span className="text-4xl font-bold text-white">Custom</span>
                    </div>
                  </div>

                  <div className="space-y-4 mb-10 flex-1">
                    {[
                      "Unlimited Everything",
                      "Multi-CRM (Salesforce)",
                      "Custom Webhooks",
                      "Dedicated Success Manager",
                      "Full Suite Analytics",
                      "SLA & Priority Support"
                    ].map((feature, i) => (
                      <div key={i} className="flex items-start gap-3 text-sm text-zinc-300">
                        <div className="w-5 h-5 rounded-full bg-white/10 flex items-center justify-center text-white shrink-0 mt-0.5"><Check size={12} /></div>
                        {feature}
                      </div>
                    ))}
                  </div>

                  <Link href="mailto:sales@decisionos.ai">
                    <Button
                      variant="ghost"
                      className="w-full h-14 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-white font-medium"
                    >
                      Contact Sales
                    </Button>
                  </Link>
                </div>
              </PremiumCard>

            </div>
          </div>
        </section>

      </main>

      <footer className="py-12 border-t border-white/5 text-center text-zinc-600 text-sm bg-black relative z-10">
        <div className="flex items-center justify-center gap-6 mb-8">
          <Globe size={16} />
          <Shield size={16} />
          <Cpu size={16} />
        </div>
        <p>© 2024 PersonalizeDM.ai. Designed for the Future.</p>
      </footer>
    </div>
  );
}

export default function Home() {
  return (
    <Suspense fallback={<div />}>
      <HomeContent />
    </Suspense>
  );
}
