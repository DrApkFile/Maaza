"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ShoppingCart, Sparkles } from "lucide-react";

export default function Navbar() {
    const { scrollY } = useScroll();

    const backgroundColor = useTransform(
        scrollY,
        [0, 100],
        ["rgba(255, 255, 255, 0)", "rgba(255, 255, 255, 0.05)"]
    );

    const backdropBlur = useTransform(
        scrollY,
        [0, 100],
        ["blur(0px)", "blur(20px)"]
    );

    const borderBottom = useTransform(
        scrollY,
        [0, 100],
        ["1px solid rgba(255, 255, 255, 0)", "1px solid rgba(255, 255, 255, 0.1)"]
    );

    return (
        <motion.nav
            style={{ backgroundColor, backdropFilter: backdropBlur, borderBottom }}
            className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 py-5 transition-all duration-300"
        >
            <div className="flex items-center gap-3 group cursor-pointer">
                <div className="relative">
                    <Sparkles className="w-6 h-6 text-orange-400 fill-orange-400/20" />
                    <motion.div
                        className="absolute -inset-2 bg-orange-400 opacity-20 blur-xl rounded-full"
                        animate={{ scale: [1, 1.5, 1], opacity: [0.1, 0.3, 0.1] }}
                        transition={{ duration: 4, repeat: Infinity }}
                    />
                </div>
                <span className="text-xl font-syne font-black bg-gradient-to-r from-orange-400 via-pink-400 to-orange-500 bg-clip-text text-transparent uppercase tracking-widest">
                    Kenzy Mart
                </span>
            </div>

            <div className="hidden md:flex items-center gap-10">
                {["Juices", "Story", "Health Benefits", "Shop"].map((item) => (
                    <a
                        key={item}
                        href={`#${item.toLowerCase().replace(/\s+/g, '-')}`}
                        className="text-[10px] uppercase tracking-[0.3em] font-bold text-white/50 hover:text-white transition-colors"
                    >
                        {item}
                    </a>
                ))}
            </div>

            <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 px-8 py-2.5 rounded-full bg-white text-black font-syne font-extrabold text-[10px] uppercase tracking-widest btn-glow transition-all"
            >
                <ShoppingCart className="w-3 h-3" />
                Order Now
            </motion.button>
        </motion.nav>
    );
}
