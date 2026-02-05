"use client";

import { useEffect, useRef, useState } from "react";

interface W11ScrollCanvasProps {
    progress: number; // 0 to 1
}

const FRAME_COUNT = 240;
const IMAGES_DIR = "/images/w11-sequence/";

export default function W11ScrollCanvas({ progress }: W11ScrollCanvasProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [loadedCount, setLoadedCount] = useState(0);

    // Preload Images
    useEffect(() => {
        const loadedImages: HTMLImageElement[] = [];
        let count = 0;

        for (let i = 1; i <= FRAME_COUNT; i++) {
            const img = new Image();
            img.src = `${IMAGES_DIR}${i}.jpg`;
            img.onload = () => {
                count++;
                setLoadedCount(prev => prev + 1);
            };
            loadedImages.push(img);
        }
        setImages(loadedImages);
    }, []);

    // Draw Frame
    useEffect(() => {
        if (!canvasRef.current || images.length === 0) return;

        const ctx = canvasRef.current.getContext("2d");
        if (!ctx) return;

        // Calculate frame index
        let frameIndex = Math.round(progress * (FRAME_COUNT - 1));
        frameIndex = Math.max(0, Math.min(frameIndex, FRAME_COUNT - 1));

        const img = images[frameIndex];

        // Check if current frame image is loaded
        if (!img || !img.complete) return;

        // Responsive Canvas sizing
        const canvas = canvasRef.current;

        // Maintain aspect ratio and cover/contain logic
        // We want object-fit: contain behavior usually for showcasing product
        // Let's assume window size for now
        const dpr = window.devicePixelRatio || 1;
        // We rely on parent to set canvas style width/height
        const rect = canvas.getBoundingClientRect();

        // Set internal resolution
        canvas.width = rect.width * dpr;
        canvas.height = rect.height * dpr;

        ctx.scale(dpr, dpr);

        const cw = rect.width;
        const ch = rect.height;

        // Draw
        const iw = img.naturalWidth;
        const ih = img.naturalHeight;
        const scale = Math.min(cw / iw, ch / ih) * 0.9; // 0.9 for padding
        const w = iw * scale;
        const h = ih * scale;
        const x = (cw - w) / 2;
        const y = (ch - h) / 2;

        ctx.clearRect(0, 0, cw, ch);
        // Add a simple glow or shadow? optional.

        ctx.drawImage(img, x, y, w, h);

    }, [progress, images, loadedCount]); // Re-draw when progress changes or images load

    return (
        <canvas
            ref={canvasRef}
            className="w-full h-full object-contain"
        />
    );
}
