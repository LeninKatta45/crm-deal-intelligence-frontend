'use client';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle, AlertCircle, Info } from "lucide-react";

interface Signal {
    type: string;
    severity: "high" | "medium" | "low";
    evidence: string;
}

export function HealthSignals({ signals }: { signals: Signal[] }) {
    if (!signals || signals.length === 0) {
        return (
            <Card>
                <CardHeader><CardTitle>Health Signals</CardTitle></CardHeader>
                <CardContent><p className="text-muted-foreground">No negative signals detected. This deal looks healthy!</p></CardContent>
            </Card>
        );
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle>Health Signals</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                {signals.map((signal, idx) => (
                    <div key={idx} className={`p-4 rounded-lg border ${getSeverityStyles(signal.severity)}`}>
                        <div className="flex items-start gap-3">
                            {getSeverityIcon(signal.severity)}
                            <div>
                                <h4 className="font-semibold uppercase text-xs tracking-wider mb-1">{signal.type.replace('_', ' ')}</h4>
                                <p className="text-sm opacity-90">{signal.evidence}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </CardContent>
        </Card>
    );
}

function getSeverityStyles(severity: string) {
    switch (severity) {
        case 'high': return 'bg-red-500/10 border-red-500/20 text-red-500';
        case 'medium': return 'bg-yellow-500/10 border-yellow-500/20 text-yellow-500';
        default: return 'bg-blue-500/10 border-blue-500/20 text-blue-500';
    }
}

function getSeverityIcon(severity: string) {
    switch (severity) {
        case 'high': return <AlertTriangle className="h-5 w-5 mt-0.5" />;
        case 'medium': return <AlertCircle className="h-5 w-5 mt-0.5" />;
        default: return <Info className="h-5 w-5 mt-0.5" />;
    }
}
