'use client';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Lightbulb } from "lucide-react";

export function RecommendationCard({
    action,
    summary,
    confidence
}: {
    action: string,
    summary: string,
    confidence: "High" | "Medium" | "Low"
}) {
    return (
        <Card className="bg-indigo-950/20 border-indigo-500/20">
            <CardHeader className="flex flex-row items-center space-x-2">
                <Lightbulb className="h-5 w-5 text-indigo-400" />
                <CardTitle className="text-indigo-100">Recommended Action</CardTitle>
                <Badge variant="outline" className="ml-auto border-indigo-500/30 text-indigo-300">
                    {confidence} Confidence
                </Badge>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="text-lg font-medium text-indigo-50">
                    {action}
                </div>
                <div className="text-sm text-indigo-200/80 leading-relaxed bg-black/20 p-4 rounded-md">
                    <span className="text-xs font-semibold uppercase text-indigo-400 block mb-2">Analysis Summary</span>
                    {summary}
                </div>
            </CardContent>
        </Card>
    );
}
