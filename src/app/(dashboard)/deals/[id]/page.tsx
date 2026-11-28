'use client';

import { useDealHealth } from "@/hooks/useDeals";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { HealthSignals } from "@/components/dashboard/HealthSignals";
import { RecommendationCard } from "@/components/dashboard/RecommendationCard";

export default function DealDetailPage() {
    const params = useParams();
    const router = useRouter();
    const dealId = params.id as string;
    const { data: deal, isLoading, isError } = useDealHealth(dealId);

    if (isLoading) {
        return (
            <div className="max-w-5xl mx-auto space-y-6">
                <Skeleton className="h-8 w-32" />
                <div className="grid gap-6 md:grid-cols-2">
                    <Skeleton className="h-64" />
                    <Skeleton className="h-64" />
                </div>
            </div>
        );
    }

    if (isError || !deal) {
        return <div>Error loading deal details.</div>;
    }

    return (
        <div className="max-w-5xl mx-auto space-y-8 pb-20">
            {/* Header */}
            <div className="space-y-4">
                <Button variant="ghost" className="pl-0 hover:bg-transparent hover:text-primary" onClick={() => router.back()}>
                    <ArrowLeft className="mr-2 h-4 w-4" /> Back to Dashboard
                </Button>

                <div className="flex items-start justify-between">
                    <div>
                        <h1 className="text-3xl font-bold">{deal.deal_name}</h1>
                        <div className="flex items-center gap-2 mt-2 text-muted-foreground">
                            <span>{new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(deal.deal_value)}</span>
                            <span>•</span>
                            <span>{deal.deal_stage}</span>
                        </div>
                    </div>

                    <div className="flex flex-col items-end gap-2">
                        <Badge
                            variant={deal.health_score === 'at-risk' ? "destructive" : "secondary"}
                            className="text-sm px-3 py-1 uppercase"
                        >
                            {deal.health_score.replace('-', ' ')}
                        </Badge>
                        <div className="text-xs text-muted-foreground">
                            Analyzed: {new Date(deal.analyzed_at).toLocaleDateString()}
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content Grid */}
            <div className="grid gap-8 md:grid-cols-3">
                {/* Left Col: Analysis */}
                <div className="md:col-span-2 space-y-8">
                    <RecommendationCard
                        action={deal.recommended_action}
                        summary={deal.summary}
                        confidence={deal.confidence}
                    />
                    <HealthSignals signals={deal.signals} />
                </div>

                {/* Right Col: Metadata / Actions */}
                <div className="space-y-6">
                    <div className="p-6 rounded-lg border bg-card">
                        <h3 className="font-semibold mb-4">Actions</h3>
                        <Button className="w-full" variant="outline" asChild>
                            <a href={`https://app.hubspot.com/contacts/${process.env.NEXT_PUBLIC_HUBSPOT_PORTAL_ID || 'PORTAL_ID'}/deal/${deal.deal_id}`} target="_blank" rel="noopener noreferrer">
                                Open in HubSpot <ExternalLink className="ml-2 h-4 w-4" />
                            </a>
                        </Button>
                    </div>

                    {/* Future: Activity Timeline */}
                    {/* <ActivityChart /> */}
                </div>
            </div>
        </div>
    );
}
