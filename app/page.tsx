"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { products } from "@/data/products";
import Navbar from "@/components/Navbar";
import ProductBottleScroll from "@/components/ProductBottleScroll";
import ProductTextOverlays from "@/components/ProductTextOverlays";
import Footer from "@/components/Footer";
import { ChevronLeft, ChevronRight, ArrowRight, CheckCircle2, Sparkles } from "lucide-react";

const revealVariants = {
  hidden: { opacity: 0, y: 40, filter: "blur(10px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 1, ease: [0.16, 1, 0.3, 1] }
  }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  }
};

export default function Home() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const currentProduct = products[currentIndex];

  const prevIndexRef = useRef(currentIndex);
  useEffect(() => {
    if (prevIndexRef.current !== currentIndex) {
      window.scrollTo({ top: 0, behavior: "instant" });
      prevIndexRef.current = currentIndex;
    }
  }, [currentIndex]);

  const nextProduct = () => {
    setCurrentIndex((prev) => (prev + 1) % products.length);
  };

  const prevProduct = () => {
    setCurrentIndex((prev) => (prev - 1 + products.length) % products.length);
  };

  return (
    <main
      className="relative min-h-screen transition-colors duration-1000 font-inter"
      style={{ background: currentProduct.gradient }}
    >
      <Navbar />

      {/* Persistent Scrollytelling Engine */}
      <section className="relative">
        <ProductBottleScroll product={currentProduct} />
        <ProductTextOverlays key={`text-${currentProduct.id}`} product={currentProduct} />
      </section>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentProduct.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Details Section (Text Only Optimization) */}
          <section id="health-benefits" className="relative py-48 px-6 md:px-12 bg-white/5 backdrop-blur-sm">
            <div className="max-w-5xl mx-auto flex flex-col items-center text-center">
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={revealVariants}
                className="flex items-center gap-4 mb-10"
              >
                <div className="h-0.5 w-12 bg-white/30" />
                <span className="text-[10px] uppercase-tracking text-white/50">Ingredients & Sourcing</span>
                <div className="h-0.5 w-12 bg-white/30" />
              </motion.div>

              <motion.h3
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={revealVariants}
                className="text-6xl md:text-[10rem] font-syne font-black text-white mb-12 leading-[0.8] tracking-tighter"
              >
                {currentProduct.detailsSection.title}
              </motion.h3>

              <motion.p
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={revealVariants}
                className="text-2xl md:text-3xl text-white/60 leading-relaxed mb-16 max-w-3xl font-medium"
              >
                {currentProduct.detailsSection.description}
              </motion.p>

              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={staggerContainer}
                className="flex flex-wrap justify-center gap-6"
              >
                {currentProduct.features.map((feature, i) => (
                  <motion.div
                    key={i}
                    variants={revealVariants}
                    className="flex items-center gap-3 px-8 py-4 rounded-full bg-white/5 text-white/80 text-xs uppercase-tracking border border-white/10 glass"
                  >
                    <Sparkles className="w-4 h-4 text-orange-400" />
                    {feature}
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </section>

          {/* Freshness Section */}
          <section id="story" className="py-48 px-6 md:px-12">
            <div className="max-w-5xl mx-auto text-center">
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={revealVariants}
                className="flex items-center justify-center gap-4 mb-12"
              >
                <div className="h-0.5 w-12 bg-white/20" />
                <span className="text-[10px] uppercase-tracking text-white/40">Our Philosophy</span>
                <div className="h-0.5 w-12 bg-white/20" />
              </motion.div>

              <motion.h3
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={revealVariants}
                className="text-6xl md:text-9xl font-syne font-black text-white mb-12 leading-[0.8] tracking-tighter"
              >
                {currentProduct.freshnessSection.title}
              </motion.h3>

              <motion.p
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={revealVariants}
                className="text-2xl md:text-4xl text-white/50 leading-relaxed font-medium max-w-4xl mx-auto italic"
              >
                {currentProduct.freshnessSection.description}
              </motion.p>
            </div>
          </section>

          {/* Buy Now Section */}
          <section id="shop" className="py-48 px-6 md:px-12 bg-white text-black rounded-t-[120px]">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={staggerContainer}
              >
                <motion.span variants={revealVariants} className="text-orange-500 text-[10px] uppercase-tracking font-black block mb-6">Limited Batch Only</motion.span>
                <motion.h3 variants={revealVariants} className="text-7xl md:text-8xl font-syne font-black mb-10 leading-[0.85] tracking-tighter italic">Pure. Raw. {currentProduct.name}.</motion.h3>

                <motion.div variants={revealVariants} className="flex items-baseline gap-4 mb-14">
                  <span className="text-8xl md:text-9xl font-syne font-black tracking-tighter">{currentProduct.buyNowSection.price}</span>
                  <span className="text-sm uppercase-tracking text-gray-400">{currentProduct.buyNowSection.unit}</span>
                </motion.div>

                <motion.div variants={staggerContainer} className="space-y-8 mb-14">
                  <motion.div variants={revealVariants} className="flex gap-6 items-center">
                    <div className="w-16 h-16 rounded-3xl bg-orange-50 flex items-center justify-center text-orange-600 border border-orange-100 flex-shrink-0">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <div className="flex flex-col">
                      <p className="font-syne font-black text-xl uppercase tracking-tighter leading-none">Express Logistics</p>
                      <p className="text-gray-400 text-sm font-medium tracking-tight mt-1">{currentProduct.buyNowSection.deliveryPromise}</p>
                    </div>
                  </motion.div>
                  <motion.div variants={revealVariants} className="flex gap-6 items-center">
                    <div className="w-16 h-16 rounded-3xl bg-emerald-50 flex items-center justify-center text-emerald-600 border border-emerald-100 flex-shrink-0">
                      <Sparkles className="w-8 h-8" />
                    </div>
                    <div className="flex flex-col">
                      <p className="font-syne font-black text-xl uppercase tracking-tighter leading-none">Quality Purity</p>
                      <p className="text-gray-400 text-sm font-medium tracking-tight mt-1">{currentProduct.buyNowSection.returnPolicy}</p>
                    </div>
                  </motion.div>
                </motion.div>

                <motion.button
                  variants={revealVariants}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full lg:w-auto px-16 py-8 bg-black text-white rounded-[40px] font-syne font-black text-2xl flex items-center justify-center gap-6 group hover:shadow-[0_40px_80px_rgba(0,0,0,0.2)] transition-all"
                >
                  ADD TO BASKET
                  <ArrowRight className="w-8 h-8 group-hover:translate-x-3 transition-transform" />
                </motion.button>
              </motion.div>

              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={staggerContainer}
                className="grid grid-cols-2 gap-6"
              >
                {currentProduct.buyNowSection.processingParams.map((param, i) => (
                  <motion.div
                    key={i}
                    variants={revealVariants}
                    className="p-12 rounded-[50px] bg-gray-50/50 border border-gray-100 flex flex-col items-center text-center group hover:bg-white hover:shadow-2xl transition-all duration-700"
                  >
                    <div className="w-16 h-16 rounded-2xl bg-white shadow-sm flex items-center justify-center mb-8 group-hover:scale-110 group-hover:bg-orange-500 group-hover:text-white transition-all">
                      <Sparkles className="w-8 h-8 text-orange-500 group-hover:text-white" />
                    </div>
                    <span className="font-syne font-black text-lg uppercase tracking-tight leading-none">{param}</span>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </section>

          {/* Next Flavor CTA */}
          <section className="relative h-screen flex flex-col items-center justify-center bg-black overflow-hidden group cursor-pointer" onClick={nextProduct}>
            <motion.div
              className="absolute inset-0 opacity-10 transition-transform duration-1000 group-hover:scale-110"
              style={{ background: products[(currentIndex + 1) % products.length].gradient }}
            />
            <div className="relative z-10 text-center px-6">
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="text-white/40 uppercase-tracking text-sm mb-10 block"
              >
                Ready for more?
              </motion.span>
              <motion.h4
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                className="text-8xl md:text-[15rem] font-syne font-black text-white uppercase tracking-tighter mb-16 leading-[0.7] transition-all group-hover:italic"
              >
                {products[(currentIndex + 1) % products.length].name}
              </motion.h4>

              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                className="flex items-center justify-center gap-6 text-white text-sm font-black uppercase-tracking"
              >
                <span>EXPLORE THE NEXT SENSATION</span>
                <ArrowRight className="w-8 h-8 group-hover:translate-x-6 transition-transform text-orange-500" />
              </motion.div>
            </div>
          </section>
        </motion.div>
      </AnimatePresence>

      {/* Persistent Navigation Controls */}
      <div className="fixed bottom-12 left-1/2 -translate-x-1/2 z-50 flex items-center gap-8 bg-black/80 backdrop-blur-3xl p-4 rounded-full border border-white/10 shadow-[0_40px_100px_rgba(0,0,0,0.4)]">
        <button
          onClick={prevProduct}
          className="w-16 h-16 rounded-full bg-white/5 hover:bg-white text-white hover:text-black flex items-center justify-center transition-all border border-white/5"
        >
          <ChevronLeft className="w-8 h-8" />
        </button>

        <div className="flex gap-4 px-6 border-x border-white/10">
          {products.map((p, i) => (
            <button
              key={p.id}
              onClick={() => setCurrentIndex(i)}
              className={`h-2 rounded-full transition-all duration-700 ${currentIndex === i ? "bg-orange-500 w-16" : "bg-white/10 w-4 hover:bg-white/30"}`}
            />
          ))}
        </div>

        <button
          onClick={nextProduct}
          className="w-16 h-16 rounded-full bg-white/5 hover:bg-white text-white hover:text-black flex items-center justify-center transition-all border border-white/5"
        >
          <ChevronRight className="w-8 h-8" />
        </button>
      </div>

      <Footer />
    </main>
  );
}
