"use client";

import { motion, useTransform, useScroll } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { Play, Pause, Heart, Zap, CloudRain, Music } from "lucide-react";

const moods = [
    {
        name: "Romantic Evenings",
        icon: <Heart className="w-6 h-6 text-red-400" />,
        image: "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?q=80&w=2670&auto=format&fit=crop",
        description: "Soft jazz & candlelit dinners.",
        color: "bg-red-950/40",
        tracks: ["At Last - Etta James", "Thinking Out Loud - Ed Sheeran"]
    },
    {
        name: "High Energy",
        icon: <Zap className="w-6 h-6 text-yellow-400" />,
        image: "https://i0.wp.com/images.squarespace-cdn.com/content/v1/63a297d7d6ecea12d7f5e5e5/1672905043747-2IJDP9MUFTIBKBUHBDVR/image-asset.jpeg?ssl=1",
        description: "Pump-up beats for workouts.",
        color: "bg-yellow-950/40",
        tracks: ["Stronger - Kanye West", "Eye of the Tiger - Survivor"]
    },
    {
        name: "Melancholy Moods",
        icon: <CloudRain className="w-6 h-6 text-blue-400" />,
        image: "https://images.unsplash.com/photo-1518609878373-06d740f60d8b?q=80&w=2670&auto=format&fit=crop",
        description: "Rainy days & introspection.",
        color: "bg-blue-950/40",
        tracks: ["Someone Like You - Adele", "Fix You - Coldplay"]
    },
    {
        name: "King of Pop",
        icon: <Music className="w-6 h-6 text-white" />,
        image: "https://i0.wp.com/i.pinimg.com/originals/d7/b5/c7/d7b5c745a9baf446f77c2762a50161fd.jpg?ssl=1",
        description: "The legendary hits of MJ.",
        color: "bg-purple-950/40",
        tracks: ["Billie Jean", "Smooth Criminal"]
    },
    {
        name: "Late Night Drive",
        icon: <div className="w-6 h-6 rounded-full bg-indigo-500" />,
        image: "https://images.unsplash.com/photo-1493225255756-d9584f8606e9?q=80&w=2670&auto=format&fit=crop",
        description: "Synthwave & city lights.",
        color: "bg-indigo-950/40",
        tracks: ["Midnight City - M83", "Nightcall - Kavinsky"]
    },
];

export function MoodPlaylist() {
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
                    <h2 className="text-4xl md:text-5xl font-bold font-serif mb-4 text-glow text-foreground">
                        Soundtrack Your Life
                    </h2>
                    <p className="text-xl text-foreground/60 max-w-2xl">
                        Music for every moment. Curated playlists to match your vibe,
                        from deep focus to dance floor anthems.
                    </p>
                </motion.div>

                <motion.div style={{ x }} className="flex gap-8 px-6 md:px-12 w-full">
                    {moods.map((mood, index) => (
                        <div
                            key={index}
                            className={`
                                group relative h-[500px] w-[350px] md:w-[400px] shrink-0 
                                overflow-hidden rounded-3xl ${mood.color} 
                                border border-white/5 hover:border-white/20 box-glow
                                transition-all duration-500 hover:scale-[1.02]
                            `}
                        >
                            {/* Background Image */}
                            <div className="absolute inset-0">
                                <Image
                                    src={mood.image}
                                    alt={mood.name}
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-110 opacity-60 mix-blend-overlay"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                            </div>

                            {/* Content */}
                            <div className="relative h-full flex flex-col justify-end p-8">
                                <div className="mb-auto pt-4 flex justify-between items-start opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    <div className="p-3 rounded-full bg-white/10 backdrop-blur-md border border-white/10">
                                        {mood.icon}
                                    </div>
                                    <button className="p-3 rounded-full bg-primary text-background hover:scale-110 transition-transform">
                                        <Play className="w-5 h-5 fill-current ml-0.5" />
                                    </button>
                                </div>

                                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                    <h3 className="text-3xl font-bold mb-2 text-white font-serif">{mood.name}</h3>
                                    <p className="text-white/70 mb-6 font-medium">{mood.description}</p>

                                    <div className="space-y-3">
                                        {mood.tracks.map((track, i) => (
                                            <div key={i} className="flex items-center gap-3 text-sm text-white/60 bg-white/5 p-2 rounded-lg backdrop-blur-sm">
                                                <Music className="w-3 h-3" />
                                                <span>{track}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
