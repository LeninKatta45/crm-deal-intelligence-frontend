'use client';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useDashboardSummary } from "@/hooks/useDeals";

export function StatsGrid() {
    const { data, isLoading } = useDashboardSummary();

    if (isLoading) {
        return (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {[1, 2, 3, 4].map((i) => (
                    <Skeleton key={i} className="h-[120px] rounded-xl" />
                ))}
            </div>
        );
    }

    // Fallback if data is null (e.g. error or empty)
    const stats = data || {
        total_deals: 0,
        at_risk: 0,
        needs_attention: 0,
        healthy: 0,
        total_value: 0
    };

    const statItems = [
        {
            title: "Total Deals",
            value: stats.total_deals,
            desc: "All active deals",
            color: "text-foreground",
        },
        {
            title: "At Risk",
            value: stats.at_risk,
            desc: "Requires immediate action",
            color: "text-red-500",
        },
        {
            title: "Needs Attention",
            value: stats.needs_attention,
            desc: "Monitor closely",
            color: "text-yellow-500",
        },
        {
            title: "Pipeline Value",
            value: new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(stats.total_value),
            desc: "Total value analyzed",
            color: "text-green-500",
        },
    ];

    return (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {statItems.map((item) => (
                <Card key={item.title}>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">
                            {item.title}
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className={`text-2xl font-bold ${item.color}`}>{item.value}</div>
                        <p className="text-xs text-muted-foreground">
                            {item.desc}
                        </p>
                    </CardContent>
                </Card>
            ))}
        </div>
    );
}
