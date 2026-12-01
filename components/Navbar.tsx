"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import clsx from "clsx";
import { useCart } from "@/context/CartContext";
import { MODELS_LINEUP } from "@/data/automotiveData";

interface NavItem {
    label: string;
    href: string;
    dropdown?: { label: string; href: string; sub?: string }[];
}

const NAV_ITEMS: NavItem[] = [
    { label: "Home", href: "/" },
    {
        label: "Models",
        href: "/models",
        dropdown: [
            ...MODELS_LINEUP.map((m) => ({
                label: m.name,
                href: `/models/${m.id}`,
                sub: m.price,
            })),
            { label: "View All Models", href: "/models", sub: "Lineup" },
        ],
    },
    {
        label: "Performance",
        href: "/performance",
        dropdown: [
            { label: "Performance Dashboard", href: "/performance", sub: "Telemetry" },
            { label: "Technical Specs", href: "/specs", sub: "Zonda R" },
        ],
    },
    { label: "Design", href: "/design" },
    { label: "Technology", href: "/technology" },
    { label: "Configurator", href: "/configure" },
    {
        label: "Gallery",
        href: "/gallery",
        dropdown: [
            { label: "Cinematic Gallery", href: "/gallery", sub: "Stills & Reel" },
            { label: "Boutique", href: "/shop", sub: "Collection" },
        ],
    },
    { label: "About Us", href: "/about" },
    {
        label: "Contact",
        href: "/contact",
        dropdown: [
            { label: "Book a Test Drive", href: "/contact#booking", sub: "Private" },
            { label: "Global Salons", href: "/contact", sub: "Ateliers" },
        ],
    },
];

export const Navbar = () => {
    const pathname = usePathname();
    const { cartCount } = useCart();
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [openDropdown, setOpenDropdown] = useState<string | null>(null);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        handleScroll();
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav
            className={clsx(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-5 md:px-8 py-4 flex items-center justify-between",
                scrolled || mobileOpen
                    ? "bg-pagani-black/90 backdrop-blur-md border-b border-white/10"
                    : "bg-gradient-to-b from-pagani-black/80 to-transparent"
            )}
        >
            <Link
                href="/"
                className="font-orbitron text-xl md:text-2xl font-bold tracking-widest text-white uppercase shrink-0"
            >
                PAGANI<span className="text-pagani-gold">.</span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden xl:flex items-center gap-6 font-rajdhani">
                {NAV_ITEMS.map((item) => {
                    const isActive =
                        item.href === "/"
                            ? pathname === "/"
                            : pathname?.startsWith(item.href);

                    return (
                        <div
                            key={item.label}
                            className="relative"
                            onMouseEnter={() => item.dropdown && setOpenDropdown(item.label)}
                            onMouseLeave={() => setOpenDropdown(null)}
                        >
                            <Link
                                href={item.href}
                                className={clsx(
                                    "relative py-2 text-xs uppercase tracking-[0.18em] font-semibold transition-colors flex items-center gap-1",
                                    isActive
                                        ? "text-pagani-gold"
                                        : "text-white/75 hover:text-white"
                                )}
                            >
                                <span>{item.label}</span>
                                {item.dropdown && (
                                    <svg
                                        className="w-3 h-3 opacity-60"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M19 9l-7 7-7-7"
                                        />
                                    </svg>
                                )}
                                {isActive && (
                                    <motion.span
                                        layoutId="nav-active-bar"
                                        className="absolute bottom-0 left-0 right-0 h-[2px] bg-pagani-gold"
                                    />
                                )}
                            </Link>

                            {/* Dropdown */}
                            <AnimatePresence>
                                {item.dropdown && openDropdown === item.label && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 8 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: 8 }}
                                        transition={{ duration: 0.18 }}
                                        className="absolute top-full left-0 pt-3 w-64"
                                    >
                                        <div className="bg-[#080808]/95 backdrop-blur-xl border border-white/10 shadow-2xl p-2">
                                            {item.dropdown.map((sub) => (
                                                <Link
                                                    key={sub.label}
                                                    href={sub.href}
                                                    onClick={() => setOpenDropdown(null)}
                                                    className="flex items-center justify-between px-4 py-2.5 text-xs uppercase tracking-[0.15em] text-white/75 hover:text-pagani-gold hover:bg-white/5 transition-colors"
                                                >
                                                    <span>{sub.label}</span>
                                                    {sub.sub && (
                                                        <span className="text-[10px] text-white/35 font-orbitron">
                                                            {sub.sub}
                                                        </span>
                                                    )}
                                                </Link>
                                            ))}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    );
                })}
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-3 md:gap-4 shrink-0">
                <Link
                    href="/cart"
                    aria-label="Shopping Cart"
                    className="relative p-2.5 border border-white/15 hover:border-pagani-gold text-white/80 hover:text-pagani-gold transition-colors"
                >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={1.6}
                            d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                        />
                    </svg>
                    {cartCount > 0 && (
                        <span className="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-pagani-gold text-pagani-black text-[10px] font-bold flex items-center justify-center font-orbitron">
                            {cartCount}
                        </span>
                    )}
                </Link>

                <Link
                    href="/contact"
                    className="hidden sm:inline-block font-rajdhani uppercase tracking-[0.2em] px-6 py-2.5 border border-white/20 hover:border-pagani-gold hover:text-pagani-gold hover:bg-white/5 transition-colors duration-300 text-xs md:text-sm font-semibold text-white"
                >
                    Inquire
                </Link>

                {/* Mobile / Tablet Hamburger */}
                <button
                    type="button"
                    aria-label="Toggle Menu"
                    onClick={() => setMobileOpen((prev) => !prev)}
                    className="xl:hidden p-2.5 border border-white/20 text-white hover:border-pagani-gold hover:text-pagani-gold transition-colors"
                >
                    {mobileOpen ? (
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    ) : (
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                    )}
                </button>
            </div>

            {/* Mobile Drawer */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25 }}
                        className="xl:hidden absolute top-full left-0 right-0 bg-[#080808]/95 backdrop-blur-xl border-b border-white/10 overflow-hidden"
                    >
                        <div className="max-h-[80vh] overflow-y-auto px-6 py-6 flex flex-col gap-1 font-rajdhani">
                            {NAV_ITEMS.map((item) => {
                                const isActive =
                                    item.href === "/"
                                        ? pathname === "/"
                                        : pathname?.startsWith(item.href);

                                return (
                                    <Link
                                        key={item.label}
                                        href={item.href}
                                        onClick={() => setMobileOpen(false)}
                                        className={clsx(
                                            "py-3 px-4 border-l-2 uppercase tracking-[0.2em] text-sm font-semibold transition-colors",
                                            isActive
                                                ? "border-pagani-gold text-pagani-gold bg-white/5"
                                                : "border-transparent text-white/75 hover:text-white hover:border-white/30"
                                        )}
                                    >
                                        {item.label}
                                    </Link>
                                );
                            })}
                            <div className="pt-4 mt-2 border-t border-white/10 flex gap-3">
                                <Link
                                    href="/shop"
                                    onClick={() => setMobileOpen(false)}
                                    className="flex-1 text-center py-3 border border-white/20 text-white/80 hover:border-pagani-gold hover:text-pagani-gold uppercase tracking-[0.2em] text-xs font-semibold"
                                >
                                    Boutique
                                </Link>
                                <Link
                                    href="/contact"
                                    onClick={() => setMobileOpen(false)}
                                    className="flex-1 text-center py-3 bg-pagani-gold text-pagani-black uppercase tracking-[0.2em] text-xs font-bold"
                                >
                                    Book Test Drive
                                </Link>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};
