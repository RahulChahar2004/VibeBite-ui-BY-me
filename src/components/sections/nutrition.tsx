"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";

const benefits = [
    "Boosts immune system naturally",
    "Enhances mental clarity and focus",
    "Supports sustainable energy levels",
    "Promotes digestive health",
];

const macros = [
    { label: "Protein", value: 85, color: "bg-soft-green" },
    { label: "Fiber", value: 65, color: "bg-soft-orange" },
    { label: "Vitamins", value: 92, color: "bg-muted-red" },
];

export function Nutrition() {
    return (
        <section className="py-24 bg-cream overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 md:px-12 grid md:grid-cols-2 gap-16 items-center">
                {/* Left Column: Visual/Image */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="relative aspect-square md:aspect-[4/5] rounded-3xl overflow-hidden bg-card shadow-2xl"
                >
                    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=2670&auto=format&fit=crop')] bg-cover bg-center" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                </motion.div>

                {/* Right Column: Content */}
                <div className="space-y-12">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2 className="text-4xl md:text-5xl font-bold font-serif mb-6 text-foreground">
                            Fuel Your Body,<br /> <span className="text-soft-green">Feed Your Mind.</span>
                        </h2>
                        <p className="text-lg text-foreground/70 leading-relaxed">
                            Our meals are crafted not just for taste, but for total well-being.
                            Balanced macronutrients ensuring you stay energized throughout the day
                            without the crash.
                        </p>
                    </motion.div>

                    {/* Macro Bars */}
                    <div className="space-y-6">
                        {macros.map((macro, index) => (
                            <div key={index}>
                                <div className="flex justify-between mb-2">
                                    <span className="font-medium text-foreground">{macro.label}</span>
                                    <span className="text-foreground/60">{macro.value}%</span>
                                </div>
                                <div className="h-3 w-full bg-muted rounded-full overflow-hidden">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        whileInView={{ width: `${macro.value}%` }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 1, delay: 0.2 + (index * 0.1), ease: "easeOut" }}
                                        className={`h-full rounded-full ${macro.color}`}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Benefits List */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {benefits.map((benefit, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.3, delay: 0.5 + (index * 0.1) }}
                                className="flex items-center gap-3 p-4 bg-card rounded-xl shadow-sm border border-transparent hover:border-soft-green/30 transition-colors"
                            >
                                <div className="h-8 w-8 rounded-full bg-soft-green/20 flex items-center justify-center shrink-0">
                                    <Check className="h-4 w-4 text-soft-green" />
                                </div>
                                <span className="text-sm font-medium text-foreground/80">{benefit}</span>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
