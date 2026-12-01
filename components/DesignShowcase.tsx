"use client";
import React, { useRef, useState } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { SectionHeader } from "@/components/SectionHeader";
import { DESIGN_PILLARS } from "@/data/automotiveData";

const MATERIALS = [
    {
        name: "Carbo-Titanium HP62",
        spec: "64,000 Nm/deg Torsional Stiffness",
        swatch: "linear-gradient(135deg, #1b1b1b 25%, #2f2f2f 50%, #161616 75%)",
        desc: "Interwoven aerospace-grade carbon fibers and titanium threads forming an ultra-light survival cell.",
    },
    {
        name: "Ergal 7075 Aluminum",
        spec: "CNC-Milled From Solid Billet",
        swatch: "linear-gradient(135deg, #c7c9cc 0%, #7d8085 55%, #d6d8db 100%)",
        desc: "Used across suspension uprights, steering column hubs, and tactile switchgear for zero mechanical flex.",
    },
    {
        name: "Modena Saddle Leather",
        spec: "Vegetable-Tanned Full Grain",
        swatch: "linear-gradient(135deg, #6e4526 0%, #432814 100%)",
        desc: "Hand-selected hides stitched with braided cord, tailored to age gracefully across decades of ownership.",
    },
    {
        name: "Inconel 625 & Titanium",
        spec: "Hydroformed Exhaust Architecture",
        swatch: "linear-gradient(135deg, #d4af37 0%, #8a6c1c 60%, #e5c663 100%)",
        desc: "Paper-thin high-temperature alloy walls tuned for acoustic purity and significant rear-overhang weight reduction.",
    },
];

const DETAIL_GALLERY = [
    { title: "Front Splitter & Canards", src: "/images/zonda-sequence/25.jpg" },
    { title: "Roof Scoop & Carbon Weave", src: "/images/zonda-sequence/85.jpg" },
    { title: "Rear Wing & Diffuser Flow", src: "/images/zonda-sequence/160.jpg" },
    { title: "Track Stance & Center-Lock Wheels", src: "/images/zonda-sequence/215.jpg" },
];

