'use client';

import { Button } from "@/components/ui/button";
import { useHubSpotStatus, useSyncHubSpot } from "@/hooks/useDeals";
import { Loader2, RefreshCw, CheckCircle, XCircle } from "lucide-react";
import { toast } from "sonner";

export function DashboardHeader() {
    const { data: status, isLoading } = useHubSpotStatus();
    const syncMutation = useSyncHubSpot();

    const handleSync = () => {
        toast.promise(syncMutation.mutateAsync(), {
            loading: 'Syncing with HubSpot...',
            success: 'Sync complete!',
            error: 'Failed to sync.',
        });
    };

    return (
        <div className="flex items-center justify-between space-y-2">
            <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
            <div className="flex items-center space-x-2">
                {/* Status Indicator */}
                {isLoading ? (
                    <SkeletonLoader />
                ) : status?.status === 'active' ? (
                    <div className="flex items-center space-x-2 text-sm text-green-500 bg-green-500/10 px-3 py-1 rounded-full">
                        <CheckCircle className="h-4 w-4" />
                        <span>HubSpot Connected</span>
                    </div>
                ) : (
                    <div className="flex items-center space-x-2 text-sm text-red-500 bg-red-500/10 px-3 py-1 rounded-full">
                        <XCircle className="h-4 w-4" />
                        <span>Not Connected</span>
                    </div>
                )}

                <Button
                    onClick={handleSync}
                    disabled={syncMutation.isPending || status?.status !== 'active'}
                    variant="outline"
                >
                    {syncMutation.isPending ? (
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    ) : (
                        <RefreshCw className="mr-2 h-4 w-4" />
                    )}
                    Sync Now
                </Button>
            </div>
        </div>
    );
}

function SkeletonLoader() {
    return <div className="h-8 w-32 bg-muted rounded animate-pulse" />
}
