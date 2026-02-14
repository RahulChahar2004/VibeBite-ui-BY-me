"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { useRef } from "react";

export function Hero() {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start start", "end start"],
    });

    const yText = useTransform(scrollYProgress, [0, 1], [0, 200]);
    const yImage = useTransform(scrollYProgress, [0, 1], [0, -100]);

    return (
        <section
            ref={ref}
            className="relative h-screen w-full overflow-hidden bg-cream flex items-center justify-center px-6"
        >
            <div className="absolute inset-0 z-0">
                <motion.div
                    style={{ y: yImage }}
                    className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=2680&auto=format&fit=crop')] bg-cover bg-center opacity-30"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-cream/80" />
            </div>

            <motion.div
                style={{ y: yText }}
                className="relative z-10 max-w-4xl mx-auto text-center space-y-8"
            >
                <motion.h1
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="text-6xl md:text-8xl font-bold tracking-tight text-foreground font-serif"
                >
                    Nourish. <span className="text-soft-green">Revitalize.</span>{" "}
                    <span className="text-soft-orange">Thrive.</span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                    className="text-xl md:text-2xl text-foreground/70 max-w-2xl mx-auto"
                >
                    Experience the purest ingredients nature has to offer. A culinary
                    journey for your body and soul.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                >
                    <Button size="lg" className="rounded-full text-lg px-8 py-6 h-auto">
                        Explore Menu <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                </motion.div>
            </motion.div>

            {/* Floating Elements (Abstract) */}
            <motion.div
                animate={{
                    y: [0, -20, 0],
                    rotate: [0, 5, 0],
                }}
                transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="absolute top-1/4 left-10 w-24 h-24 rounded-full bg-soft-green/20 blur-2xl pointer-events-none"
            />
            <motion.div
                animate={{
                    y: [0, 30, 0],
                    scale: [1, 1.1, 1],
                }}
                transition={{
                    duration: 7,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="absolute bottom-1/3 right-10 w-32 h-32 rounded-full bg-soft-orange/20 blur-3xl pointer-events-none"
            />
        </section>
    );
}
