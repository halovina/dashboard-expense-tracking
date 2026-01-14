"use client";

import { useState } from "react";
import { Plus, Search, Trash2, Edit2, TrendingUp, TrendingDown } from "lucide-react";

type Investment = {
    id: string;
    name: string;
    type: string;
    amount: number;
    returns: number;
    status: "profit" | "loss" | "neutral";
};

const INITIAL_INVESTMENTS: Investment[] = [
    { id: "1", name: "Saham BBCA", type: "Stock", amount: 15000000, returns: 1200000, status: "profit" },
    { id: "2", name: "Reksadana Sucorinvest", type: "Mutual Fund", amount: 5000000, returns: 350000, status: "profit" },
    { id: "3", name: "Bitcoin", type: "Crypto", amount: 2000000, returns: -450000, status: "loss" },
    { id: "4", name: "Emas Antam", type: "Gold", amount: 10000000, returns: 150000, status: "profit" },
];

export default function InvestmentsPage() {
    const [investments, setInvestments] = useState<Investment[]>(INITIAL_INVESTMENTS);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");

    const filteredInvestments = investments.filter(i =>
        i.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        i.type.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const deleteInvestment = (id: string) => {
        setInvestments(investments.filter(i => i.id !== id));
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-foreground">Investasi</h1>
                    <p className="text-muted-foreground mt-1">Kelola portofolio investasi dan pantau pertumbuhan kekayaan Anda.</p>
                </div>
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-white transition-all hover:bg-accent/90"
                >
                    <Plus className="h-4 w-4" />
                    <span>Tambah Investasi</span>
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-card p-6 rounded-xl border border-border shadow-sm">
                    <p className="text-sm text-foreground/60">Total Nilai Portofolio</p>
                    <h2 className="text-2xl font-bold mt-1">Rp 32.000.000</h2>
                </div>
                <div className="bg-card p-6 rounded-xl border border-border shadow-sm">
                    <p className="text-sm text-foreground/60">Total Keuntungan (Unrealized)</p>
                    <h2 className="text-2xl font-bold mt-1 text-emerald-500">+Rp 1.250.000</h2>
                </div>
                <div className="bg-card p-6 rounded-xl border border-border shadow-sm">
                    <p className="text-sm text-foreground/60">ROI Keseluruhan</p>
                    <h2 className="text-2xl font-bold mt-1 text-emerald-500">4.1%</h2>
                </div>
            </div>

            <div className="flex items-center gap-4 bg-card p-4 rounded-xl border border-border shadow-sm">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-foreground/40" />
                    <input
                        type="text"
                        placeholder="Cari aset atau jenis investasi..."
                        className="w-full bg-background border border-border rounded-lg pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent/20"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
            </div>

            <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
                <table className="w-full text-left">
                    <thead className="bg-foreground/[0.02] border-b border-border">
                        <tr>
                            <th className="px-6 py-4 text-sm font-semibold text-foreground/70">Aset</th>
                            <th className="px-6 py-4 text-sm font-semibold text-foreground/70">Tipe</th>
                            <th className="px-6 py-4 text-sm font-semibold text-foreground/70 text-right">Modal</th>
                            <th className="px-6 py-4 text-sm font-semibold text-foreground/70 text-right">Profit/Loss</th>
                            <th className="px-6 py-4 text-sm font-semibold text-foreground/70 text-right">Aksi</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                        {filteredInvestments.map((inv) => (
                            <tr key={inv.id} className="hover:bg-foreground/[0.01] transition-colors">
                                <td className="px-6 py-4 text-sm font-medium">{inv.name}</td>
                                <td className="px-6 py-4 text-sm">
                                    <span className="inline-flex items-center rounded-full bg-slate-100 dark:bg-slate-800 px-2.5 py-0.5 text-xs font-medium">
                                        {inv.type}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-sm font-semibold text-right">
                                    Rp {inv.amount.toLocaleString()}
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <div className={`flex items-center justify-end font-semibold ${inv.status === "profit" ? "text-emerald-500" : "text-rose-500"}`}>
                                        {inv.status === "profit" ? <TrendingUp className="mr-1 h-3 w-3" /> : <TrendingDown className="mr-1 h-3 w-3" />}
                                        Rp {Math.abs(inv.returns).toLocaleString()}
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <div className="flex items-center justify-end gap-2">
                                        <button className="p-1 hover:bg-foreground/10 rounded">
                                            <Edit2 className="h-4 w-4 text-foreground/60" />
                                        </button>
                                        <button
                                            onClick={() => deleteInvestment(inv.id)}
                                            className="p-1 hover:bg-rose-500/10 rounded"
                                        >
                                            <Trash2 className="h-4 w-4 text-rose-500" />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
                    <div className="bg-card w-full max-w-md rounded-2xl border border-border p-6 shadow-2xl">
                        <h2 className="text-xl font-bold mb-4">Tambah Investasi Baru</h2>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium mb-1">Nama Aset</label>
                                <input type="text" className="w-full bg-background border border-border rounded-lg px-4 py-2" placeholder="e.g. BBCA" />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">Tipe</label>
                                    <select className="w-full bg-background border border-border rounded-lg px-4 py-2">
                                        <option>Stock</option>
                                        <option>Mutual Fund</option>
                                        <option>Crypto</option>
                                        <option>Gold</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Modal</label>
                                    <input type="number" className="w-full bg-background border border-border rounded-lg px-4 py-2" placeholder="0" />
                                </div>
                            </div>
                        </div>
                        <div className="flex gap-3 mt-8">
                            <button
                                onClick={() => setIsModalOpen(false)}
                                className="flex-1 px-4 py-2 border border-border rounded-lg hover:bg-foreground/5"
                            >
                                Batal
                            </button>
                            <button className="flex-1 px-4 py-2 bg-accent text-white rounded-lg hover:bg-accent/90">
                                Simpan
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
