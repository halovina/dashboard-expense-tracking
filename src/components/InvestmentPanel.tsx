import { Lightbulb, TrendingUp, ShieldCheck } from "lucide-react";

const suggestions = [
    {
        title: "Diversifikasi Saham",
        description: "Alokasikan 15% tambahan ke saham blue-chip untuk stabilitas jangka panjang.",
        icon: TrendingUp,
        badge: "High Growth",
    },
    {
        title: "Optimalkan Dana Darurat",
        description: "Pertimbangkan memindahkan dana menganggur ke RDPU untuk yield lebih tinggi.",
        icon: ShieldCheck,
        badge: "Low Risk",
    },
];

export default function InvestmentPanel() {
    return (
        <div className="relative overflow-hidden rounded-2xl border border-white/20 p-8 glass shadow-xl">
            <div className="absolute top-0 right-0 -m-8 h-32 w-32 rounded-full bg-accent/20 blur-3xl" />
            <div className="absolute bottom-0 left-0 -m-8 h-32 w-32 rounded-full bg-indigo-500/10 blur-3xl" />

            <div className="relative">
                <div className="flex items-center gap-2 mb-6">
                    <div className="rounded-full bg-accent/20 p-2">
                        <Lightbulb className="h-5 w-5 text-accent" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground">Rekomendasi Investasi AI</h3>
                </div>

                <div className="space-y-4">
                    {suggestions.map((item, idx) => (
                        <div
                            key={idx}
                            className="group flex flex-col gap-3 rounded-xl bg-white/5 p-4 border border-white/10 transition-all hover:bg-white/10 hover:border-white/20"
                        >
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <item.icon className="h-4 w-4 text-accent" />
                                    <span className="font-semibold text-foreground">{item.title}</span>
                                </div>
                                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-accent/10 text-accent border border-accent/20">
                                    {item.badge}
                                </span>
                            </div>
                            <p className="text-sm text-foreground/70 leading-relaxed">
                                {item.description}
                            </p>
                        </div>
                    ))}
                </div>

                <button className="mt-8 w-full rounded-xl bg-accent py-3 font-semibold text-white shadow-lg shadow-accent/20 transition-all hover:bg-accent/90 hover:scale-[1.02] active:scale-[0.98]">
                    Lihat Analisis Lengkap
                </button>
            </div>
        </div>
    );
}
