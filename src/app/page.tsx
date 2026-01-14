import StatsGrid from "@/components/StatsGrid";
import ExpenseChart from "@/components/ExpenseChart";
import InvestmentPanel from "@/components/InvestmentPanel";

export default function Home() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">Ringkasan Keuangan</h1>
        <p className="text-muted-foreground mt-1">
          Selamat datang kembali, Alfin. Berikut analitik keuangan Anda hari ini.
        </p>
      </div>

      <StatsGrid />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <ExpenseChart />
        </div>
        <div>
          <InvestmentPanel />
        </div>
      </div>

      <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
        <h3 className="text-lg font-semibold mb-4">Aktivitas Terakhir</h3>
        <div className="space-y-4">
          {[
            { name: "Coffee - Starbucks", date: "Hari ini, 10:20", amount: "- Rp 55.000", type: "Food & Beverage" },
            { name: "Investment - BBCA", date: "Kemarin, 15:45", amount: "+ Rp 2.500.000", type: "Investment" },
            { name: "Electricity Bill", date: "12 Jan, 09:00", amount: "- Rp 850.000", type: "Utilities" },
          ].map((item, i) => (
            <div key={i} className="flex items-center justify-between py-2 border-b border-border last:border-0">
              <div className="flex flex-col">
                <span className="font-medium">{item.name}</span>
                <span className="text-xs text-foreground/50">{item.date} • {item.type}</span>
              </div>
              <span className={`font-semibold ${item.amount.startsWith("-") ? "text-rose-500" : "text-emerald-500"}`}>
                {item.amount}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
