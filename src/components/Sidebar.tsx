"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    LayoutDashboard,
    Receipt,
    TrendingUp,
    Settings,
    Wallet
} from "lucide-react";
import { cn } from "@/lib/utils";

const navigation = [
    { name: "Dashboard", href: "/", icon: LayoutDashboard },
    { name: "Expenses", href: "/expenses", icon: Receipt },
    { name: "Investments", href: "/investments", icon: TrendingUp },
    { name: "Settings", href: "/settings", icon: Settings },
];

export default function Sidebar() {
    const pathname = usePathname();

    return (
        <div className="flex h-full w-64 flex-col bg-sidebar-bg text-sidebar-fg">
            <div className="flex h-16 items-center px-6">
                <Wallet className="h-8 w-8 text-accent" />
                <span className="ml-3 text-xl font-bold tracking-tight">E&I Tracker</span>
            </div>
            <nav className="flex-1 space-y-1 px-4 py-4">
                {navigation.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                        <Link
                            key={item.name}
                            href={item.href}
                            className={cn(
                                "group flex items-center rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                                isActive
                                    ? "bg-accent text-white"
                                    : "text-sidebar-fg/70 hover:bg-sidebar-fg/10 hover:text-sidebar-fg"
                            )}
                        >
                            <item.icon className={cn(
                                "mr-3 h-5 w-5 flex-shrink-0",
                                isActive ? "text-white" : "text-sidebar-fg/50 group-hover:text-sidebar-fg"
                            )} />
                            {item.name}
                        </Link>
                    );
                })}
            </nav>
            <div className="p-4 border-t border-sidebar-fg/10">
                <div className="flex items-center gap-3 px-2">
                    <div className="h-8 w-8 rounded-full bg-accent flex items-center justify-center font-bold text-xs">
                        AL
                    </div>
                    <div className="flex flex-col">
                        <span className="text-sm font-medium">Alfin</span>
                        <span className="text-xs text-sidebar-fg/50">Pro Plan</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
