"use client";

import { useState } from "react";
import { Plus, Search, Trash2, Edit2 } from "lucide-react";

type Expense = {
    id: string;
    name: string;
    amount: number;
    category: string;
    date: string;
};

const INITIAL_EXPENSES: Expense[] = [
    { id: "1", name: "Starbucks Coffee", amount: 55000, category: "Food & Beverage", date: "2026-01-14" },
    { id: "2", name: "Monthly Rent", amount: 4500000, category: "Housing", date: "2026-01-01" },
    { id: "3", name: "Electricity Bill", amount: 850000, category: "Utilities", date: "2026-01-12" },
    { id: "4", name: "Netflix Subscription", amount: 186000, category: "Entertainment", date: "2026-01-05" },
];

export default function ExpensesPage() {
    const [expenses, setExpenses] = useState<Expense[]>(INITIAL_EXPENSES);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");

    const filteredExpenses = expenses.filter(e =>
        e.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        e.category.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const deleteExpense = (id: string) => {
        setExpenses(expenses.filter(e => e.id !== id));
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-foreground">Pengeluaran</h1>
                    <p className="text-muted-foreground mt-1">Kelola dan lacak pengeluaran harian Anda.</p>
                </div>
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-white transition-all hover:bg-accent/90"
                >
                    <Plus className="h-4 w-4" />
                    <span>Tambah Pengeluaran</span>
                </button>
            </div>

            <div className="flex items-center gap-4 bg-card p-4 rounded-xl border border-border shadow-sm">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-foreground/40" />
                    <input
                        type="text"
                        placeholder="Cari pengeluaran atau kategori..."
                        className="w-full bg-background border border-border rounded-lg pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent/20"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
                <select className="bg-background border border-border rounded-lg px-3 py-2 text-sm focus:outline-none">
                    <option>Semua Kategori</option>
                    <option>Food & Beverage</option>
                    <option>Housing</option>
                    <option>Utilities</option>
                </select>
            </div>

            <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
                <table className="w-full text-left">
                    <thead className="bg-foreground/[0.02] border-b border-border">
                        <tr>
                            <th className="px-6 py-4 text-sm font-semibold text-foreground/70">Nama</th>
                            <th className="px-6 py-4 text-sm font-semibold text-foreground/70">Kategori</th>
                            <th className="px-6 py-4 text-sm font-semibold text-foreground/70">Tanggal</th>
                            <th className="px-6 py-4 text-sm font-semibold text-foreground/70 text-right">Jumlah</th>
                            <th className="px-6 py-4 text-sm font-semibold text-foreground/70 text-right">Aksi</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                        {filteredExpenses.map((expense) => (
                            <tr key={expense.id} className="hover:bg-foreground/[0.01] transition-colors">
                                <td className="px-6 py-4 text-sm font-medium">{expense.name}</td>
                                <td className="px-6 py-4 text-sm">
                                    <span className="inline-flex items-center rounded-full bg-slate-100 dark:bg-slate-800 px-2.5 py-0.5 text-xs font-medium">
                                        {expense.category}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-sm text-foreground/60">{expense.date}</td>
                                <td className="px-6 py-4 text-sm font-semibold text-right">
                                    Rp {expense.amount.toLocaleString()}
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <div className="flex items-center justify-end gap-2">
                                        <button className="p-1 hover:bg-foreground/10 rounded">
                                            <Edit2 className="h-4 w-4 text-foreground/60" />
                                        </button>
                                        <button
                                            onClick={() => deleteExpense(expense.id)}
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
                        <h2 className="text-xl font-bold mb-4">Tambah Pengeluaran Baru</h2>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium mb-1">Nama</label>
                                <input type="text" className="w-full bg-background border border-border rounded-lg px-4 py-2" placeholder="e.g. Belanja Bulanan" />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">Kategori</label>
                                    <select className="w-full bg-background border border-border rounded-lg px-4 py-2">
                                        <option>Food & Beverage</option>
                                        <option>Housing</option>
                                        <option>Transport</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Jumlah</label>
                                    <input type="number" className="w-full bg-background border border-border rounded-lg px-4 py-2" placeholder="0" />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Tanggal</label>
                                <input type="date" className="w-full bg-background border border-border rounded-lg px-4 py-2" />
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
