export function Footer() {
    return (
        <footer className="bg-cream py-12 border-t border-black/5">
            <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-6">
                <div className="text-2xl font-bold font-serif tracking-tight">
                    Nourish.
                </div>

                <div className="flex gap-8 text-foreground/60">
                    <a href="#" className="hover:text-foreground transition-colors">About</a>
                    <a href="#" className="hover:text-foreground transition-colors">Menu</a>
                    <a href="#" className="hover:text-foreground transition-colors">Sourcing</a>
                    <a href="#" className="hover:text-foreground transition-colors">Contact</a>
                </div>

                <div className="text-sm text-foreground/40">
                    © {new Date().getFullYear()} Nourish Inc. All rights reserved.
                </div>
            </div>
        </footer>
    );
}
