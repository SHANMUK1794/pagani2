"use client";
import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SectionHeader } from "@/components/SectionHeader";
import { ABOUT_TIMELINE } from "@/data/automotiveData";

const ACHIEVEMENTS = [
    { metric: "6:47.50", label: "Nürburgring Nordschleife", note: "Zonda R Lap Record" },
    { metric: "100%", label: "Hand-Built in Modena", note: "San Cesario sul Panaro" },
    { metric: "64,000", label: "Nm/deg Rigidity", note: "Carbo-Titanium Monocoque" },
    { metric: "< 40", label: "Chassis Per Year", note: "Bespoke Commission Only" },
];

export default function AboutPage() {
    return (
        <main className="bg-pagani-black min-h-screen pt-28 font-rajdhani">
            <Navbar />

            {/* Heritage Hero */}
            <section className="relative border-b border-white/10 overflow-hidden">
                <div className="absolute inset-0 bg-[url('/images/zonda-sequence/190.jpg')] bg-cover bg-center opacity-20" />
                <div className="absolute inset-0 bg-gradient-to-t from-pagani-black via-pagani-black/80 to-pagani-black/40" />

                <div className="relative z-10 max-w-screen-2xl mx-auto px-6 md:px-12 py-20 md:py-28">
                    <SectionHeader
                        eyebrow="Modena Heritage"
                        title="Art & Science"
                        subtitle="Guided by Leonardo da Vinci's conviction that Art and Science can walk hand in hand, Pagani Automobili crafts hypercars that unite mechanical engineering with timeless sculpture."
                        align="left"
                    />
                </div>
            </section>

            {/* Philosophy Split */}
            <section id="philosophy" className="max-w-screen-2xl mx-auto px-6 md:px-12 py-24">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -24 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="lg:col-span-6 space-y-6"
                    >
                        <span className="text-pagani-gold uppercase tracking-[0.3em] text-xs font-bold block">
                            Engineering Philosophy
                        </span>
                        <h3 className="font-orbitron text-3xl md:text-4xl text-white uppercase tracking-wider">
                            Obsession in Every Fastener
                        </h3>
                        <p className="text-white/65 text-lg leading-relaxed">
                            In Modena&apos;s Motor Valley, every Pagani titanium bolt is laser-engraved with the marque emblem, every carbon weave is bookmatched symmetrically along the centerline, and every V12 exhaust is tuned like a wind instrument.
                        </p>
                        <p className="text-white/55 text-base leading-relaxed">
                            Rather than chasing mass-production automation, master artisans dedicate thousands of hours to each monocoque so the driver experiences unfiltered road feel and enduring mechanical beauty.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 24 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="lg:col-span-6 aspect-[16/10] border border-white/15 bg-carbon overflow-hidden"
                    >
                        <img
                            src="/images/zonda-sequence/70.jpg"
                            alt="Pagani Modena Craftsmanship"
                            className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                        />
                    </motion.div>
                </div>
            </section>

            {/* Achievements */}
            <section className="bg-[#080808] py-20 border-y border-white/10">
                <div className="max-w-screen-2xl mx-auto px-6 md:px-12">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {ACHIEVEMENTS.map((item, i) => (
                            <motion.div
                                key={item.label}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.08, duration: 0.45 }}
                                className="p-8 bg-pagani-black border border-white/10 text-center"
                            >
                                <div className="font-orbitron text-3xl md:text-4xl text-pagani-gold font-bold mb-2">
                                    {item.metric}
                                </div>
                                <div className="text-white uppercase tracking-[0.18em] text-sm font-bold mb-1">
                                    {item.label}
                                </div>
                                <div className="text-white/45 text-xs uppercase tracking-widest">
                                    {item.note}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Milestones Timeline */}
            <section id="milestones" className="max-w-screen-xl mx-auto px-6 md:px-12 py-24">
                <SectionHeader
                    eyebrow="Chronicle"
                    title="Atelier Milestones"
                    subtitle="Three decades of lightweight composite breakthroughs and iconic V12 machines."
                />

                <div className="space-y-8 border-l border-pagani-gold/30 pl-8 md:pl-12 ml-2">
                    {ABOUT_TIMELINE.map((milestone, i) => (
                        <motion.div
                            key={milestone.year}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1, duration: 0.5 }}
                            className="relative bg-[#0a0a0a] border border-white/10 p-8 hover:border-pagani-gold/50 transition-colors"
                        >
                            <span className="absolute -left-[41px] md:-left-[57px] top-9 w-4 h-4 rounded-full bg-pagani-black border-2 border-pagani-gold" />
                            <span className="font-orbitron text-pagani-gold text-sm tracking-[0.25em] block mb-2">
                                {milestone.year}
                            </span>
                            <h4 className="font-orbitron text-xl md:text-2xl text-white uppercase tracking-wider mb-3">
                                {milestone.title}
                            </h4>
                            <p className="text-white/60 text-base leading-relaxed">
                                {milestone.description}
                            </p>
                        </motion.div>
                    ))}
                </div>

                <div className="mt-16 text-center flex flex-wrap justify-center gap-4">
                    <Link
                        href="/models"
                        className="bg-white text-pagani-black hover:bg-pagani-gold px-8 py-4 uppercase tracking-[0.2em] text-xs font-bold transition-colors"
                    >
                        Explore Lineup
                    </Link>
                    <Link
                        href="/contact"
                        className="border border-pagani-gold text-pagani-gold hover:bg-pagani-gold hover:text-pagani-black px-8 py-4 uppercase tracking-[0.2em] text-xs font-bold transition-colors"
                    >
                        Visit the Atelier
                    </Link>
                </div>
            </section>

            <Footer />
        </main>
    );
}
