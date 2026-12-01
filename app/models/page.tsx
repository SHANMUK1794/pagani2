"use client";
import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SectionHeader } from "@/components/SectionHeader";
import { MODELS_LINEUP, VehicleModel } from "@/data/automotiveData";

const CATEGORIES = ["All", "Track", "Road", "Hypercar"] as const;

export default function ModelsPage() {
    const [activeCategory, setActiveCategory] = useState<(typeof CATEGORIES)[number]>("All");
    const [selectedModel, setSelectedModel] = useState<VehicleModel | null>(null);
    const [activeModalImage, setActiveModalImage] = useState(0);

    const filteredModels =
        activeCategory === "All"
            ? MODELS_LINEUP
            : MODELS_LINEUP.filter((m) => m.category === activeCategory);

    const openQuickView = (model: VehicleModel) => {
        setSelectedModel(model);
        setActiveModalImage(0);
    };

    return (
        <main className="bg-pagani-black min-h-screen pt-28 font-rajdhani">
            <Navbar />

            {/* Cinematic Hero Banner */}
            <section className="relative overflow-hidden border-b border-white/10">
                <div className="absolute inset-0 bg-[url('/images/zonda-sequence/45.jpg')] bg-cover bg-center opacity-25 scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-pagani-black via-pagani-black/75 to-pagani-black/40" />

                <div className="relative z-10 max-w-screen-2xl mx-auto px-6 md:px-12 py-20 md:py-28">
                    <SectionHeader
                        eyebrow="Modena Atelier Lineup"
                        title="The Pagani Collection"
                        subtitle="Each chassis is hand-crafted in limited numbers from Carbo-Titanium and powered by bespoke twin-turbo or naturally aspirated V12 engineering."
                        align="left"
                    />

                    {/* Category Filter */}
                    <div className="flex flex-wrap gap-3">
                        {CATEGORIES.map((category) => (
                            <button
                                key={category}
                                type="button"
                                onClick={() => setActiveCategory(category)}
                                className={`px-6 py-2.5 text-xs uppercase tracking-[0.22em] font-bold border transition-all duration-300 ${
                                    activeCategory === category
                                        ? "bg-pagani-gold text-pagani-black border-pagani-gold"
                                        : "bg-pagani-black/60 text-white/70 border-white/15 hover:border-pagani-gold/60 hover:text-white backdrop-blur-md"
                                }`}
                            >
                                {category}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Vehicle Showcase Grid */}
            <section className="max-w-screen-2xl mx-auto px-6 md:px-12 py-20">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                    {filteredModels.map((model, index) => (
                        <motion.article
                            key={model.id}
                            id={model.id}
                            initial={{ opacity: 0, y: 28 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-60px" }}
                            transition={{ delay: index * 0.08, duration: 0.55 }}
                            className="group bg-[#0a0a0a] border border-white/10 hover:border-pagani-gold/60 transition-colors duration-500 flex flex-col overflow-hidden"
                        >
                            {/* Cinematic Image */}
                            <div className="relative aspect-[16/10] overflow-hidden bg-carbon">
                                <img
                                    src={model.image}
                                    alt={model.name}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-black/30" />

                                <div className="absolute top-5 left-5 flex items-center gap-2">
                                    <span className="px-3 py-1 bg-pagani-black/80 backdrop-blur-md border border-pagani-gold/40 text-pagani-gold text-[10px] font-orbitron uppercase tracking-[0.2em]">
                                        {model.category}
                                    </span>
                                </div>

                                <div className="absolute top-5 right-5 bg-pagani-black/80 backdrop-blur-md border border-white/15 px-4 py-1.5">
                                    <span className="text-[10px] uppercase tracking-[0.2em] text-white/50 block">
                                        Starting From
                                    </span>
                                    <span className="font-orbitron text-sm text-pagani-gold tracking-wider">
                                        {model.price}
                                    </span>
                                </div>
                            </div>

                            {/* Card Body */}
                            <div className="p-8 flex flex-col flex-1">
                                <p className="text-pagani-gold/80 text-xs uppercase tracking-[0.25em] mb-2">
                                    {model.tagline}
                                </p>
                                <h3 className="font-orbitron text-2xl md:text-3xl text-white uppercase tracking-[0.12em] mb-4">
                                    {model.name}
                                </h3>
                                <p className="text-white/60 text-base leading-relaxed mb-8 flex-1">
                                    {model.description}
                                </p>

                                {/* Quick-view specification strip */}
                                <div className="grid grid-cols-3 gap-4 py-5 border-y border-white/10 mb-8">
                                    <div>
                                        <span className="text-[10px] uppercase tracking-[0.2em] text-white/40 block mb-1">
                                            Output
                                        </span>
                                        <span className="font-orbitron text-sm md:text-base text-white">
                                            {model.specs.powerHp} HP
                                        </span>
                                    </div>
                                    <div>
                                        <span className="text-[10px] uppercase tracking-[0.2em] text-white/40 block mb-1">
                                            0–100 km/h
                                        </span>
                                        <span className="font-orbitron text-sm md:text-base text-white">
                                            {model.specs.zeroToHundred}
                                        </span>
                                    </div>
                                    <div>
                                        <span className="text-[10px] uppercase tracking-[0.2em] text-white/40 block mb-1">
                                            Top Speed
                                        </span>
                                        <span className="font-orbitron text-sm md:text-base text-pagani-gold">
                                            {model.specs.topSpeed}
                                        </span>
                                    </div>
                                </div>

                                {/* Actions */}
                                <div className="flex flex-wrap gap-3">
                                    <Link
                                        href={`/models/${model.id}`}
                                        className="flex-1 min-w-[150px] text-center bg-white text-pagani-black hover:bg-pagani-gold py-3.5 px-5 uppercase tracking-[0.2em] text-xs font-bold transition-colors duration-300"
                                    >
                                        Explore Model
                                    </Link>
                                    <button
                                        type="button"
                                        onClick={() => openQuickView(model)}
                                        className="px-5 py-3.5 border border-white/25 text-white hover:border-pagani-gold hover:text-pagani-gold uppercase tracking-[0.2em] text-xs font-semibold transition-colors"
                                    >
                                        Quick Specs
                                    </button>
                                    <Link
                                        href={`/configure?model=${model.id}`}
                                        className="px-5 py-3.5 border border-white/25 text-white hover:border-pagani-gold hover:text-pagani-gold uppercase tracking-[0.2em] text-xs font-semibold transition-colors"
                                    >
                                        Configure
                                    </Link>
                                </div>
                            </div>
                        </motion.article>
                    ))}
                </div>
            </section>

            {/* Quick-View Specification Modal */}
            <AnimatePresence>
                {selectedModel && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedModel(null)}
                        className="fixed inset-0 z-[100] bg-pagani-black/90 backdrop-blur-xl flex items-center justify-center p-4 md:p-8"
                    >
                        <motion.div
                            initial={{ opacity: 0, scale: 0.96, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.96, y: 20 }}
                            onClick={(e) => e.stopPropagation()}
                            className="bg-[#080808] border border-white/15 max-w-5xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
                        >
                            <div className="grid grid-cols-1 lg:grid-cols-2">
                                {/* Gallery preview */}
                                <div className="bg-carbon p-6 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-white/10">
                                    <div className="aspect-[16/10] overflow-hidden border border-white/10 mb-4">
                                        <img
                                            src={selectedModel.galleryImages[activeModalImage]}
                                            alt={selectedModel.name}
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                    <div className="grid grid-cols-3 gap-3">
                                        {selectedModel.galleryImages.map((imgSrc, i) => (
                                            <button
                                                key={imgSrc}
                                                type="button"
                                                onClick={() => setActiveModalImage(i)}
                                                className={`aspect-video overflow-hidden border transition-all ${
                                                    activeModalImage === i
                                                        ? "border-pagani-gold"
                                                        : "border-white/10 opacity-60 hover:opacity-100"
                                                }`}
                                            >
                                                <img src={imgSrc} alt="" className="w-full h-full object-cover" />
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Specs & CTA */}
                                <div className="p-8 flex flex-col">
                                    <div className="flex items-start justify-between gap-4 mb-6">
                                        <div>
                                            <span className="text-pagani-gold text-xs uppercase tracking-[0.25em]">
                                                {selectedModel.category} Specification
                                            </span>
                                            <h3 className="font-orbitron text-2xl md:text-3xl text-white uppercase tracking-widest mt-1">
                                                {selectedModel.name}
                                            </h3>
                                        </div>
                                        <button
                                            type="button"
                                            onClick={() => setSelectedModel(null)}
                                            className="p-2 border border-white/15 text-white/70 hover:text-pagani-gold hover:border-pagani-gold transition-colors"
                                            aria-label="Close specification modal"
                                        >
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                            </svg>
                                        </button>
                                    </div>

                                    <p className="text-white/65 text-sm leading-relaxed mb-6">
                                        {selectedModel.description}
                                    </p>

                                    <div className="space-y-3 border-y border-white/10 py-5 mb-6 text-sm">
                                        <div className="flex justify-between gap-4">
                                            <span className="text-white/45 uppercase tracking-widest">Engine</span>
                                            <span className="text-white text-right">{selectedModel.specs.engine}</span>
                                        </div>
                                        <div className="flex justify-between gap-4">
                                            <span className="text-white/45 uppercase tracking-widest">Power</span>
                                            <span className="text-pagani-gold font-orbitron text-right">{selectedModel.specs.power}</span>
                                        </div>
                                        <div className="flex justify-between gap-4">
                                            <span className="text-white/45 uppercase tracking-widest">Torque</span>
                                            <span className="text-white text-right">{selectedModel.specs.torque}</span>
                                        </div>
                                        <div className="flex justify-between gap-4">
                                            <span className="text-white/45 uppercase tracking-widest">Transmission</span>
                                            <span className="text-white text-right">{selectedModel.specs.transmission}</span>
                                        </div>
                                        <div className="flex justify-between gap-4">
                                            <span className="text-white/45 uppercase tracking-widest">Dry Weight</span>
                                            <span className="text-white text-right">{selectedModel.specs.weight}</span>
                                        </div>
                                    </div>

                                    <ul className="space-y-2 mb-8">
                                        {selectedModel.highlights.map((item) => (
                                            <li key={item} className="flex items-center gap-3 text-xs uppercase tracking-[0.15em] text-white/75">
                                                <span className="w-1.5 h-1.5 rounded-full bg-pagani-gold shrink-0" />
                                                <span>{item}</span>
                                            </li>
                                        ))}
                                    </ul>

                                    <div className="mt-auto flex flex-wrap gap-3">
                                        <Link
                                            href={`/configure?model=${selectedModel.id}`}
                                            className="flex-1 text-center bg-pagani-gold text-pagani-black hover:bg-white py-3.5 px-5 uppercase tracking-[0.2em] text-xs font-bold transition-colors"
                                        >
                                            Open in Configurator
                                        </Link>
                                        <Link
                                            href={`/contact?model=${encodeURIComponent(selectedModel.name)}`}
                                            className="flex-1 text-center border border-white/25 text-white hover:border-pagani-gold hover:text-pagani-gold py-3.5 px-5 uppercase tracking-[0.2em] text-xs font-semibold transition-colors"
                                        >
                                            Book Test Drive
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            <Footer />
        </main>
    );
}
