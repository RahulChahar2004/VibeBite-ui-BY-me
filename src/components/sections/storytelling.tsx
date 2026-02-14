"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export function Storytelling() {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"],
    });

    const y1 = useTransform(scrollYProgress, [0, 1], [100, -100]);
    const y2 = useTransform(scrollYProgress, [0, 1], [200, -200]);

    return (
        <section ref={containerRef} className="py-32 bg-cream relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 md:px-12 text-center mb-24">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-5xl font-bold font-serif mb-6"
                >
                    From Earth to Table
                </motion.h2>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                    className="max-w-2xl mx-auto text-xl text-foreground/60"
                >
                    We partner with local farmers who share our commitment to sustainable agriculture and ethical sourcing.
                </motion.p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto px-6 md:px-12 h-[600px] md:h-[800px]">
                {/* Card 1 */}
                <motion.div style={{ y: y1 }} className="self-start md:mt-20">
                    <div className="bg-cream rounded-[2rem] p-4 pb-8 shadow-lg overflow-hidden h-full">
                        <div className="h-64 rounded-2xl bg-[url('https://images.unsplash.com/photo-1595855709915-d7659687b32d?q=80&w=2670&auto=format&fit=crop')] bg-cover bg-center mb-6" />
                        <h3 className="text-2xl font-bold px-4 mb-2">Ethical Sourcing</h3>
                        <p className="px-4 text-foreground/70">Fair wages and safe working conditions for every hand that touches your food.</p>
                    </div>
                </motion.div>

                {/* Card 2 */}
                <motion.div className="self-center z-10">
                    <div className="bg-soft-green/10 rounded-[2rem] p-4 pb-8 shadow-xl overflow-hidden h-full border border-soft-green/20">
                        <div className="h-64 rounded-2xl bg-[url('https://images.unsplash.com/photo-1615811361523-6bd03d7748e7?q=80&w=2574&auto=format&fit=crop')] bg-cover bg-center mb-6" />
                        <h3 className="text-2xl font-bold px-4 mb-2">Organic Farming</h3>
                        <p className="px-4 text-foreground/70">No synthetic pesticides or fertilizers. Just pure, nutrient-rich soil.</p>
                    </div>
                </motion.div>

                {/* Card 3 */}
                <motion.div style={{ y: y2 }} className="self-end md:mb-20">
                    <div className="bg-soft-orange/10 rounded-[2rem] p-4 pb-8 shadow-lg overflow-hidden h-full border border-soft-orange/20">
                        <div className="h-64 rounded-2xl bg-[url('https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=2574&auto=format&fit=crop')] bg-cover bg-center mb-6" />
                        <h3 className="text-2xl font-bold px-4 mb-2">Zero Waste</h3>
                        <p className="px-4 text-foreground/70">Combitiming packaging and mindful distribution to minimize our footprint.</p>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
