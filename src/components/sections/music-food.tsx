"use client";

import { motion } from "framer-motion";
import { Play, Pause, Music2, Disc3 } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

const musicPairings = [
    {
        id: 1,
        genre: "Lo-Fi Beats",
        song: "Rainy Day Ramen",
        artist: "Chill Hopper",
        food: "Spicy Miso Ramen",
        description: "Warm, comforting broth for a relaxed, introspective mood.",
        image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?q=80&w=2000&auto=format&fit=crop",
        color: "from-blue-900/40 to-purple-900/40",
        audioBarColor: "bg-blue-400"
    },
    {
        id: 2,
        genre: "Jazz Lounge",
        song: "Midnight Espresso",
        artist: "The Smooth Trio",
        food: "Dark Chocolate Truffles",
        description: "Sophisticated bitterness to match the complex chords.",
        image: "https://images.unsplash.com/photo-1548848221-0c2e497ed557?q=80&w=2000&auto=format&fit=crop",
        color: "from-amber-900/40 to-red-900/40",
        audioBarColor: "bg-amber-500"
    },
    {
        id: 3,
        genre: "Indie Pop",
        song: "Sunny Side Up",
        artist: "The Daydreamers",
        food: "Avocado Toast with Honey",
        description: "Bright, fresh textures for a cheerful, upbeat rhythm.",
        image: "https://images.unsplash.com/photo-1588137372308-15f75323a675?q=80&w=2000&auto=format&fit=crop",
        color: "from-green-900/40 to-yellow-900/40",
        audioBarColor: "bg-green-400"
    },
    {
        id: 4,
        genre: "Deep House",
        song: "Neon Nights",
        artist: "Cyber Pulse",
        food: "Sushi Platter & Sake",
        description: "Clean, sharp flavors to cut through the bass.",
        image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?q=80&w=2000&auto=format&fit=crop",
        color: "from-pink-900/40 to-cyan-900/40",
        audioBarColor: "bg-pink-500"
    }
];

export function MusicFood() {
    const [activeTrack, setActiveTrack] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);

    return (
        <section className="py-24 bg-cream overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 md:px-12">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16 text-center"
                >
                    <h2 className="text-4xl md:text-5xl font-bold font-serif mb-4 text-glow text-foreground">
                        Sonic Seasonings
                    </h2>
                    <p className="text-xl text-foreground/60 max-w-2xl mx-auto">
                        We analyze your music taste to curate the perfect meal.
                        Because good food sounds better with the right track.
                    </p>
                </motion.div>

                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Left: Interactive Player List */}
                    <div className="space-y-4">
                        {musicPairings.map((track, index) => (
                            <motion.div
                                key={track.id}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                onClick={() => { setActiveTrack(index); setIsPlaying(true); }}
                                className={`
                                    cursor-pointer p-6 rounded-2xl transition-all duration-300 border
                                    flex items-center gap-6 group hover:scale-[1.02]
                                    ${activeTrack === index
                                        ? "bg-card border-primary/30 box-glow scale-[1.02]"
                                        : "bg-card/50 border-transparent hover:bg-card hover:border-white/10"
                                    }
                                `}
                            >
                                <div className={`
                                    relative w-16 h-16 rounded-xl flex items-center justify-center shrink-0 overflow-hidden
                                    ${activeTrack === index ? "bg-primary/20 text-primary" : "bg-muted text-foreground/40"}
                                `}>
                                    {activeTrack === index && isPlaying ? (
                                        <div className="flex gap-1 items-end h-6 pb-1">
                                            {[1, 2, 3, 4].map((bar) => (
                                                <motion.div
                                                    key={bar}
                                                    animate={{ height: [4, 16, 8, 20, 4] }}
                                                    transition={{
                                                        duration: 0.5,
                                                        repeat: Infinity,
                                                        repeatType: "reverse",
                                                        delay: bar * 0.1
                                                    }}
                                                    className={`w-1 rounded-full ${track.audioBarColor}`}
                                                />
                                            ))}
                                        </div>
                                    ) : (
                                        <Music2 className="w-8 h-8" />
                                    )}
                                </div>

                                <div className="flex-1">
                                    <div className="flex justify-between items-start mb-1">
                                        <h3 className={`font-bold text-lg ${activeTrack === index ? "text-primary text-glow" : "text-foreground"}`}>
                                            {track.song}
                                        </h3>
                                        <span className="text-xs font-mono px-2 py-1 rounded-full bg-muted text-foreground/60">
                                            {track.genre}
                                        </span>
                                    </div>
                                    <p className="text-sm text-foreground/60">{track.artist}</p>
                                </div>

                                <div className={`
                                    w-10 h-10 rounded-full flex items-center justify-center transition-colors
                                    ${activeTrack === index ? "bg-primary text-background" : "bg-muted hover:bg-white/10"}
                                `}>
                                    {activeTrack === index && isPlaying ? (
                                        <Pause className="w-4 h-4 fill-current" />
                                    ) : (
                                        <Play className="w-4 h-4 fill-current ml-0.5" />
                                    )}
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Right: Album/Food Visualization */}
                    <div className="relative h-[600px] w-full">
                        {musicPairings.map((track, index) => (
                            <motion.div
                                key={track.id}
                                initial={{ opacity: 0, scale: 0.8, rotate: 10 }}
                                animate={{
                                    opacity: activeTrack === index ? 1 : 0,
                                    scale: activeTrack === index ? 1 : 0.8,
                                    rotate: activeTrack === index ? 0 : 10,
                                    zIndex: activeTrack === index ? 10 : 0
                                }}
                                transition={{ duration: 0.5, type: "spring" }}
                                className="absolute inset-0"
                            >
                                <div className={`
                                    relative w-full h-full rounded-3xl overflow-hidden border border-white/10 shadow-2xl
                                    bg-gradient-to-br ${track.color}
                                `}>
                                    {/* Background Image with Overlay */}
                                    <Image
                                        src={track.image}
                                        alt={track.food}
                                        fill
                                        className="object-cover opacity-60 mix-blend-overlay"
                                    />

                                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

                                    {/* Content Overlay */}
                                    <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12">
                                        <motion.div
                                            initial={{ y: 20, opacity: 0 }}
                                            animate={{ y: activeTrack === index ? 0 : 20, opacity: activeTrack === index ? 1 : 0 }}
                                            transition={{ delay: 0.2 }}
                                        >
                                            <div className="flex items-center gap-4 mb-6">
                                                <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center bg-white/10 backdrop-blur-md">
                                                    <Disc3 className={`w-6 h-6 animate-spin-slow ${activeTrack === index && isPlaying ? "animate-spin" : ""}`} />
                                                </div>
                                                <div className="h-px flex-1 bg-white/20" />
                                                <span className="text-sm font-medium tracking-widest uppercase text-white/80">
                                                    Now Pairing
                                                </span>
                                            </div>

                                            <h3 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4 leading-tight">
                                                {track.food}
                                            </h3>
                                            <p className="text-lg text-white/80 leading-relaxed max-w-md">
                                                {track.description}
                                            </p>

                                            <button className="mt-8 px-8 py-3 bg-white text-black rounded-full font-medium hover:bg-accent transition-colors">
                                                Order This Combo
                                            </button>
                                        </motion.div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
