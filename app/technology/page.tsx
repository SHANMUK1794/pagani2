"use client";
import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SectionHeader } from "@/components/SectionHeader";
import { TECHNOLOGY_SYSTEMS } from "@/data/automotiveData";

const SAFETY_MATRIX = [
    {
        title: "Carbo-Titanium HP62 Cell",
        detail: "Composite weave absorbs catastrophic kinetic energy while keeping total chassis mass at 1,070 kg.",
    },
    {
        title: "Active Rear Diffuser & Flaps",
        detail: "Four independent aerodynamic surfaces adjust angle in real time during braking and high-G cornering.",
    },
    {
        title: "Carbon-Ceramic Brembo CCM-R",
        detail: "Six-piston monobloc calipers paired with 410mm ventilated discs for fade-free repeated track deceleration.",
    },
    {
        title: "Encrypted Modena Telemetry",
        detail: "Live track-day diagnostics stream brake wear, fluid pressure, and lap sectors directly to engineers.",
    },
];

export default function TechnologyPage() {
    const [activeSystemId, setActiveSystemId] = useState(TECHNOLOGY_SYSTEMS[0].id);
    const activeSystem =
        TECHNOLOGY_SYSTEMS.find((s) => s.id === activeSystemId) ?? TECHNOLOGY_SYSTEMS[0];

    return (
        <main className="bg-pagani-black min-h-screen pt-28 font-rajdhani">
            <Navbar />

            {/* Hero */}
            <section className="relative border-b border-white/10 overflow-hidden">
                <div className="absolute inset-0 bg-[url('/images/zonda-sequence/115.jpg')] bg-cover bg-center opacity-20" />
                <div className="absolute inset-0 bg-gradient-to-t from-pagani-black via-pagani-black/80 to-pagani-black/50" />

                <div className="relative z-10 max-w-screen-2xl mx-auto px-6 md:px-12 py-20 md:py-28">
                    <SectionHeader
                        eyebrow="Intelligent Engineering"
                        title="Pagani Technology"
                        subtitle="Analog tactility meets 1,000 Hz aerodynamic telemetry, predictive AI balance, and motorsport-grade driver assistance."
                        align="left"
                    />
                </div>
            </section>

            {/* Interactive Systems Explorer */}
            <section className="max-w-screen-2xl mx-auto px-6 md:px-12 py-20">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                    {/* System Selector */}
                    <div className="lg:col-span-4 flex flex-col gap-3">
                        {TECHNOLOGY_SYSTEMS.map((sys) => {
                            const selected = sys.id === activeSystem.id;
                            return (
                                <button
                                    key={sys.id}
                                    type="button"
                                    onClick={() => setActiveSystemId(sys.id)}
                                    className={`text-left p-6 border transition-all duration-300 ${
                                        selected
                                            ? "border-pagani-gold bg-pagani-gold/10"
                                            : "border-white/10 bg-[#0a0a0a] hover:border-white/30"
                                    }`}
                                >
                                    <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.25em] mb-2">
                                        <span className="text-pagani-gold font-orbitron">{sys.code}</span>
                                        <span className="text-white/40">{sys.category}</span>
                                    </div>
                                    <h3 className="font-orbitron text-base md:text-lg text-white uppercase tracking-wider">
                                        {sys.title}
                                    </h3>
                                </button>
                            );
                        })}
                    </div>

                    {/* System Detail Stage */}
                    <div className="lg:col-span-8 bg-[#080808] border border-white/10 overflow-hidden flex flex-col">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeSystem.id}
                                initial={{ opacity: 0, y: 12 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -12 }}
                                transition={{ duration: 0.28 }}
                                className="flex flex-col flex-1"
                            >
                                <div className="relative aspect-[16/9] overflow-hidden bg-carbon border-b border-white/10">
                                    <img
                                        src={activeSystem.image}
                                        alt={activeSystem.title}
                                        className="w-full h-full object-cover"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-black/20 to-transparent" />
                                    <div className="absolute bottom-6 left-8 right-8 flex flex-wrap items-end justify-between gap-4">
                                        <div>
                                            <span className="text-pagani-gold text-xs uppercase tracking-[0.28em] block mb-1">
                                                {activeSystem.category}
                                            </span>
                                            <h3 className="font-orbitron text-2xl md:text-4xl text-white uppercase tracking-wider">
                                                {activeSystem.title}
                                            </h3>
                                        </div>
                                        <span className="font-orbitron text-xs px-3 py-1.5 border border-pagani-gold/40 bg-pagani-black/80 text-pagani-gold">
                                            {activeSystem.code}
                                        </span>
                                    </div>
                                </div>

                                <div className="p-8 md:p-10 flex flex-col flex-1 justify-between">
                                    <p className="text-white/70 text-base md:text-lg leading-relaxed mb-8">
                                        {activeSystem.summary}
                                    </p>

                                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-white/10">
                                        {activeSystem.metrics.map((m) => (
                                            <div key={m.label} className="bg-pagani-black border border-white/10 p-5">
                                                <span className="text-[11px] uppercase tracking-[0.2em] text-white/45 block mb-2">
                                                    {m.label}
                                                </span>
                                                <span className="font-orbitron text-xl md:text-2xl text-pagani-gold">
                                                    {m.value}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>
            </section>

            {/* Safety & Driver Assistance Matrix */}
            <section className="bg-[#080808] py-24 border-t border-white/10">
                <div className="max-w-screen-2xl mx-auto px-6 md:px-12">
                    <SectionHeader
                        eyebrow="Protection & Precision"
                        title="Safety & Connectivity"
                        subtitle="Every electronic system is calibrated to preserve mechanical steering feel while delivering absolute structural confidence."
                    />

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {SAFETY_MATRIX.map((item, i) => (
                            <motion.div
                                key={item.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.08, duration: 0.45 }}
                                className="p-8 bg-pagani-black border border-white/10 hover:border-pagani-gold/50 transition-colors"
                            >
                                <span className="font-orbitron text-xs text-pagani-gold tracking-widest block mb-4">
                                    0{i + 1}
                                </span>
                                <h4 className="font-orbitron text-lg text-white uppercase tracking-wider mb-3">
                                    {item.title}
                                </h4>
                                <p className="text-white/55 text-sm leading-relaxed">
                                    {item.detail}
                                </p>
                            </motion.div>
                        ))}
                    </div>

                    <div className="mt-14 text-center">
                        <Link
                            href="/configure"
                            className="inline-block bg-pagani-gold text-pagani-black hover:bg-white px-10 py-4 uppercase tracking-[0.22em] text-xs font-bold transition-colors"
                        >
                            Configure With Telemetry Packages
                        </Link>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
