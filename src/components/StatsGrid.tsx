import {
    ArrowDownRight,
    ArrowUpRight,
    CreditCard,
    PiggyBank,
    Activity
} from "lucide-react";
import { cn } from "@/lib/utils";

const stats = [
    {
        name: "Total Pengeluaran",
        value: "Rp 12.450.000",
        change: "+12.5%",
        changeType: "negative",
        icon: CreditCard,
        color: "text-rose-500",
        bg: "bg-rose-500/10",
    },
    {
        name: "Persentase Tabungan",
        value: "35.8%",
        change: "+2.4%",
        changeType: "positive",
        icon: PiggyBank,
        color: "text-emerald-500",
        bg: "bg-emerald-500/10",
    },
    {
        name: "Skor Kesehatan Keuangan",
        value: "82/100",
        change: "+5",
        changeType: "positive",
        icon: Activity,
        color: "text-blue-500",
        bg: "bg-blue-500/10",
    },
];

export default function StatsGrid() {
    return (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {stats.map((stat) => (
                <div
                    key={stat.name}
                    className="relative overflow-hidden rounded-xl border border-border bg-card p-6 shadow-sm transition-all hover:shadow-md"
                >
                    <div className="flex items-center justify-between">
                        <div className={cn("rounded-lg p-2", stat.bg)}>
                            <stat.icon className={cn("h-6 w-6", stat.color)} aria-hidden="true" />
                        </div>
                        <div
                            className={cn(
                                "flex items-center text-xs font-medium",
                                stat.changeType === "positive" ? "text-emerald-600" : "text-rose-600"
                            )}
                        >
                            {stat.changeType === "positive" ? (
                                <ArrowUpRight className="mr-1 h-3 w-3" />
                            ) : (
                                <ArrowDownRight className="mr-1 h-3 w-3" />
                            )}
                            {stat.change}
                        </div>
                    </div>
                    <div className="mt-4">
                        <p className="text-sm font-medium text-foreground/60">{stat.name}</p>
                        <p className="mt-1 text-2xl font-bold text-foreground">{stat.value}</p>
                    </div>
                </div>
            ))}
        </div>
    );
}
