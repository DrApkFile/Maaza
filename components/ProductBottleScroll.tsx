"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { useScroll, useTransform, motion, AnimatePresence } from "framer-motion";
import { Product } from "@/data/products";

interface ProductBottleScrollProps {
    product: Product;
}

export default function ProductBottleScroll({ product }: ProductBottleScrollProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [images, setImages] = useState<Record<string, HTMLImageElement[]>>({});
    const [loadedProducts, setLoadedProducts] = useState<Set<string>>(new Set());
    const [activeProductId, setActiveProductId] = useState(product.id);

    const totalFrames = 120;

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    const frameIndex = useTransform(scrollYProgress, [0, 1], [1, totalFrames]);

    const getImagePath = useCallback((productId: string, folderPath: string, index: number) => {
        if (productId === "mango") {
            const paddedIndex = index.toString().padStart(3, "0");
            return `${folderPath}/ezgif-frame-${paddedIndex}.jpg`;
        }
        return `${folderPath}/${index}.webp`;
    }, []);

    // Preload and cache images for the current product
    useEffect(() => {
        if (loadedProducts.has(product.id)) {
            setActiveProductId(product.id);
            return;
        }

        const loadImages = async () => {
            const loadedImages: HTMLImageElement[] = [];
            const promises = [];

            for (let i = 1; i <= totalFrames; i++) {
                const img = new Image();
                img.src = getImagePath(product.id, product.folderPath, i);

                const promise = new Promise((resolve) => {
                    img.onload = async () => {
                        if ('decode' in img) {
                            try { await img.decode(); } catch (e) { }
                        }
                        resolve(img);
                    };
                    img.onerror = resolve;
                });

                promises.push(promise);
                loadedImages.push(img);
            }

            await Promise.all(promises);
            setImages(prev => ({ ...prev, [product.id]: loadedImages }));
            setLoadedProducts(prev => new Set(prev).add(product.id));
            setActiveProductId(product.id);
        };

        loadImages();
    }, [product.id, product.folderPath, getImagePath, loadedProducts]);

    // Unified Render Logic (Cover Fit + Precision DPR)
    const drawFrame = useCallback(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d", { alpha: true });
        if (!ctx) return;

        const currentImages = images[activeProductId];
        if (!currentImages || currentImages.length === 0) return;

        const index = Math.floor(frameIndex.get()) - 1;
        const safeIndex = Math.min(Math.max(index, 0), currentImages.length - 1);
        const img = currentImages[safeIndex];

        if (img && img.complete) {
            const canvasWidth = canvas.width;
            const canvasHeight = canvas.height;
            const imgWidth = img.width;
            const imgHeight = img.height;

            // Cover Math with a slight 1% over-scale to hide potential edge artifacts
            const scale = Math.max(canvasWidth / imgWidth, canvasHeight / imgHeight) * 1.01;
            const x = (canvasWidth - imgWidth * scale) / 2;
            const y = (canvasHeight - imgHeight * scale) / 2;

            ctx.clearRect(0, 0, canvasWidth, canvasHeight);
            ctx.drawImage(img, x, y, imgWidth * scale, imgHeight * scale);
        }
    }, [images, activeProductId, frameIndex]);

    useEffect(() => {
        const unsubscribe = frameIndex.on("change", () => {
            requestAnimationFrame(drawFrame);
        });
        drawFrame();
        return () => unsubscribe();
    }, [frameIndex, drawFrame]);

    useEffect(() => {
        const handleResize = () => {
            const canvas = canvasRef.current;
            if (!canvas) return;
            const dpr = window.devicePixelRatio || 1;
            canvas.width = window.innerWidth * dpr;
            canvas.height = window.innerHeight * dpr;
            drawFrame();
        };

        window.addEventListener("resize", handleResize);
        handleResize();
        return () => window.removeEventListener("resize", handleResize);
    }, [drawFrame]);

    return (
        <div ref={containerRef} className="relative h-[500vh] w-full">
            <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden bg-transparent">
                <canvas
                    ref={canvasRef}
                    className="w-screen h-screen pointer-events-none"
                    style={{ width: '100vw', height: '100vh', display: 'block' }}
                />

                <AnimatePresence>
                    {!loadedProducts.has(product.id) && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 flex items-center justify-center bg-black/20 backdrop-blur-2xl z-20"
                        >
                            <div className="flex flex-col items-center gap-6">
                                <div className="w-16 h-16 border-4 border-orange-500 border-t-transparent rounded-full animate-spin" />
                                <span className="text-white text-sm font-black tracking-[0.3em] uppercase">Optimizing Texture Stream</span>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}
