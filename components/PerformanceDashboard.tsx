"use client";
import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { SectionHeader } from "@/components/SectionHeader";
import { MODELS_LINEUP } from "@/data/automotiveData";

export const PerformanceDashboard = () => {
    const [selectedId, setSelectedId] = useState(MODELS_LINEUP[0].id);
    const activeModel = MODELS_LINEUP.find((m) => m.id === selectedId) ?? MODELS_LINEUP[0];

    const comparisonMetrics = [
        {
            label: "0–100 km/h Acceleration",
            value: activeModel.specs.zeroToHundred,
            percent: Math.min(100, Math.round((3.6 / activeModel.specs.zeroToHundredNum) * 75)),
            detail: "Launch Control Telemetry",
        },
        {
            label: "Maximum Speed",
            value: activeModel.specs.topSpeed,
            percent: Math.min(100, Math.round((activeModel.specs.topSpeedKmh / 370) * 100)),
            detail: "Active Aero Configuration",
        },
        {
            label: "Peak Horsepower",
            value: `${activeModel.specs.powerHp} HP`,
            percent: Math.min(100, Math.round((activeModel.specs.powerHp / 900) * 100)),
            detail: activeModel.specs.engine,
        },
        {
            label: "Peak Torque",
            value: `${activeModel.specs.torqueNm} Nm`,
            percent: Math.min(100, Math.round((activeModel.specs.torqueNm / 1150) * 100)),
            detail: activeModel.specs.torque,
        },
    ];

    return (
        <section className="bg-[#080808] py-28 border-t border-white/10 font-rajdhani relative overflow-hidden">
            <div className="max-w-screen-2xl mx-auto px-6 md:px-12">
                <SectionHeader
                    eyebrow="Engineering Benchmarks"
                    title="Performance Dashboard"
                    subtitle="Compare powertrain output, aerodynamic top speeds, and dry-weight ratios across the Pagani lineup."
                />

                {/* Model Selector Tabs */}
                <div className="flex flex-wrap justify-center gap-3 mb-14">
                    {MODELS_LINEUP.map((model) => (
                        <button
                            key={model.id}
                            type="button"
                            onClick={() => setSelectedId(model.id)}
                            className={`px-6 py-3 text-xs uppercase tracking-[0.2em] font-bold border transition-all duration-300 ${
                                selectedId === model.id
                                    ? "bg-pagani-gold text-pagani-black border-pagani-gold shadow-[0_0_20px_rgba(212,175,55,0.3)]"
                                    : "bg-pagani-black text-white/65 border-white/15 hover:border-pagani-gold/60 hover:text-white"
                            }`}
                        >
                            {model.name.replace("Pagani ", "")}
                        </button>
                    ))}
                </div>

                {/* Active Model Telemetry Panel */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch mb-20">
                    {/* Left Visual Card */}
                    <div className="lg:col-span-5 bg-pagani-black border border-white/10 overflow-hidden flex flex-col">
                        <div className="aspect-[16/10] overflow-hidden relative bg-carbon">
                            <img
                                src={activeModel.image}
                                alt={activeModel.name}
                                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-pagani-black via-transparent to-transparent" />
                            <div className="absolute bottom-5 left-6 right-6">
                                <span className="text-[10px] uppercase tracking-[0.3em] text-pagani-gold block mb-1">
                                    {activeModel.category} Division
                                </span>
                                <h3 className="font-orbitron text-2xl md:text-3xl text-white uppercase tracking-widest">
                                    {activeModel.name}
                                </h3>
                            </div>
                        </div>

                        <div className="p-8 space-y-4 flex-1 flex flex-col justify-between">
                            <div className="space-y-3 text-sm">
                                <div className="flex justify-between gap-4 border-b border-white/10 pb-3">
                                    <span className="text-white/45 uppercase tracking-widest">Powertrain</span>
                                    <span className="text-white text-right">{activeModel.specs.engine}</span>
                                </div>
                                <div className="flex justify-between gap-4 border-b border-white/10 pb-3">
                                    <span className="text-white/45 uppercase tracking-widest">Transmission</span>
                                    <span className="text-white text-right">{activeModel.specs.transmission}</span>
                                </div>
                                <div className="flex justify-between gap-4 border-b border-white/10 pb-3">
                                    <span className="text-white/45 uppercase tracking-widest">Drivetrain</span>
                                    <span className="text-white text-right">{activeModel.specs.drivetrain}</span>
                                </div>
                                <div className="flex justify-between gap-4">
                                    <span className="text-white/45 uppercase tracking-widest">Dry Weight</span>
                                    <span className="text-pagani-gold font-orbitron text-right">{activeModel.specs.weight}</span>
                                </div>
                            </div>

                            <div className="pt-6 flex gap-3">
                                <Link
                                    href={`/configure?model=${activeModel.id}`}
                                    className="flex-1 text-center bg-white text-pagani-black hover:bg-pagani-gold py-3.5 uppercase tracking-[0.2em] text-xs font-bold transition-colors"
                                >
                                    Configure
                                </Link>
                                <Link
                                    href="/specs"
                                    className="px-6 py-3.5 border border-white/20 text-white hover:border-pagani-gold hover:text-pagani-gold uppercase tracking-[0.2em] text-xs font-semibold transition-colors"
                                >
                                    Full Specs
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* Right Telemetry Bars */}
                    <div className="lg:col-span-7 bg-pagani-black border border-white/10 p-8 md:p-10 flex flex-col justify-center space-y-8">
                        {comparisonMetrics.map((metric) => (
                            <div key={metric.label}>
                                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
                                    <div>
                                        <h4 className="text-white uppercase tracking-[0.2em] text-xs md:text-sm font-bold">
                                            {metric.label}
                                        </h4>
                                        <span className="text-white/40 text-xs tracking-widest">
                                            {metric.detail}
                                        </span>
                                    </div>
                                    <span className="font-orbitron text-2xl md:text-3xl text-pagani-gold">
                                        {metric.value}
                                    </span>
                                </div>
                                <div className="w-full h-2 bg-white/10 overflow-hidden">
                                    <motion.div
                                        key={`${activeModel.id}-${metric.label}`}
                                        initial={{ width: 0 }}
                                        animate={{ width: `${metric.percent}%` }}
                                        transition={{ duration: 0.7, ease: "easeOut" }}
                                        className="h-full bg-gradient-to-r from-pagani-gold to-bright-gold shadow-[0_0_12px_rgba(212,175,55,0.5)]"
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Full Lineup Comparison Table */}
                <div className="border border-white/10 bg-pagani-black overflow-x-auto">
                    <table className="w-full text-left border-collapse min-w-[720px]">
                        <thead>
                            <tr className="border-b border-white/10 text-[11px] uppercase tracking-[0.2em] text-pagani-gold font-orbitron">
                                <th className="p-5">Model</th>
                                <th className="p-5">Engine</th>
                                <th className="p-5">Output</th>
                                <th className="p-5">Torque</th>
                                <th className="p-5">0–100 km/h</th>
                                <th className="p-5">Top Speed</th>
                                <th className="p-5">Dry Weight</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/10 text-sm">
                            {MODELS_LINEUP.map((m) => (
                                <tr
                                    key={m.id}
                                    onClick={() => setSelectedId(m.id)}
                                    className={`cursor-pointer transition-colors ${
                                        selectedId === m.id
                                            ? "bg-pagani-gold/10 text-white"
                                            : "text-white/70 hover:bg-white/5"
                                    }`}
                                >
                                    <td className="p-5 font-orbitron text-white uppercase tracking-wider">
                                        {m.name.replace("Pagani ", "")}
                                    </td>
                                    <td className="p-5">{m.specs.engine}</td>
                                    <td className="p-5 font-orbitron text-pagani-gold">{m.specs.powerHp} HP</td>
                                    <td className="p-5">{m.specs.torqueNm} Nm</td>
                                    <td className="p-5 font-orbitron">{m.specs.zeroToHundred}</td>
                                    <td className="p-5 font-orbitron">{m.specs.topSpeed}</td>
                                    <td className="p-5">{m.specs.weight}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </section>
    );
};