export const DesignShowcase = () => {
    const [activePillar, setActivePillar] = useState(0);
    const current = DESIGN_PILLARS[activePillar];
    const bannerRef = useRef<HTMLElement>(null);
    const { scrollYProgress } = useScroll({
        target: bannerRef,
        offset: ["start end", "end start"],
    });
    const imageY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

    return (
        <div className="font-rajdhani">
            {/* Design Pillars Interactive Section */}
            <section className="bg-[#080808] py-24 border-t border-white/10">
                <div className="max-w-screen-xl mx-auto px-6">
                    <SectionHeader
                        eyebrow="Form & Aerodynamics"
                        title="Crafted by the Wind"
                        subtitle="Explore exterior styling, haute-horlogerie cockpit ergonomics, and endurance-inspired lighting."
                    />

                    {/* Pillar Tabs */}
                    <div className="flex flex-wrap justify-center gap-3 mb-12">
                        {DESIGN_PILLARS.map((pillar, idx) => (
                            <button
                                key={pillar.title}
                                type="button"
                                onClick={() => setActivePillar(idx)}
                                className={`px-6 py-3 text-xs uppercase tracking-[0.2em] font-bold border transition-all duration-300 ${
                                    activePillar === idx
                                        ? "bg-pagani-gold text-pagani-black border-pagani-gold"
                                        : "bg-pagani-black text-white/65 border-white/15 hover:border-pagani-gold/60 hover:text-white"
                                }`}
                            >
                                {pillar.title}
                            </button>
                        ))}
                    </div>

                    <AnimatePresence mode="wait">
                        <motion.div
                            key={current.title}
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -16 }}
                            transition={{ duration: 0.3 }}
                            className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center bg-pagani-black border border-white/10 p-6 md:p-10"
                        >
                            <div className="lg:col-span-7 aspect-[16/10] overflow-hidden border border-white/10 bg-carbon">
                                <img
                                    src={current.image}
                                    alt={current.title}
                                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                                />
                            </div>

                            <div className="lg:col-span-5 space-y-6">
                                <span className="text-pagani-gold text-xs uppercase tracking-[0.25em] block">
                                    {current.subtitle}
                                </span>
                                <h3 className="font-orbitron text-3xl text-white uppercase tracking-wider">
                                    {current.title}
                                </h3>
                                <p className="text-white/65 text-base leading-relaxed">
                                    {current.description}
                                </p>
                                <ul className="space-y-3 pt-4 border-t border-white/10">
                                    {current.details.map((detail) => (
                                        <li
                                            key={detail}
                                            className="flex items-center gap-3 text-xs uppercase tracking-[0.18em] text-white/80"
                                        >
                                            <span className="w-2 h-px bg-pagani-gold" />
                                            <span>{detail}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>
            </section>

            {/* Bespoke Materials Palette */}
            <section className="bg-pagani-black py-24 border-t border-white/10">
                <div className="max-w-screen-xl mx-auto px-6">
                    <SectionHeader
                        eyebrow="Atelier Materials"
                        title="Tactile Purity"
                        subtitle="No painted plastics or synthetic veneers. Every surface reveals authentic structural alloys, weaves, and hides."
                    />

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {MATERIALS.map((mat, i) => (
                            <motion.div
                                key={mat.name}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.08, duration: 0.5 }}
                                className="bg-[#0a0a0a] border border-white/10 hover:border-pagani-gold/60 transition-colors p-6 flex flex-col"
                            >
                                <div
                                    className="h-24 w-full border border-white/15 mb-6"
                                    style={{ background: mat.swatch }}
                                />
                                <h4 className="font-orbitron text-lg text-white uppercase tracking-wider mb-1">
                                    {mat.name}
                                </h4>
                                <span className="text-pagani-gold text-[11px] uppercase tracking-[0.2em] mb-4">
                                    {mat.spec}
                                </span>
                                <p className="text-white/55 text-sm leading-relaxed">
                                    {mat.desc}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Full-Width Automotive Imagery Banner */}
            <section ref={bannerRef} className="relative h-[60vh] md:h-[75vh] overflow-hidden border-t border-white/10 flex items-center">
                <motion.img
                    style={{ y: imageY }}
                    src="/images/zonda-sequence/145.jpg"
                    alt="Pagani Zonda R full-width aerodynamic silhouette"
                    className="absolute inset-0 w-full h-[120%] -top-[10%] object-cover opacity-55"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-pagani-black via-pagani-black/55 to-transparent" />
                <div className="relative z-10 max-w-screen-xl mx-auto px-6 w-full">
                    <span className="text-pagani-gold uppercase tracking-[0.35em] text-xs font-bold block mb-4">
                        Aerodynamic Sculpture
                    </span>
                    <h3 className="font-orbitron text-3xl md:text-5xl lg:text-6xl text-white uppercase tracking-[0.12em] max-w-2xl leading-tight">
                        Every Curve Guided by Downforce
                    </h3>
                </div>
            </section>

            {/* Detail Studies */}
            <section className="bg-[#080808] py-24 border-t border-white/10">
                <div className="max-w-screen-xl mx-auto px-6">
                    <SectionHeader
                        eyebrow="Detail Studies"
                        title="Sculpted Precision"
                    />
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {DETAIL_GALLERY.map((item) => (
                            <div
                                key={item.title}
                                className="group relative aspect-[16/10] overflow-hidden border border-white/10 bg-carbon"
                            >
                                <img
                                    src={item.src}
                                    alt={item.title}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                                <div className="absolute bottom-5 left-6">
                                    <span className="font-orbitron text-sm md:text-base text-white uppercase tracking-[0.2em]">
                                        {item.title}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};
