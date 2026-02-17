"use client";

import { motion, useTransform, useScroll } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

const ingredients = [
    {
        name: "Paneer Pasanda",
        image:
            "https://i0.wp.com/www.foodfashionparty.com/wp-content/uploads/2020/10/paneer-pasanda-7-scaled.jpg?ssl=1",
        benefits: " Good source of calcium and protein",
        color: "bg-green-950/40",
    },
    {
        name: "Raj Kachori",
        image:
            "https://i0.wp.com/www.cookwithmanali.com/wp-content/uploads/2020/10/Raj-Kachori-Recipe-500x500.jpg?ssl=1",
        benefits: "Rich in fiber and probiotics",
        color: "bg-orange-950/40",
    },
    {
        name: "Butter Chicken",
        image:
            "https://i0.wp.com/masalaandchai.com/wp-content/uploads/2022/03/Butter-Chicken.jpg?ssl=1",
        benefits: "Provides energy and protein from chicken and fats, good for calorie needs",
        color: "bg-green-950/40",
    },
    {
        name: "Whole Roasted Chicken",
        image:
            "https://i0.wp.com/www.simplyorganic.com/media/wysiwyg/tmp/original-rotisserie-oven-whole-chicken-mobile.jpg?ssl=1",
        benefits: "High in lean protein",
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
                                    className="object-cover transition-all duration-700 group-hover:scale-110 opacity-70 group-hover:opacity-85"
                                />
                                {/* Multi-layered gradient overlay for depth */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-500" />
                                <div className="absolute inset-0 bg-black/15 group-hover:bg-black/5 transition-all duration-500" />
                            </div>

                            <div className="relative h-full flex flex-col justify-end p-4">
                                <div className="bg-card/95 backdrop-blur-md p-6 rounded-2xl transform translate-y-2 group-hover:translate-y-0 transition-all duration-300 shadow-xl border border-white/10">
                                    <h3 className="text-3xl font-bold mb-1">{item.name}</h3>
                                    <p className="text-muted-foreground font-medium opacity-90">{item.benefits}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
