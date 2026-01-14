"use client";

import { User, Bell, Shield, Palette } from "lucide-react";

const sections = [
    {
        title: "Profil Pengguna",
        description: "Kelola informasi dasar dan identitas akun Anda.",
        icon: User,
        fields: [
            { label: "Nama Lengkap", value: "Alfin", type: "text" },
            { label: "Email", value: "alfin@example.com", type: "email" },
        ]
    },
    {
        title: "Notifikasi",
        description: "Atur bagaimana Anda menerima pembaruan dan peringatan.",
        icon: Bell,
        toggle: true,
    },
    {
        title: "Keamanan",
        description: "Kelola kata sandi dan autentikasi dua faktor.",
        icon: Shield,
        action: "Ubah Kata Sandi",
    },
    {
        title: "Tampilan",
        description: "Kustomisasi tema dan gaya antarmuka.",
        icon: Palette,
        options: ["Light", "Dark", "System"],
    }
];

export default function SettingsPage() {
    return (
        <div className="max-w-4xl space-y-8">
            <div>
                <h1 className="text-3xl font-bold tracking-tight text-foreground">Pengaturan</h1>
                <p className="text-muted-foreground mt-1">Kelola preferensi akun dan aplikasi Anda.</p>
            </div>

            <div className="space-y-6">
                {sections.map((section, idx) => (
                    <div key={idx} className="bg-card rounded-xl border border-border overflow-hidden shadow-sm">
                        <div className="p-6">
                            <div className="flex items-start gap-4">
                                <div className="rounded-lg bg-accent/10 p-2">
                                    <section.icon className="h-6 w-6 text-accent" />
                                </div>
                                <div className="flex-1">
                                    <h3 className="text-lg font-semibold">{section.title}</h3>
                                    <p className="text-sm text-foreground/60">{section.description}</p>

                                    <div className="mt-6 space-y-4">
                                        {section.fields?.map((field, fIdx) => (
                                            <div key={fIdx} className="grid grid-cols-1 md:grid-cols-3 gap-2 items-center">
                                                <label className="text-sm font-medium">{field.label}</label>
                                                <input
                                                    type={field.type}
                                                    defaultValue={field.value}
                                                    className="md:col-span-2 bg-background border border-border rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent/20"
                                                />
                                            </div>
                                        ))}

                                        {section.toggle && (
                                            <div className="flex items-center justify-between">
                                                <span className="text-sm font-medium">Pemberitahuan Email</span>
                                                <div className="h-6 w-11 rounded-full bg-accent relative cursor-pointer">
                                                    <div className="absolute right-1 top-1 h-4 w-4 rounded-full bg-white shadow-sm" />
                                                </div>
                                            </div>
                                        )}

                                        {section.action && (
                                            <button className="px-4 py-2 text-sm font-semibold border border-border rounded-lg hover:bg-foreground/5 transition-colors">
                                                {section.action}
                                            </button>
                                        )}

                                        {section.options && (
                                            <div className="flex gap-2">
                                                {section.options.map(opt => (
                                                    <button
                                                        key={opt}
                                                        className={`px-4 py-1.5 text-xs font-semibold rounded-full border border-border transition-all ${opt === "Dark" ? "bg-accent text-white border-accent" : "hover:bg-foreground/5"}`}
                                                    >
                                                        {opt}
                                                    </button>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="flex justify-end gap-3 pt-6 border-t border-border">
                <button className="px-6 py-2 border border-border rounded-lg font-medium hover:bg-foreground/5">Batal</button>
                <button className="px-6 py-2 bg-accent text-white rounded-lg font-medium hover:bg-accent/90 shadow-lg shadow-accent/20">Simpan Perubahan</button>
            </div>
        </div>
    );
}
