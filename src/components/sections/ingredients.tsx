"use client";

import { motion, useTransform, useScroll } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

const ingredients = [
    {
        name: "Avocado",
        image:
            "https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?q=80&w=2575&auto=format&fit=crop",
        benefits: "Healthy Fats",
        color: "bg-green-950/40",
    },
    {
        name: "Salmon",
        image:
            "https://images.unsplash.com/photo-1599084993091-1cb5c0721cc6?q=80&w=2670&auto=format&fit=crop",
        benefits: "Omega-3",
        color: "bg-orange-950/40",
    },
    {
        name: "Kale",
        image:
            "https://images.unsplash.com/photo-1524179091875-bf99a9a6daaf?q=80&w=2574&auto=format&fit=crop",
        benefits: "Vitamin K",
        color: "bg-green-950/40",
    },
    {
        name: "Blueberries",
        image:
            "https://images.unsplash.com/photo-1498557850523-fd3d118b962e?q=80&w=2669&auto=format&fit=crop",
        benefits: "Antioxidants",
        color: "bg-blue-950/40",
    },
    {
        name: "Quinoa",
        image:
            "https://images.unsplash.com/photo-1586511925558-a4c6376fe65f?q=80&w=2670&auto=format&fit=crop",
        benefits: "Complete Protein",
        color: "bg-yellow-950/40",
    },
];

export function Ingredients() {
    const targetRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: targetRef,
    });

    const x = useTransform(scrollYProgress, [0, 1], ["1%", "-65%"]);

    return (
        <section ref={targetRef} className="relative h-[300vh] bg-cream">
            <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="px-6 md:px-12 mb-12 max-w-7xl mx-auto w-full"
                >
                    <h2 className="text-4xl md:text-5xl font-bold font-serif mb-4">Core Ingredients</h2>
                    <p className="text-xl text-foreground/60">Sourced responsibly, selected for vitality.</p>
                </motion.div>

                <motion.div style={{ x }} className="flex gap-8 px-6 md:px-12 w-full">
                    {ingredients.map((item, index) => (
                        <div
                            key={index}
                            className={`group relative h-[450px] w-[350px] md:w-[450px] shrink-0 overflow-hidden rounded-3xl ${item.color} p-6 transition-transform hover:scale-[1.02]`}
                        >
                            <div className="absolute inset-0">
                                <Image
                                    src={item.image}
                                    alt={item.name}
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-110 opacity-90"
                                />
                                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors" />
                            </div>

                            <div className="relative h-full flex flex-col justify-end p-4">
                                <div className="bg-card/90 backdrop-blur-sm p-6 rounded-2xl transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                                    <h3 className="text-3xl font-bold mb-1">{item.name}</h3>
                                    <p className="text-muted-foreground font-medium">{item.benefits}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
