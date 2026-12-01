"use client";
import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { VehicleModel } from "@/data/automotiveData";
import { SectionHeader } from "@/components/SectionHeader";

export const ModelDetailView = ({
    model,
    relatedModels,
}: {
    model: VehicleModel;
    relatedModels: VehicleModel[];
}) => {
    const [activeImage, setActiveImage] = useState(0);

    const specRows = [
        { label: "Engine Configuration", value: model.specs.engine },
        { label: "Maximum Power", value: model.specs.power },
        { label: "Peak Torque", value: model.specs.torque },
        { label: "0–100 km/h Acceleration", value: model.specs.zeroToHundred },
        { label: "Top Speed", value: model.specs.topSpeed },
        { label: "Dry Weight", value: model.specs.weight },
        { label: "Transmission", value: model.specs.transmission },
        { label: "Drivetrain", value: model.specs.drivetrain },
    ];

    return (
        <div className="font-rajdhani">
            {/* Full-Width Hero */}
            <section className="relative min-h-[70vh] flex items-end border-b border-white/10 overflow-hidden">
                <img
                    src={model.galleryImages[activeImage] ?? model.image}
                    alt={model.name}
                    className="absolute inset-0 w-full h-full object-cover opacity-55 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-pagani-black via-pagani-black/60 to-black/30" />

                <div className="relative z-10 max-w-screen-2xl mx-auto w-full px-6 md:px-12 py-16 md:py-24">
                    <Link
                        href="/models"
                        className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-white/60 hover:text-pagani-gold transition-colors mb-8"
                    >
                        <span>←</span>
                        <span>Back to All Models</span>
                    </Link>

                    <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
                        <div>
                            <span className="text-pagani-gold uppercase tracking-[0.3em] text-xs font-bold block mb-3">
                                {model.category} · {model.tagline}
                            </span>
                            <h1 className="font-orbitron text-4xl md:text-6xl lg:text-7xl text-white uppercase tracking-[0.1em]">
                                {model.name}
                            </h1>
                            <p className="mt-5 text-white/75 text-lg max-w-2xl leading-relaxed">
                                {model.description}
                            </p>
                        </div>

                        <div className="bg-pagani-black/80 backdrop-blur-md border border-white/15 p-6 shrink-0">
                            <span className="text-[11px] uppercase tracking-[0.25em] text-white/45 block mb-1">
                                Starting Commission
                            </span>
                            <div className="font-orbitron text-2xl md:text-3xl text-pagani-gold">
                                {model.price}
                            </div>
                        </div>
                    </div>

                    {/* Angle Switcher */}
                    <div className="flex flex-wrap gap-3 mt-10">
                        {model.galleryImages.map((src, idx) => (
                            <button
                                key={src}
                                type="button"
                                onClick={() => setActiveImage(idx)}
                                className={`w-28 aspect-video overflow-hidden border transition-all ${
                                    activeImage === idx
                                        ? "border-pagani-gold scale-105"
                                        : "border-white/20 opacity-60 hover:opacity-100"
                                }`}
                            >
                                <img src={src} alt={`${model.name} angle ${idx + 1}`} className="w-full h-full object-cover" />
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Specifications & Highlights */}
            <section className="max-w-screen-2xl mx-auto px-6 md:px-12 py-24">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                    <div className="lg:col-span-7">
                        <SectionHeader
                            eyebrow="Technical Dossier"
                            title="Specifications"
                            align="left"
                        />
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            {specRows.map((spec, i) => (
                                <motion.div
                                    key={spec.label}
                                    initial={{ opacity: 0, y: 16 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.04, duration: 0.4 }}
                                    className="p-6 bg-[#0a0a0a] border border-white/10"
                                >
                                    <span className="text-[11px] uppercase tracking-[0.2em] text-white/45 block mb-2">
                                        {spec.label}
                                    </span>
                                    <span className="font-orbitron text-lg text-white">
                                        {spec.value}
                                    </span>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    <div className="lg:col-span-5 flex flex-col justify-between bg-[#080808] border border-white/10 p-8 md:p-10">
                        <div>
                            <span className="text-pagani-gold uppercase tracking-[0.28em] text-xs font-bold block mb-3">
                                Signature Engineering
                            </span>
                            <h3 className="font-orbitron text-2xl text-white uppercase tracking-wider mb-6">
                                Key Highlights
                            </h3>

                            <ul className="space-y-4 mb-10">
                                {model.highlights.map((item) => (
                                    <li
                                        key={item}
                                        className="flex items-start gap-4 text-white/80 text-base border-b border-white/10 pb-4 last:border-b-0"
                                    >
                                        <span className="w-2 h-2 rounded-full bg-pagani-gold mt-2 shrink-0" />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="space-y-3">
                            <Link
                                href={`/configure?model=${model.id}`}
                                className="block w-full text-center bg-pagani-gold text-pagani-black hover:bg-white py-4 uppercase tracking-[0.22em] text-xs font-bold transition-colors"
                            >
                                Configure This Model
                            </Link>
                            <Link
                                href={`/contact?model=${encodeURIComponent(model.name)}`}
                                className="block w-full text-center border border-white/25 text-white hover:border-pagani-gold hover:text-pagani-gold py-4 uppercase tracking-[0.22em] text-xs font-semibold transition-colors"
                            >
                                Book a Test Drive
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Related Models */}
            <section className="bg-[#080808] py-20 border-t border-white/10">
                <div className="max-w-screen-2xl mx-auto px-6 md:px-12">
                    <h3 className="font-orbitron text-2xl text-white uppercase tracking-[0.2em] mb-10">
                        Continue Exploring
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {relatedModels.map((rel) => (
                            <Link
                                key={rel.id}
                                href={`/models/${rel.id}`}
                                className="group bg-pagani-black border border-white/10 hover:border-pagani-gold/60 transition-colors overflow-hidden"
                            >
                                <div className="aspect-[16/10] overflow-hidden">
                                    <img
                                        src={rel.image}
                                        alt={rel.name}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                    />
                                </div>
                                <div className="p-6 flex items-center justify-between">
                                    <div>
                                        <span className="text-[10px] uppercase tracking-[0.25em] text-pagani-gold block">
                                            {rel.category}
                                        </span>
                                        <h4 className="font-orbitron text-lg text-white uppercase tracking-wider">
                                            {rel.name}
                                        </h4>
                                    </div>
                                    <span className="text-white/50 group-hover:text-pagani-gold transition-colors">
                                        →
                                    </span>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};
