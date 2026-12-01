"use client";
import React, { useRef, useEffect, useCallback } from "react";
import { MotionValue, useMotionValueEvent } from "framer-motion";

interface ZondaScrollCanvasProps {
    scrollYProgress: MotionValue<number>;
    totalFrames: number;
    imageFolderPath: string;
}

export const ZondaScrollCanvas: React.FC<ZondaScrollCanvasProps> = ({
    scrollYProgress,
    totalFrames,
    imageFolderPath,
}) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const imagesRef = useRef<(HTMLImageElement | null)[]>([]);
    const currentFrameRef = useRef<number>(0);
    const lastDrawnFrameRef = useRef<number>(-1);
    const rafIdRef = useRef<number | null>(null);

    const getFrameIndex = useCallback(
        (progress: number) => {
            if (totalFrames <= 1) return 0;
            const clamped = Math.min(1, Math.max(0, progress));
            return Math.min(totalFrames - 1, Math.max(0, Math.round(clamped * (totalFrames - 1))));
        },
        [totalFrames]
    );

    const drawFrame = useCallback((frameIndex: number, force = false) => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const images = imagesRef.current;
        let imgToDraw = images[frameIndex];

        // If target frame is still loading, fall back to nearest loaded frame
        if (!imgToDraw || !imgToDraw.complete || imgToDraw.naturalWidth === 0) {
            imgToDraw = null;
            for (let offset = 1; offset < images.length; offset++) {
                const prev = images[frameIndex - offset];
                if (prev && prev.complete && prev.naturalWidth > 0) {
                    imgToDraw = prev;
                    break;
                }
                const next = images[frameIndex + offset];
                if (next && next.complete && next.naturalWidth > 0) {
                    imgToDraw = next;
                    break;
                }
            }
            if (!imgToDraw) return;
        } else if (!force && lastDrawnFrameRef.current === frameIndex) {
            return;
        }

        const dpr = window.devicePixelRatio || 1;
        const width = canvas.clientWidth;
        const height = canvas.clientHeight;
        if (width === 0 || height === 0) return;

        const targetWidth = Math.round(width * dpr);
        const targetHeight = Math.round(height * dpr);

        if (canvas.width !== targetWidth || canvas.height !== targetHeight) {
            canvas.width = targetWidth;
            canvas.height = targetHeight;
        }

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        // Object-fit: contain logic
        const imgRatio = imgToDraw.naturalWidth / imgToDraw.naturalHeight;
        const canvasRatio = width / height;

        let drawWidth: number;
        let drawHeight: number;
        let offsetX: number;
        let offsetY: number;

        if (canvasRatio > imgRatio) {
            drawHeight = height;
            drawWidth = imgToDraw.naturalWidth * (height / imgToDraw.naturalHeight);
            offsetX = (width - drawWidth) / 2;
            offsetY = 0;
        } else {
            drawWidth = width;
            drawHeight = imgToDraw.naturalHeight * (width / imgToDraw.naturalWidth);
            offsetX = 0;
            offsetY = (height - drawHeight) / 2;
        }

        ctx.fillStyle = "#1a1a1a";
        ctx.fillRect(0, 0, width, height);
        ctx.drawImage(imgToDraw, offsetX, offsetY, drawWidth, drawHeight);

        if (imgToDraw === images[frameIndex]) {
            lastDrawnFrameRef.current = frameIndex;
        }
    }, []);

    // Pre-load all frames concurrently and draw immediately as active frame loads
    useEffect(() => {
        let cancelled = false;
        imagesRef.current = new Array(totalFrames).fill(null);
        lastDrawnFrameRef.current = -1;
        currentFrameRef.current = getFrameIndex(scrollYProgress.get());

        for (let i = 0; i < totalFrames; i++) {
            const img = new Image();
            img.decoding = "async";
            img.onload = () => {
                if (cancelled) return;
                imagesRef.current[i] = img;
                if (i === currentFrameRef.current || lastDrawnFrameRef.current === -1) {
                    drawFrame(currentFrameRef.current, true);
                }
            };
            img.src = `${imageFolderPath}/${i + 1}.jpg`;
        }

        return () => {
            cancelled = true;
            if (rafIdRef.current !== null) {
                cancelAnimationFrame(rafIdRef.current);
                rafIdRef.current = null;
            }
        };
    }, [totalFrames, imageFolderPath, scrollYProgress, getFrameIndex, drawFrame]);

    // Keep canvas sized and re-drawn on viewport / container resize
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const handleResize = () => {
            drawFrame(currentFrameRef.current, true);
        };

        const observer = new ResizeObserver(handleResize);
        observer.observe(canvas);
        window.addEventListener("resize", handleResize);

        return () => {
            observer.disconnect();
            window.removeEventListener("resize", handleResize);
        };
    }, [drawFrame]);

    useMotionValueEvent(scrollYProgress, "change", (latest) => {
        const frameIndex = getFrameIndex(latest);
        currentFrameRef.current = frameIndex;

        if (rafIdRef.current !== null) {
            cancelAnimationFrame(rafIdRef.current);
        }
        rafIdRef.current = requestAnimationFrame(() => {
            rafIdRef.current = null;
            drawFrame(currentFrameRef.current);
        });
    });

    return (
        <canvas
            ref={canvasRef}
            className="w-full h-full absolute inset-0 z-0"
            style={{ display: "block", width: "100%", height: "100%" }}
        />
    );
};
