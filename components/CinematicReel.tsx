"use client";
import React, { useState, useEffect } from "react";
import { SectionHeader } from "@/components/SectionHeader";

const TOTAL_REEL_FRAMES = 240;

export const CinematicReel = () => {
    const [frame, setFrame] = useState(1);
    const [isPlaying, setIsPlaying] = useState(true);
    const [fps, setFps] = useState<12 | 24 | 30>(24);

    useEffect(() => {
        if (!isPlaying) return;
        const interval = setInterval(() => {
            setFrame((prev) => (prev >= TOTAL_REEL_FRAMES ? 1 : prev + 1));
        }, Math.round(1000 / fps));
        return () => clearInterval(interval);
    }, [isPlaying, fps]);

    return (
        <section className="bg-[#080808] py-24 border-t border-white/10 font-rajdhani">
            <div className="max-w-screen-2xl mx-auto px-6">
                <SectionHeader
                    eyebrow="Motion Showcase"
                    title="360° Track Reel"
                    subtitle="Scrub through the full 240-frame Pagani Zonda R studio sequence or switch playback telemetry speed."
                />

                <div className="max-w-5xl mx-auto border border-white/15 bg-pagani-black overflow-hidden shadow-2xl">
                    {/* Viewport */}
                    <div className="relative aspect-[16/9] bg-black overflow-hidden">
                        <img
                            src={`/images/zonda-sequence/${frame}.jpg`}
                            alt={`Zonda R motion frame ${frame}`}
                            className="w-full h-full object-contain"
                        />

                        <div className="absolute top-4 left-4 flex items-center gap-2 bg-pagani-black/80 backdrop-blur-md border border-white/15 px-3 py-1.5 text-[11px] uppercase tracking-[0.2em]">
                            <span
                                className={`w-2 h-2 rounded-full ${
                                    isPlaying ? "bg-pagani-gold animate-pulse" : "bg-white/40"
                                }`}
                            />
                            <span className="font-orbitron text-white">
                                Frame {String(frame).padStart(3, "0")} / {TOTAL_REEL_FRAMES}
                            </span>
                        </div>
                    </div>

                    {/* Controls */}
                    <div className="p-6 border-t border-white/10 flex flex-col md:flex-row items-center gap-6">
                        <button
                            type="button"
                            onClick={() => setIsPlaying((p) => !p)}
                            className="px-6 py-2.5 bg-pagani-gold text-pagani-black hover:bg-white uppercase tracking-[0.2em] text-xs font-bold transition-colors shrink-0"
                        >
                            {isPlaying ? "Pause Reel" : "Play Reel"}
                        </button>

                        <div className="flex-1 w-full flex items-center gap-4">
                            <span className="text-xs uppercase tracking-widest text-white/45 shrink-0">
                                Scrub
                            </span>
                            <input
                                type="range"
                                min={1}
                                max={TOTAL_REEL_FRAMES}
                                value={frame}
                                onChange={(e) => {
                                    setIsPlaying(false);
                                    setFrame(Number(e.target.value));
                                }}
                                aria-label="Scrub cinematic reel frame"
                                className="w-full accent-[#D4AF37] cursor-pointer"
                            />
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                            <span className="text-[11px] uppercase tracking-widest text-white/45 mr-1">
                                Speed
                            </span>
                            {([12, 24, 30] as const).map((speed) => (
                                <button
                                    key={speed}
                                    type="button"
                                    onClick={() => setFps(speed)}
                                    className={`px-3 py-1.5 text-[11px] font-orbitron border transition-colors ${
                                        fps === speed
                                            ? "border-pagani-gold text-pagani-gold bg-pagani-gold/10"
                                            : "border-white/15 text-white/60 hover:text-white"
                                    }`}
                                >
                                    {speed} FPS
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
