"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Product } from "@/data/products";

interface ProductTextOverlaysProps {
    product: Product;
}

export default function ProductTextOverlays({ product }: ProductTextOverlaysProps) {
    const containerRef = useRef<HTMLDivElement>(null);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    // Section 1: Hero
    const s1Opacity = useTransform(scrollYProgress, [0, 0.1, 0.2], [1, 1, 0]);
    const s1Y = useTransform(scrollYProgress, [0, 0.2], [0, -50]);

    // Section 2: Features
    const s2Opacity = useTransform(scrollYProgress, [0.25, 0.35, 0.45], [0, 1, 0]);
    const s2Y = useTransform(scrollYProgress, [0.25, 0.35, 0.45], [50, 0, -50]);

    // Section 3: Refreshment
    const s3Opacity = useTransform(scrollYProgress, [0.5, 0.6, 0.7], [0, 1, 0]);
    const s3Y = useTransform(scrollYProgress, [0.5, 0.6, 0.7], [50, 0, -50]);

    // Section 4: Pure Fruit
    const s4Opacity = useTransform(scrollYProgress, [0.75, 0.85, 0.95], [0, 1, 0]);
    const s4Y = useTransform(scrollYProgress, [0.75, 0.85, 0.95], [50, 0, -50]);

    const sections = [
        { data: product.section1, opacity: s1Opacity, y: s1Y },
        { data: product.section2, opacity: s2Opacity, y: s2Y },
        { data: product.section3, opacity: s3Opacity, y: s3Y },
        { data: product.section4, opacity: s4Opacity, y: s4Y },
    ];

    return (
        <div ref={containerRef} className="absolute inset-0 pointer-events-none z-10">
            <div className="sticky top-0 h-screen w-full flex items-center justify-center">
                {sections.map((section, idx) => (
                    <motion.div
                        key={idx}
                        style={{ opacity: section.opacity, y: section.y }}
                        className="absolute inset-0 flex flex-col items-center justify-center text-center p-6"
                    >
                        <h2 className="text-6xl md:text-9xl font-syne font-black text-white uppercase tracking-tighter text-glow">
                            {section.data.title}
                        </h2>
                        <p className="text-lg md:text-xl text-white/60 mt-6 max-w-xl font-medium tracking-wide leading-relaxed">
                            {section.data.subtitle}
                        </p>
                        {idx === 0 && (
                            <div className="mt-12 flex gap-12">
                                {product.stats.map((stat, i) => (
                                    <div key={i} className="flex flex-col items-center">
                                        <span className="text-4xl font-syne font-bold text-white tracking-widest">{stat.val}</span>
                                        <span className="text-[10px] uppercase tracking-[0.4em] text-white/40 mt-2 font-bold">{stat.label}</span>
                                    </div>
                                ))}
                            </div>
                        )}
                    </motion.div>
                ))}
            </div>
        </div>
    );
}
