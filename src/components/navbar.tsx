"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export function Navbar() {
    return (
        <motion.nav
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="fixed top-0 left-0 right-0 z-50 flex items-center justify-around px-6 py-4 bg-cream/80 backdrop-blur-md border-b border-black/5"
        >
            <Link href="/" className="text-2xl font-bold font-serif tracking-tight text-foreground">
                VibeBite
            </Link>

            <div className="hidden md:flex items-center gap-8">
                <Link href="/about" className="text-foreground/70 hover:text-foreground transition-colors font-medium">
                    About Us
                </Link>
                <Link href="/contact" className="text-foreground/70 hover:text-foreground transition-colors font-medium">
                    Contact Us
                </Link>
            </div>

            <div className="flex items-center gap-4">
                <Button variant="ghost" className="hidden md:inline-flex">
                    Sign In
                </Button>
                <Button className="rounded-full px-6">
                    Login
                </Button>
            </div>
        </motion.nav>
    );
}
