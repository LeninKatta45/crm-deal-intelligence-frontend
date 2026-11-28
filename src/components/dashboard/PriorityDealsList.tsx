'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useDeals, useRunAnalysis } from "@/hooks/useDeals";
import { RefreshCw } from "lucide-react";
import Link from "next/link";
import { ArrowRight, CheckCircle, BrainCircuit, MessageSquare, ShieldCheck, ChevronDown, ChevronUp } from "lucide-react";
import { Deal } from "@/lib/services/api-service";
import { cn } from "@/lib/utils";

export function PriorityDealsList() {
    const { data: response, isLoading } = useDeals();
    const runAnalysis = useRunAnalysis();

    if (isLoading) {
        return (
            <Card className="col-span-4 lg:col-span-3 border-none shadow-sm h-full">
                <CardHeader>
                    <Skeleton className="h-8 w-[200px]" />
                </CardHeader>
                <CardContent className="space-y-4">
                    {[1, 2, 3].map((i) => (
                        <Skeleton key={i} className="h-48 w-full rounded-xl" />
                    ))}
                </CardContent>
            </Card>
        );
    }

    // Extract from new response structure
    const deals = response?.deals || [];
    const globalInsight = response?.global_insight;
    const safeToIgnoreInsight = response?.safe_to_ignore_insight;
    const summary = response?.summary;

    // Separate active deals from terminal (closed) deals
    const activeDeals = deals.filter(d => !d.is_terminal);
    const terminalDeals = deals.filter(d => d.is_terminal);

    // Sort active: At-Risk > Needs Attention > Healthy
    const sortedActiveDeals = activeDeals.slice(0, 50).sort((a, b) => {
        const order = { 'at-risk': 0, 'needs-attention': 1, 'healthy': 2 };
        return (order[a.health_score] || 2) - (order[b.health_score] || 2);
    });

    return (
        <div className="space-y-6">
            {/* Global Insight Banner - THE comparative insight */}
            {globalInsight && (
                <div className="bg-gradient-to-r from-indigo-500/10 via-purple-500/10 to-pink-500/10 border border-indigo-500/20 rounded-xl p-4">
                    <div className="flex items-start gap-3">
                        <BrainCircuit className="h-5 w-5 text-indigo-500 shrink-0 mt-0.5" />
                        <div>
                            <p className="text-sm font-medium text-foreground" dangerouslySetInnerHTML={{ __html: globalInsight.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
                        </div>
                    </div>
                </div>
            )}

            {/* Safe to Ignore Insight - Permission to wait */}
            {safeToIgnoreInsight && (
                <div className="bg-gradient-to-r from-emerald-500/5 to-green-500/10 border border-emerald-500/20 rounded-xl p-4">
                    <div className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 text-emerald-500 shrink-0 mt-0.5" />
                        <div>
                            <p className="text-sm text-foreground" dangerouslySetInnerHTML={{ __html: safeToIgnoreInsight.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
                        </div>
                    </div>
                </div>
            )}

            {/* Urgency Summary */}
            {summary && (
                <div className="flex items-center gap-3 flex-wrap">
                    <Badge variant="destructive" className="text-xs">
                        🔥 {summary.urgent_now} urgent
                    </Badge>
                    <Badge variant="secondary" className="text-xs">
                        ⏰ {summary.action_this_week} this week
                    </Badge>
                    <Badge variant="outline" className="text-xs">
                        ✅ {summary.safe_to_wait} safe to wait
                    </Badge>
                </div>
            )}

            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-xl font-bold tracking-tight">Intelligence Feed</h2>
                    <p className="text-muted-foreground text-sm">AI-driven insights for your active pipeline</p>
                </div>
                <Button
                    onClick={() => runAnalysis.mutate()}
                    disabled={runAnalysis.isPending}
                    variant="outline"
                    size="sm"
                    className="gap-2"
                >
                    <RefreshCw className={cn("h-4 w-4", runAnalysis.isPending && "animate-spin")} />
                    {runAnalysis.isPending ? "Analyzing..." : "Run Analysis"}
                </Button>
            </div>

            {sortedActiveDeals.length === 0 && (
                <div className="text-center text-muted-foreground py-12 bg-muted/30 rounded-xl border border-dashed">
                    <CheckCircle className="h-10 w-10 mx-auto mb-3 text-green-500/50" />
                    <p>No active deals require attention. You're on top of it! 🎉</p>
                </div>
            )}

            {/* Active Deals Grid */}
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                {sortedActiveDeals.map((deal) => (
                    <PriorityDealCard key={deal.deal_id} deal={deal} />
                ))}
            </div>

            {/* Collapsed Terminal Deals */}
            {terminalDeals.length > 0 && (
                <details className="group">
                    <summary className="cursor-pointer text-sm text-muted-foreground hover:text-foreground flex items-center gap-2">
                        <ChevronDown className="h-4 w-4 group-open:rotate-180 transition-transform" />
                        {terminalDeals.length} closed deals (no action needed)
                    </summary>
                    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3 mt-4 opacity-60">
                        {terminalDeals.map((deal) => (
                            <PriorityDealCard key={deal.deal_id} deal={deal} />
                        ))}
                    </div>
                </details>
            )}
        </div>
    );
}


function PriorityDealCard({ deal }: { deal: Deal }) {
    const [isOpen, setIsOpen] = useState(false);

    // Use founder_action if available, fall back to recommended_action
    const heroAction = deal.founder_action || deal.recommended_action;
    const whyNow = deal.why_now || "";
    const whatChanged = deal.what_changed || "";
    const verdict = deal.decision_verdict || "";

    return (
        <Card className="overflow-hidden border-l-4 transition-all hover:shadow-md h-full flex flex-col"
            style={{
                borderLeftColor: deal.health_score === 'at-risk' ? '#ef4444' :
                    deal.health_score === 'needs-attention' ? '#f59e0b' : '#22c55e'
            }}>
            <div className="p-5 flex flex-col flex-1">
                {/* Header Row */}
                <div className="flex items-start justify-between mb-3">
                    <div className="space-y-1">
                        <div className="flex items-center gap-2">
                            <h3 className="font-semibold text-base hover:underline decoration-muted-foreground/30 line-clamp-1">
                                <Link href={`/deals/${deal.deal_id}`}>{deal.deal_name}</Link>
                            </h3>
                        </div>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground font-medium flex-wrap">
                            <Badge variant="outline" className="text-[9px] tracking-wider font-mono">
                                {deal.deal_stage}
                            </Badge>
                            <span>{new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(deal.deal_value)}</span>
                            <span className="text-muted-foreground/30">•</span>
                            <span className={cn("flex items-center gap-1", deal.confidence === "High" ? "text-green-600" : deal.confidence === "Low" ? "text-red-500" : "text-amber-600")}>
                                <ShieldCheck className="h-3 w-3" /> {deal.confidence}
                            </span>
                            {/* Deal Lens - unique differentiator */}
                            {deal.deal_lens && (
                                <>
                                    <span className="text-muted-foreground/30">•</span>
                                    <Badge
                                        variant="secondary"
                                        className={cn(
                                            "text-[9px]",
                                            deal.deal_lens === "Speed" && "bg-red-100 text-red-700",
                                            deal.deal_lens === "Confirmation" && "bg-blue-100 text-blue-700",
                                            deal.deal_lens === "Momentum" && "bg-green-100 text-green-700",
                                            deal.deal_lens === "Acceleration" && "bg-orange-100 text-orange-700",
                                            deal.deal_lens === "Discovery" && "bg-purple-100 text-purple-700",
                                            deal.deal_lens === "Monitor" && "bg-gray-100 text-gray-700",
                                        )}
                                        title={deal.lens_description}
                                    >
                                        {deal.deal_lens}
                                    </Badge>
                                </>
                            )}
                        </div>
                    </div>
                    <Button asChild size="sm" variant="ghost" className="h-7 w-7 p-0 rounded-full shrink-0">
                        <Link href={`/deals/${deal.deal_id}`}>
                            <ArrowRight className="h-4 w-4 text-muted-foreground" />
                        </Link>
                    </Button>
                </div>

                {/* 🔑 FOUNDER ACTION (Hero) */}
                <div className="bg-gradient-to-r from-primary/5 to-primary/10 p-3 rounded-lg border border-primary/20 mb-3">
                    <div className="flex gap-2 items-start">
                        <span className="text-primary text-sm mt-0.5">🔑</span>
                        <p className="text-sm font-medium leading-relaxed text-foreground">
                            {heroAction}
                        </p>
                    </div>
                </div>

                {/* 🧠 WHY NOW */}
                {whyNow && (
                    <div className="mb-3">
                        <p className="text-[10px] uppercase font-bold text-muted-foreground/70 tracking-wider flex items-center gap-1 mb-1">
                            <span>🧠</span> Why This Matters Now
                        </p>
                        <p className="text-xs text-muted-foreground leading-relaxed">
                            {whyNow}
                        </p>
                    </div>
                )}

                {/* 📊 WHAT CHANGED */}
                {whatChanged && (
                    <div className="mb-3">
                        <p className="text-[10px] uppercase font-bold text-muted-foreground/70 tracking-wider flex items-center gap-1 mb-1">
                            <span>📊</span> What Changed
                        </p>
                        <p className="text-xs text-muted-foreground leading-relaxed">
                            {whatChanged}
                        </p>
                    </div>
                )}

                {/* Effort & Impact Badges */}
                <div className="flex items-center gap-2 mb-3 flex-wrap">
                    {deal.recommended_effort && (
                        <Badge variant="secondary" className="text-[9px]">
                            ⏱️ {deal.recommended_effort}
                        </Badge>
                    )}
                    {deal.expected_impact && (
                        <Badge variant={deal.expected_impact === "High" ? "default" : "secondary"} className="text-[9px]">
                            📈 {deal.expected_impact} Impact
                        </Badge>
                    )}
                    {/* Use compressed_urgency for smarter display */}
                    {(deal.compressed_urgency || deal.urgency) && (
                        <Badge
                            variant={
                                deal.compressed_urgency?.includes("48 hours") ? "destructive" :
                                    deal.compressed_urgency?.includes("Safe") ? "outline" : "secondary"
                            }
                            className="text-[9px]"
                        >
                            ⏰ {deal.compressed_urgency || deal.urgency}
                        </Badge>
                    )}
                </div>

                {/* Expandable Section */}
                <div
                    className="flex items-center justify-between text-xs text-muted-foreground cursor-pointer hover:text-primary transition-colors py-1 border-t border-muted/30 mt-auto"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    <span className="font-medium">View Talking Points & Verdict</span>
                    {isOpen ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
                </div>

                {/* Collapsible Details */}
                {isOpen && (
                    <div className="pt-3 pb-1 animate-in fade-in slide-in-from-top-1 duration-200 space-y-3">
                        {/* 🎯 Talking Points */}
                        {deal.talking_points && deal.talking_points.length > 0 && (
                            <div className="space-y-2">
                                <p className="text-[10px] uppercase font-bold text-muted-foreground/70 tracking-wider flex items-center gap-1">
                                    <MessageSquare className="h-3 w-3" /> Talking Points
                                </p>
                                <ul className="space-y-1">
                                    {deal.talking_points.slice(0, 3).map((tp, idx) => (
                                        <li key={idx} className="text-xs text-foreground/90 bg-muted/30 p-2 rounded-md border border-muted/50 leading-snug">
                                            "{tp}"
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        {/* 🚦 Decision Verdict */}
                        {verdict && (
                            <div className="bg-muted/20 p-3 rounded-lg border border-muted/30">
                                <p className="text-[10px] uppercase font-bold text-muted-foreground/70 tracking-wider flex items-center gap-1 mb-1">
                                    <span>🚦</span> Verdict
                                </p>
                                <p className="text-xs text-foreground/80 leading-relaxed italic">
                                    {verdict}
                                </p>
                            </div>
                        )}

                        {/* Confidence Justification */}
                        {deal.confidence_justification && (
                            <p className="text-[10px] text-muted-foreground italic">
                                Confidence: {deal.confidence_justification}
                            </p>
                        )}
                    </div>
                )}
            </div>
        </Card>
    );
}
