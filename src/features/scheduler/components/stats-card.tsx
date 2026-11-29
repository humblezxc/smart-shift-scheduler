"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Coins, Clock, Users, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useLanguage } from "@/context/language-context";

interface StatsProps {
    stats: {
        totalShifts: number;
        totalHours: number;
        totalCost: number | null;
    };
    currency?: string;
}

export function StatsCard({ stats, currency = "PLN" }: StatsProps) {
    const { t } = useLanguage();

    return (
        <Card>
            <CardHeader className="pb-2 flex flex-row items-center justify-between">
                <CardTitle className="text-lg">{t("stats.weekly_stats")}</CardTitle>
                {stats.totalCost !== null && (
                <Button variant="ghost" size="icon" asChild className="h-6 w-6">
                    <Link href="/stats" aria-label={t("common.stats")}>
                        <ArrowUpRight className="h-4 w-4" />
                    </Link>
                </Button>
                )}
            </CardHeader>
            <CardContent className="space-y-4">
                {stats.totalCost !== null && (
                <div className="flex items-center justify-between">
                    <div className="flex items-center text-sm text-muted-foreground">
                        <Coins className="mr-2 h-4 w-4 text-green-600" />
                        {t("stats.est_cost")}
                    </div>
                    <div className="font-bold text-lg text-green-700 dark:text-green-400">
                        {stats.totalCost} {currency}
                    </div>
                </div>
                )}
                <div className="flex items-center justify-between">
                    <div className="flex items-center text-sm text-muted-foreground">
                        <Clock className="mr-2 h-4 w-4 text-blue-500" />
                        {t("stats.hours")}
                    </div>
                    <div className="font-medium">
                        {stats.totalHours} h
                    </div>
                </div>
                <div className="flex items-center justify-between">
                    <div className="flex items-center text-sm text-muted-foreground">
                        <Users className="mr-2 h-4 w-4 text-orange-500" />
                        {t("stats.total_shifts")}
                    </div>
                    <div className="font-medium">
                        {stats.totalShifts}
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}