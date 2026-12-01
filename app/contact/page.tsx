"use client";
import React, { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SectionHeader } from "@/components/SectionHeader";
import { DEALERSHIPS, MODELS_LINEUP } from "@/data/automotiveData";

function BookingFormContent() {
    const searchParams = useSearchParams();
    const initialModel = searchParams.get("model") || MODELS_LINEUP[0].name;

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        model: initialModel,
        date: "",
        dealership: DEALERSHIPS[0].city,
        experienceType: "Private Track & Atelier Drive",
        notes: "",
    });
    const [submittedRef, setSubmittedRef] = useState<string | null>(null);
    const [errors, setErrors] = useState<Record<string, string>>({});

    const validateForm = () => {
        const nextErrors: Record<string, string> = {};
        if (formData.name.trim().length < 2) {
            nextErrors.name = "Please enter your full name.";
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
            nextErrors.email = "Please enter a valid email address.";
        }
        if (formData.phone.replace(/\D/g, "").length < 7) {
            nextErrors.phone = "Please enter a valid contact number (at least 7 digits).";
        }
        if (!formData.date) {
            nextErrors.date = "Please select a preferred booking date.";
        }
        setErrors(nextErrors);
        return Object.keys(nextErrors).length === 0;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!validateForm()) return;
        const code = `PGN-${String(Date.now()).slice(-5)}`;
        setSubmittedRef(code);
    };

    const handleReset = () => {
        setSubmittedRef(null);
        setErrors({});
        setFormData({
            name: "",
            email: "",
            phone: "",
            model: initialModel,
            date: "",
            dealership: DEALERSHIPS[0].city,
            experienceType: "Private Track & Atelier Drive",
            notes: "",
        });
    };

    return (
        <div id="booking" className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Booking Form / Confirmation */}
            <div className="lg:col-span-7 bg-[#080808] border border-white/10 p-8 md:p-12">
                <AnimatePresence mode="wait">
                    {!submittedRef ? (
                        <motion.form
                            key="booking-form"
                            noValidate
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -12 }}
                            onSubmit={handleSubmit}
                            className="space-y-7"
                        >
                            <div>
                                <span className="text-pagani-gold text-xs uppercase tracking-[0.28em] font-bold block mb-2">
                                    Private Appointment
                                </span>
                                <h2 className="font-orbitron text-2xl md:text-3xl text-white uppercase tracking-wider">
                                    Book a Test Drive
                                </h2>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="flex flex-col">
                                    <label className="text-white/45 uppercase tracking-widest text-xs mb-2">
                                        Full Name
                                    </label>
                                    <input
                                        type="text"
                                        value={formData.name}
                                        onChange={(e) => {
                                            setFormData({ ...formData, name: e.target.value });
                                            if (errors.name) setErrors({ ...errors, name: "" });
                                        }}
                                        placeholder="Horacio Rossi"
                                        className={`bg-pagani-black border px-4 py-3 text-white focus:outline-none transition-colors placeholder-white/25 ${
                                            errors.name ? "border-red-400" : "border-white/15 focus:border-pagani-gold"
                                        }`}
                                    />
                                    {errors.name && (
                                        <span className="text-red-400 text-xs mt-1.5 tracking-wider">{errors.name}</span>
                                    )}
                                </div>

                                <div className="flex flex-col">
                                    <label className="text-white/45 uppercase tracking-widest text-xs mb-2">
                                        Email Address
                                    </label>
                                    <input
                                        type="email"
                                        value={formData.email}
                                        onChange={(e) => {
                                            setFormData({ ...formData, email: e.target.value });
                                            if (errors.email) setErrors({ ...errors, email: "" });
                                        }}
                                        placeholder="client@atelier.it"
                                        className={`bg-pagani-black border px-4 py-3 text-white focus:outline-none transition-colors placeholder-white/25 ${
                                            errors.email ? "border-red-400" : "border-white/15 focus:border-pagani-gold"
                                        }`}
                                    />
                                    {errors.email && (
                                        <span className="text-red-400 text-xs mt-1.5 tracking-wider">{errors.email}</span>
                                    )}
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="flex flex-col">
                                    <label className="text-white/45 uppercase tracking-widest text-xs mb-2">
                                        Phone Number
                                    </label>
                                    <input
                                        type="tel"
                                        value={formData.phone}
                                        onChange={(e) => {
                                            setFormData({ ...formData, phone: e.target.value });
                                            if (errors.phone) setErrors({ ...errors, phone: "" });
                                        }}
                                        placeholder="+39 059 000 0000"
                                        className={`bg-pagani-black border px-4 py-3 text-white focus:outline-none transition-colors placeholder-white/25 ${
                                            errors.phone ? "border-red-400" : "border-white/15 focus:border-pagani-gold"
                                        }`}
                                    />
                                    {errors.phone && (
                                        <span className="text-red-400 text-xs mt-1.5 tracking-wider">{errors.phone}</span>
                                    )}
                                </div>

                                <div className="flex flex-col">
                                    <label className="text-white/45 uppercase tracking-widest text-xs mb-2">
                                        Preferred Date
                                    </label>
                                    <input
                                        type="date"
                                        value={formData.date}
                                        onChange={(e) => {
                                            setFormData({ ...formData, date: e.target.value });
                                            if (errors.date) setErrors({ ...errors, date: "" });
                                        }}
                                        className={`bg-pagani-black border px-4 py-3 text-white focus:outline-none transition-colors ${
                                            errors.date ? "border-red-400" : "border-white/15 focus:border-pagani-gold"
                                        }`}
                                    />
                                    {errors.date && (
                                        <span className="text-red-400 text-xs mt-1.5 tracking-wider">{errors.date}</span>
                                    )}
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="flex flex-col">
                                    <label className="text-white/45 uppercase tracking-widest text-xs mb-2">
                                        Preferred Model
                                    </label>
                                    <select
                                        value={formData.model}
                                        onChange={(e) => setFormData({ ...formData, model: e.target.value })}
                                        className="bg-pagani-black border border-white/15 px-4 py-3 text-white focus:outline-none focus:border-pagani-gold transition-colors"
                                    >
                                        {MODELS_LINEUP.map((m) => (
                                            <option key={m.id} value={m.name}>
                                                {m.name}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div className="flex flex-col">
                                    <label className="text-white/45 uppercase tracking-widest text-xs mb-2">
                                        Atelier / Dealership
                                    </label>
                                    <select
                                        value={formData.dealership}
                                        onChange={(e) => setFormData({ ...formData, dealership: e.target.value })}
                                        className="bg-pagani-black border border-white/15 px-4 py-3 text-white focus:outline-none focus:border-pagani-gold transition-colors"
                                    >
                                        {DEALERSHIPS.map((d) => (
                                            <option key={d.city} value={d.city}>
                                                {d.city}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <div className="flex flex-col">
                                <label className="text-white/45 uppercase tracking-widest text-xs mb-2">
                                    Commission Notes (Optional)
                                </label>
                                <textarea
                                    rows={3}
                                    value={formData.notes}
                                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                                    placeholder="Share preferred driving environment, bespoke trim interests, or private viewing requests."
                                    className="bg-pagani-black border border-white/15 px-4 py-3 text-white focus:outline-none focus:border-pagani-gold transition-colors placeholder-white/25"
                                />
                            </div>

                            <button
                                type="submit"
                                className="w-full bg-pagani-gold text-pagani-black hover:bg-white py-4 uppercase tracking-[0.22em] text-xs font-bold transition-colors duration-300 shadow-[0_0_25px_rgba(212,175,55,0.3)]"
                            >
                                Confirm Private Test Drive Request
                            </button>
                        </motion.form>
                    ) : (
                        <motion.div
                            key="booking-confirmation"
                            initial={{ opacity: 0, scale: 0.96 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="py-8 text-center"
                        >
                            <div className="w-16 h-16 rounded-full border border-pagani-gold bg-pagani-gold/10 flex items-center justify-center mx-auto mb-6">
                                <svg className="w-8 h-8 text-pagani-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                </svg>
                            </div>

                            <span className="text-pagani-gold text-xs uppercase tracking-[0.28em] font-bold block mb-2">
                                Request Registered · #{submittedRef}
                            </span>
                            <h3 className="font-orbitron text-2xl md:text-3xl text-white uppercase tracking-wider mb-4">
                                Concierge Confirmation
                            </h3>
                            <p className="text-white/60 text-base max-w-md mx-auto mb-8">
                                Thank you, {formData.name}. Our {formData.dealership} specialist will confirm your private {formData.model} session for {formData.date}.
                            </p>

                            <div className="bg-pagani-black border border-white/10 p-6 text-left text-sm space-y-2 max-w-md mx-auto mb-8">
                                <div className="flex justify-between">
                                    <span className="text-white/45 uppercase tracking-widest">Vehicle</span>
                                    <span className="text-white">{formData.model}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-white/45 uppercase tracking-widest">Location</span>
                                    <span className="text-white">{formData.dealership}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-white/45 uppercase tracking-widest">Requested Date</span>
                                    <span className="text-pagani-gold font-orbitron">{formData.date}</span>
                                </div>
                            </div>

                            <div className="flex flex-wrap justify-center gap-4">
                                <button
                                    type="button"
                                    onClick={handleReset}
                                    className="px-6 py-3 border border-white/25 text-white hover:border-pagani-gold hover:text-pagani-gold uppercase tracking-[0.2em] text-xs font-semibold transition-colors"
                                >
                                    Schedule Another
                                </button>
                                <Link
                                    href="/models"
                                    className="px-6 py-3 bg-white text-pagani-black hover:bg-pagani-gold uppercase tracking-[0.2em] text-xs font-bold transition-colors"
                                >
                                    Explore Lineup
                                </Link>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* Global Dealerships */}
            <div className="lg:col-span-5 space-y-6">
                <div className="bg-[#080808] border border-white/10 p-8">
                    <span className="text-pagani-gold text-xs uppercase tracking-[0.28em] font-bold block mb-2">
                        Global Network
                    </span>
                    <h3 className="font-orbitron text-2xl text-white uppercase tracking-wider mb-6">
                        Ateliers & Salons
                    </h3>

                    <div className="space-y-6 divide-y divide-white/10">
                        {DEALERSHIPS.map((dealer) => (
                            <div key={dealer.city} className="pt-5 first:pt-0">
                                <h4 className="font-orbitron text-base text-white uppercase tracking-wider mb-1">
                                    {dealer.city}
                                </h4>
                                <p className="text-white/60 text-sm mb-1">{dealer.address}</p>
                                <div className="flex flex-wrap justify-between gap-2 text-xs text-pagani-gold tracking-widest uppercase">
                                    <span>{dealer.phone}</span>
                                    <span className="text-white/40">{dealer.hours}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default function ContactPage() {
    return (
        <main className="bg-pagani-black min-h-screen pt-28 font-rajdhani">
            <Navbar />

            <section className="max-w-screen-2xl mx-auto px-6 md:px-12 py-16 md:py-24">
                <SectionHeader
                    eyebrow="Private Concierge"
                    title="Contact & Test Drive"
                    subtitle="Arrange a confidential vehicle commissioning consultation or private track experience with Pagani Automobili."
                    align="left"
                />

                <Suspense fallback={<div className="text-white/50 py-12">Loading concierge booking...</div>}>
                    <BookingFormContent />
                </Suspense>
            </section>

            <Footer />
        </main>
    );
}
