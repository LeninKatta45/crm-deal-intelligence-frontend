import api from '@/lib/api';

export interface Deal {
    deal_id: string;
    deal_name: string;
    deal_value: number;
    deal_stage: string;
    health_score: "at-risk" | "needs-attention" | "healthy";
    priority: "high" | "medium" | "low";
    signals: {
        type: string;
        severity: "high" | "medium" | "low";
        evidence: string;
    }[];
    // Legacy fields (for backward compatibility)
    summary: string;
    recommended_action: string;
    reasoning?: string[];
    // Founder-grade fields
    founder_action: string;
    why_now: string;
    what_changed: string;
    decision_verdict: string;
    confidence: "High" | "Medium" | "Low";
    confidence_justification: string;
    urgency: "48 hours" | "this week" | "this month";
    talking_points: string[];
    recommended_effort: "15 min" | "30-45 min" | "1+ hour";
    expected_impact: "High" | "Medium" | "Low";
    analyzed_at: string;
    // Compressed urgency (post-processed)
    compressed_urgency?: string;
    is_terminal?: boolean;
    // Deal lens for differentiation
    deal_lens?: "Speed" | "Confirmation" | "Momentum" | "Acceleration" | "Discovery" | "Monitor" | "Attention" | "Complete";
    lens_description?: string;
}

// New: Response structure from /api/v1/deals
export interface DealsResponse {
    deals: Deal[];
    global_insight: string | null;
    safe_to_ignore_insight: string | null;  // NEW: "Despite $48k, X can wait..."
    summary: {
        total_analyzed: number;
        urgent_now: number;
        action_this_week: number;
        safe_to_wait: number;
    };
}

export interface DashboardSummary {
    total_deals: number;
    at_risk: number;
    needs_attention: number;
    healthy: number;
    total_value: number;
}

export const dealsService = {
    // Get all deals with health scores, global insight, and urgency summary
    async getDeals(): Promise<DealsResponse> {
        const response = await api.get<DealsResponse>('/api/v1/deals');
        return response.data;
    },

    // Get detailed health analysis for one deal
    async getDealHealth(dealId: string) {
        const response = await api.get<Deal>(`/api/v1/deals/${dealId}/health`);
        return response.data;
    },

    // Get dashboard summary stats
    async getDashboardSummary() {
        const response = await api.get<DashboardSummary>('/api/v1/dashboard/summary');
        return response.data;
    },

    // Run AI analysis on all deals
    async analyzeAllDeals() {
        const response = await api.post<{
            status: string;
            total_deals: number;
            success: number;
            failed: number;
        }>('/api/v1/deals/analyze-all');
        return response.data;
    },
};

export interface HubSpotStatus {
    integration_type: string;
    status: "active" | "inactive";
    last_sync_at: string | null;
    deals_synced: number;
}

export const integrationService = {
    // Check HubSpot connection status
    async getHubSpotStatus() {
        const response = await api.get<HubSpotStatus>('/api/v1/integrations/hubspot/status');
        return response.data;
    },

    // Get HubSpot OAuth URL (Constructed or fetched)
    // Check if we have an endpoint for this, usually backend logic
    async getHubSpotConnectUrl() {
        // Fetch the secure, user-state-encoded auth URL from backend
        const response = await api.get<{ url: string }>('/api/v1/integrations/hubspot/install');
        return response.data.url;
    },

    // Trigger manual sync
    async syncHubSpot() {
        const response = await api.post('/api/v1/integrations/hubspot/sync');
        return response.data;
    },
};
