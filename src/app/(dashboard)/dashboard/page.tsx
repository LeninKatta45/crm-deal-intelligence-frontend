'use client';

import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { StatsGrid } from "@/components/dashboard/StatsGrid";
import { PriorityDealsList } from "@/components/dashboard/PriorityDealsList";
import { useHubSpotStatus } from "@/hooks/useDeals";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { integrationService } from "@/lib/services/api-service";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function DashboardPage() {
    const { data: status, isLoading } = useHubSpotStatus();
    const [connectUrl, setConnectUrl] = useState('');
    const router = useRouter();

    useEffect(() => {
        // Fetch connect URL on mount just in case
        integrationService.getHubSpotConnectUrl().then(setConnectUrl);
    }, []);

    if (isLoading) {
        return <div className="p-8">Loading dashboard...</div>;
    }

    // If not connected, show Setup State
    if (status?.status !== 'active') {
        return (
            <div className="max-w-4xl mx-auto py-20">
                <Card className="border-dashed">
                    <CardContent className="flex flex-col items-center justify-center py-16 text-center space-y-6">
                        <div className="h-20 w-20 bg-orange-500/10 rounded-full flex items-center justify-center">
                            <img src="https://www.vectorlogo.zone/logos/hubspot/hubspot-icon.svg" alt="HubSpot" className="h-10 w-10" />
                        </div>
                        <div>
                            <h2 className="text-2xl font-bold">Connect HubSpot to Get Started</h2>
                            <p className="text-muted-foreground max-w-md mt-2">
                                DecisionOS analyzes your deals to surface revenue risk. Connect your CRM to verify the intelligence engine.
                            </p>
                        </div>
                        <Button size="lg" className="bg-[#ff7a59] hover:bg-[#ff7a59]/90" onClick={() => window.location.href = connectUrl}>
                            Connect HubSpot
                        </Button>
                    </CardContent>
                </Card>
            </div>
        );
    }

    return (
        <>
            <DashboardHeader />
            <StatsGrid />
            <div className="space-y-4">
                <PriorityDealsList />
            </div>
        </>
    );
}
