import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { dealsService, integrationService } from '@/lib/services/api-service';

export function useDeals() {
    return useQuery({
        queryKey: ['deals'],
        queryFn: dealsService.getDeals,
        refetchInterval: 30000, // Refresh every 30 seconds
        retry: 1,
    });
}

export function useDealHealth(dealId: string) {
    return useQuery({
        queryKey: ['deal-health', dealId],
        queryFn: () => dealsService.getDealHealth(dealId),
        enabled: !!dealId,
    });
}

export function useDashboardSummary() {
    return useQuery({
        queryKey: ['dashboard-summary'],
        queryFn: dealsService.getDashboardSummary,
    });
}

export function useHubSpotStatus() {
    return useQuery({
        queryKey: ['hubspot-status'],
        queryFn: integrationService.getHubSpotStatus,
    });
}

export function useSyncHubSpot() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: integrationService.syncHubSpot,
        onSuccess: () => {
            // Invalidate relevant queries to trigger refetch
            queryClient.invalidateQueries({ queryKey: ['deals'] });
            queryClient.invalidateQueries({ queryKey: ['dashboard-summary'] });
            queryClient.invalidateQueries({ queryKey: ['hubspot-status'] });
        },
    });
}

// NEW: Run AI analysis on all deals
export function useRunAnalysis() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: dealsService.analyzeAllDeals,
        onSuccess: () => {
            // Invalidate deals to show fresh analysis
            queryClient.invalidateQueries({ queryKey: ['deals'] });
            queryClient.invalidateQueries({ queryKey: ['dashboard-summary'] });
        },
    });
}
