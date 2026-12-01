"use client";
import React from "react";
import { motion } from "framer-motion";

interface SectionHeaderProps {
    eyebrow: string;
    title: string;
    subtitle?: string;
    align?: "left" | "center";
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
    eyebrow,
    title,
    subtitle,
    align = "center",
}) => {
    const isCenter = align === "center";

    return (
        <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
            className={isCenter ? "text-center max-w-3xl mx-auto mb-16" : "mb-14 max-w-3xl"}
        >
            <div
                className={`inline-flex items-center gap-4 mb-4 text-pagani-gold ${
                    isCenter ? "justify-center" : ""
                }`}
            >
                <span className="w-10 h-px bg-pagani-gold" />
                <span className="font-rajdhani uppercase tracking-[0.3em] font-bold text-xs md:text-sm">
                    {eyebrow}
                </span>
                {isCenter && <span className="w-10 h-px bg-pagani-gold" />}
            </div>

            <h2 className="font-orbitron text-3xl md:text-5xl lg:text-6xl font-bold uppercase text-white tracking-[0.12em] leading-tight">
                {title}
            </h2>

            {subtitle && (
                <p className="mt-5 font-rajdhani text-white/60 text-base md:text-lg leading-relaxed">
                    {subtitle}
                </p>
            )}
        </motion.div>
    );
};
