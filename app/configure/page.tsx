"use client";
import React, { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { WebGLStudio } from "@/components/WebGLStudio";
import { useCart } from "@/context/CartContext";

// Detailed Config Options
const CONFIG_OPTIONS = {
    variants: [
        { id: "zonda-r", name: "Zonda R", basePrice: 2800000, label: "6.0L NA V12 · Track" },
        { id: "huayra-r", name: "Huayra R", basePrice: 3100000, label: "6.0L V12-R · 850 HP" },
        { id: "utopia", name: "Utopia", basePrice: 2450000, label: "6.0L Twin-Turbo V12" },
    ],
    paint: [
        { id: "carbon-black", name: "Carbon Black", color: "#111111", price: 0 },
        { id: "rosso-pagani", name: "Rosso Pagani", color: "#8a0303", price: 25000 },
        { id: "liquid-gold", name: "Liquid Gold", color: "#D4AF37", price: 85000 },
        { id: "bianco-pearl", name: "Bianco Pearl", color: "#eeeeee", price: 30000 },
    ],
    wheels: [
        { id: "track-silver", name: "Track Silver", type: "Forged Alloy", color: "#888888", price: 0 },
        { id: "carbon-fiber", name: "Carbon Fiber", type: "Composite", color: "#222222", price: 45000 },
        { id: "gold-racing", name: "Gold Racing", type: "Magnesium", color: "#B8860B", price: 55000 },
    ],
    interiors: [
        { id: "nero-alcantara", name: "Nero Carbon Alcantara", trim: "Exposed Titanium Stitch", color: "#1c1c1c", price: 0 },
        { id: "cuoio-saddle", name: "Cuoio Saddle Leather", trim: "Modena Full-Grain Hide", color: "#6e4526", price: 38000 },
        { id: "oro-weave", name: "Nero & Gold Weave", trim: "Anodized Ergal Hardware", color: "#8a6c1c", price: 52000 },
    ],
    packages: [
        { id: "telemetry-pack", name: "Track Telemetry Suite", desc: "1,000 Hz data logger & pit-wall link", price: 42000 },
        { id: "aero-carbon", name: "Exposed Carbon Aero Pack", desc: "Bookmatched 45° splitter & dive planes", price: 68000 },
        { id: "inconel-exhaust", name: "Inconel 625 Exhaust", desc: "Ultra-light ceramic-coated F1 header", price: 54000 },
    ],
};

type ConfigTab = "paint" | "wheels" | "interior" | "packages" | "ai";

const AI_RECOMMENDATIONS = [
    {
        id: "rec-track",
        name: "Track Pack",
        desc: "Optimized for the Nürburgring. Carbon wheels and high-contrast paint.",
        config: { paint: CONFIG_OPTIONS.paint[1], wheels: CONFIG_OPTIONS.wheels[1] },
        image: "/images/zonda-sequence/10.jpg"
    },
    {
        id: "rec-luxury",
        name: "Luxury Carbon",
        desc: "The purest expression of Pagani aesthetics. Exposed carbon and gold.",
        config: { paint: CONFIG_OPTIONS.paint[0], wheels: CONFIG_OPTIONS.wheels[2] },
        image: "/images/zonda-sequence/110.jpg"
    }
];

function ConfigureContent() {
    const searchParams = useSearchParams();
    const modelParam = searchParams.get("model");
    const matchedVariant =
        CONFIG_OPTIONS.variants.find((v) => v.id === modelParam) ?? CONFIG_OPTIONS.variants[0];

    const { addToCart } = useCart();
    const [activeTab, setActiveTab] = useState<ConfigTab>("paint");
    const [lighting, setLighting] = useState<"studio" | "track" | "night">("studio");
    const [selectedVariant, setSelectedVariant] = useState(matchedVariant);
    const [selectedPackages, setSelectedPackages] = useState<string[]>([]);
    const [addedFeedback, setAddedFeedback] = useState(false);

    const [config, setConfig] = useState({
        paint: CONFIG_OPTIONS.paint[0],
        wheels: CONFIG_OPTIONS.wheels[0],
        interior: CONFIG_OPTIONS.interiors[0],
    });

    const packagesTotal = CONFIG_OPTIONS.packages
        .filter((pkg) => selectedPackages.includes(pkg.id))
        .reduce((sum, pkg) => sum + pkg.price, 0);

    const calculatedTotal =
        selectedVariant.basePrice +
        config.paint.price +
        config.wheels.price +
        config.interior.price +
        packagesTotal;

    const togglePackage = (id: string) => {
        setSelectedPackages((prev) =>
            prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]
        );
    };

    const handleResetConfig = () => {
        setSelectedVariant(CONFIG_OPTIONS.variants[0]);
        setLighting("studio");
        setSelectedPackages([]);
        setConfig({
            paint: CONFIG_OPTIONS.paint[0],
            wheels: CONFIG_OPTIONS.wheels[0],
            interior: CONFIG_OPTIONS.interiors[0],
        });
        setAddedFeedback(false);
    };

    const handleCheckoutPass = () => {
        addToCart({
            id: `${selectedVariant.id}-custom-${Date.now()}`,
            name: `${selectedVariant.name} Custom (${config.paint.name})`,
            price: calculatedTotal,
            image: "/images/zonda-sequence/70.jpg",
            description: `Bespoke configuration: ${config.paint.name} exterior, ${config.wheels.name} wheels, ${config.interior.name} interior.`
        });
        setAddedFeedback(true);
        setTimeout(() => setAddedFeedback(false), 3000);
    };

    return (
        <main className="bg-pagani-black min-h-screen font-rajdhani flex flex-col pt-24">
            <Navbar />

            <div className="flex-1 flex flex-col lg:flex-row w-full max-w-[2500px] mx-auto relative overflow-hidden">

                {/* Central Stage: WebGL Container */}
                <div className="flex-1 relative bg-carbon min-h-[60vh] lg:min-h-0 border-r border-white/10">

                    {/* WebGL Canvas */}
                    <WebGLStudio
                        paintColor={config.paint.color}
                        wheelColor={config.wheels.color}
                        lighting={lighting}
                    />

                    {/* Environment Lighting Controls */}
                    <div className="absolute top-24 left-8 z-20 flex flex-col gap-2">
                        <span className="text-[10px] text-white/50 tracking-widest uppercase font-orbitron mb-2">Lighting Rig</span>
                        {(["studio", "track", "night"] as const).map((mode) => (
                            <button
                                key={mode}
                                onClick={() => setLighting(mode)}
                                className={`text-left px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] transition-colors interactive border ${lighting === mode
                                    ? "bg-white text-pagani-black border-white"
                                    : "bg-pagani-black/50 text-white/50 border-white/10 hover:border-white/30 backdrop-blur-md"
                                    }`}
                            >
                                {mode}
                            </button>
                        ))}
                    </div>

                    {/* Variant Selector Pill */}
                    <div className="absolute top-24 right-8 z-20 flex flex-col items-end gap-2">
                        <span className="text-[10px] text-white/50 tracking-widest uppercase font-orbitron">Chassis Variant</span>
                        <div className="flex flex-wrap justify-end gap-2">
                            {CONFIG_OPTIONS.variants.map((variant) => (
                                <button
                                    key={variant.id}
                                    type="button"
                                    onClick={() => setSelectedVariant(variant)}
                                    className={`px-3 py-1.5 text-[11px] uppercase tracking-[0.18em] font-bold border transition-colors ${
                                        selectedVariant.id === variant.id
                                            ? "bg-pagani-gold text-pagani-black border-pagani-gold"
                                            : "bg-pagani-black/65 text-white/70 border-white/15 hover:border-pagani-gold/60 backdrop-blur-md"
                                    }`}
                                >
                                    {variant.name}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Confimation Badge Overlay */}
                    <div className="absolute bottom-10 left-10 z-20 pointer-events-none">
                        <h2 className="font-orbitron text-white text-4xl uppercase tracking-widest drop-shadow-2xl">
                            {selectedVariant.name}
                        </h2>
                        <div className="flex flex-wrap items-center gap-4 mt-4">
                            <span className="text-pagani-gold text-2xl font-orbitron tracking-widest">
                                €{calculatedTotal.toLocaleString()}
                            </span>
                            <span className="text-white/60 tracking-[0.22em] font-rajdhani text-xs uppercase bg-black/60 px-3 py-1 border border-white/10 backdrop-blur-md">
                                {config.paint.name} / {config.wheels.name} / {config.interior.name}
                            </span>
                        </div>
                    </div>
                </div>

                {/* Control Panel */}
                <div className="w-full lg:w-[450px] bg-[#050505] z-30 flex flex-col h-full right-0">

                    {/* Tabs */}
                    <div className="flex border-b border-white/10 overflow-x-auto">
                        {(["paint", "wheels", "interior", "packages", "ai"] as const).map((tab) => (
                            <button
                                key={tab}
                                className={`flex-1 min-w-[78px] py-5 px-2 text-[11px] font-bold uppercase tracking-[0.15em] transition-colors interactive ${activeTab === tab ? "text-pagani-black bg-white" : "text-white/50 hover:text-white"
                                    }`}
                                onClick={() => setActiveTab(tab)}
                            >
                                {tab === "ai" ? "AI" : tab}
                            </button>
                        ))}
                    </div>

                    {/* Options Panel */}
                    <div className="p-8 flex-1 overflow-y-auto">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeTab}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{ duration: 0.3 }}
                                className="space-y-4"
                            >

                                {activeTab === "paint" && (
                                    <>
                                        <h4 className="text-white/40 uppercase tracking-[0.2em] text-[10px] mb-6 font-orbitron">Exterior Color</h4>
                                        {CONFIG_OPTIONS.paint.map((option) => (
                                            <button
                                                key={option.id}
                                                onClick={() => setConfig({ ...config, paint: option })}
                                                className={`w-full flex items-center p-4 border interactive transition-all duration-300 ${config.paint.id === option.id
                                                    ? "border-pagani-gold bg-pagani-gold/10"
                                                    : "border-white/10 hover:border-white/30"
                                                    }`}
                                            >
                                                <div
                                                    className="w-10 h-10 rounded-full border border-white/20 shadow-inner mr-6"
                                                    style={{ backgroundColor: option.color }}
                                                />
                                                <div className="flex flex-col items-start flex-1">
                                                    <span className="text-white uppercase tracking-widest text-sm font-bold">{option.name}</span>
                                                    <span className="text-white/40 text-xs tracking-widest">
                                                        {option.price === 0 ? "Included" : `+€${option.price.toLocaleString()}`}
                                                    </span>
                                                </div>
                                            </button>
                                        ))}
                                    </>
                                )}

                                {activeTab === "wheels" && (
                                    <>
                                        <h4 className="text-white/40 uppercase tracking-[0.2em] text-[10px] mb-6 font-orbitron">Wheel Design</h4>
                                        {CONFIG_OPTIONS.wheels.map((option) => (
                                            <button
                                                key={option.id}
                                                onClick={() => setConfig({ ...config, wheels: option })}
                                                className={`w-full flex flex-col items-start p-6 border interactive transition-all duration-300 ${config.wheels.id === option.id
                                                    ? "border-pagani-gold bg-pagani-gold/10"
                                                    : "border-white/10 hover:border-white/30"
                                                    }`}
                                            >
                                                <span className="text-white uppercase tracking-widest text-sm font-bold mb-1">{option.name}</span>
                                                <span className="text-white/50 text-[10px] tracking-[0.2em] uppercase mb-4">{option.type}</span>
                                                <span className="text-pagani-gold text-xs tracking-widest font-orbitron">
                                                    {option.price === 0 ? "Standard" : `+€${option.price.toLocaleString()}`}
                                                </span>
                                            </button>
                                        ))}
                                    </>
                                )}

                                {activeTab === "interior" && (
                                    <>
                                        <h4 className="text-white/40 uppercase tracking-[0.2em] text-[10px] mb-6 font-orbitron">Interior Material</h4>
                                        {CONFIG_OPTIONS.interiors.map((option) => (
                                            <button
                                                key={option.id}
                                                onClick={() => setConfig({ ...config, interior: option })}
                                                className={`w-full flex items-center p-4 border interactive transition-all duration-300 ${config.interior.id === option.id
                                                    ? "border-pagani-gold bg-pagani-gold/10"
                                                    : "border-white/10 hover:border-white/30"
                                                    }`}
                                            >
                                                <div
                                                    className="w-10 h-10 rounded-full border border-white/20 shadow-inner mr-5 shrink-0"
                                                    style={{ backgroundColor: option.color }}
                                                />
                                                <div className="flex flex-col items-start flex-1 text-left">
                                                    <span className="text-white uppercase tracking-widest text-sm font-bold">{option.name}</span>
                                                    <span className="text-white/45 text-[11px] uppercase tracking-wider">{option.trim}</span>
                                                    <span className="text-pagani-gold text-xs tracking-widest mt-1 font-orbitron">
                                                        {option.price === 0 ? "Included" : `+€${option.price.toLocaleString()}`}
                                                    </span>
                                                </div>
                                            </button>
                                        ))}
                                    </>
                                )}

                                {activeTab === "packages" && (
                                    <>
                                        <h4 className="text-white/40 uppercase tracking-[0.2em] text-[10px] mb-6 font-orbitron">Optional Packages</h4>
                                        {CONFIG_OPTIONS.packages.map((pkg) => {
                                            const active = selectedPackages.includes(pkg.id);
                                            return (
                                                <button
                                                    key={pkg.id}
                                                    type="button"
                                                    onClick={() => togglePackage(pkg.id)}
                                                    className={`w-full flex flex-col items-start p-5 border interactive transition-all duration-300 text-left ${active
                                                        ? "border-pagani-gold bg-pagani-gold/10"
                                                        : "border-white/10 hover:border-white/30"
                                                        }`}
                                                >
                                                    <div className="flex items-center justify-between w-full mb-1">
                                                        <span className="text-white uppercase tracking-widest text-sm font-bold">{pkg.name}</span>
                                                        <span className="text-pagani-gold text-xs font-orbitron">+€{pkg.price.toLocaleString()}</span>
                                                    </div>
                                                    <span className="text-white/45 text-xs">{pkg.desc}</span>
                                                </button>
                                            );
                                        })}
                                    </>
                                )}

                                {activeTab === "ai" && (
                                    <div className="space-y-8">
                                        <h4 className="text-pagani-gold uppercase tracking-[0.2em] text-[10px] mb-6 font-orbitron flex items-center gap-2">
                                            <span className="w-2 h-2 rounded-full bg-pagani-gold animate-pulse"></span>
                                            Neural Recommendations
                                        </h4>
                                        <p className="text-white/50 text-sm tracking-widest mb-8">
                                            Select a curated specification designed by Pagani engine telemetry analysis.
                                        </p>

                                        {AI_RECOMMENDATIONS.map((rec) => (
                                            <div key={rec.id} className="border border-white/10 bg-[#0a0a0a] overflow-hidden group">
                                                <div className="aspect-video overflow-hidden">
                                                    <img src={rec.image} className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-700" alt={rec.name} />
                                                </div>
                                                <div className="p-6">
                                                    <h5 className="font-orbitron font-bold uppercase tracking-widest text-white mb-2">{rec.name}</h5>
                                                    <p className="text-white/40 text-xs leading-relaxed mb-6">{rec.desc}</p>
                                                    <button
                                                        onClick={() => setConfig({ ...config, ...rec.config })}
                                                        className="w-full border border-pagani-gold text-pagani-gold hover:bg-pagani-gold hover:text-black py-3 uppercase tracking-widest text-xs font-bold transition-colors interactive"
                                                    >
                                                        Apply Specification
                                                    </button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}

                            </motion.div>
                        </AnimatePresence>
                    </div>

                    {/* Add to Cart Terminal */}
                    <div className="p-8 border-t border-white/10 mt-auto bg-pagani-black z-40 shadow-[0_-20px_50px_rgba(0,0,0,0.5)] space-y-4">
                        {/* Selected Configuration Summary */}
                        <div className="bg-[#080808] border border-white/10 p-4 text-xs space-y-1.5">
                            <div className="flex items-center justify-between border-b border-white/10 pb-2 mb-2">
                                <span className="uppercase tracking-[0.2em] text-pagani-gold font-orbitron">
                                    Selected Specification
                                </span>
                                <button
                                    type="button"
                                    onClick={handleResetConfig}
                                    className="uppercase tracking-[0.18em] text-[10px] text-white/50 hover:text-pagani-gold transition-colors underline underline-offset-4"
                                >
                                    Reset Configuration
                                </button>
                            </div>
                            <div className="flex justify-between text-white/60">
                                <span>Variant</span>
                                <span className="text-white">{selectedVariant.name}</span>
                            </div>
                            <div className="flex justify-between text-white/60">
                                <span>Exterior / Wheels</span>
                                <span className="text-white">{config.paint.name} · {config.wheels.name}</span>
                            </div>
                            <div className="flex justify-between text-white/60">
                                <span>Interior</span>
                                <span className="text-white">{config.interior.name}</span>
                            </div>
                            <div className="flex justify-between text-white/60">
                                <span>Packages</span>
                                <span className="text-white">
                                    {selectedPackages.length === 0 ? "Standard" : `${selectedPackages.length} Selected`}
                                </span>
                            </div>
                        </div>

                        <button
                            onClick={handleCheckoutPass}
                            className="w-full bg-white text-pagani-black py-5 font-bold uppercase tracking-[0.2em] text-sm hover:bg-pagani-gold transition-colors duration-300 interactive shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:shadow-[0_0_30px_rgba(212,175,55,0.4)]"
                        >
                            {addedFeedback ? "Added to Selection" : "Assemble & Add to Cart"}
                        </button>
                        {addedFeedback && (
                            <Link
                                href="/cart"
                                className="block w-full text-center border border-pagani-gold text-pagani-gold py-3 uppercase tracking-[0.2em] text-xs font-bold hover:bg-pagani-gold hover:text-pagani-black transition-colors"
                            >
                                View Selection in Cart
                            </Link>
                        )}
                    </div>
                </div>
            </div>
        </main>
    );
}

export default function ConfigurePage() {
    return (
        <Suspense fallback={<div className="bg-pagani-black min-h-screen" />}>
            <ConfigureContent />
        </Suspense>
    );
}
