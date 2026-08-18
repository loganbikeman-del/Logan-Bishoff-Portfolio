import { ArrowUp } from "lucide-react";

export const Footer = () => {
    return (
        <footer className="py-8 px-6 bg-card relative border-t border-border mt-12">
            <div className="container mx-auto max-w-5xl flex flex-col md:flex-row justify-between items-center gap-4">
                <p className="text-sm text-muted-foreground">
                    &copy; {new Date().getFullYear()} Logan Bishoff. All rights reserved.
                </p>
                
                <a 
                    href="#hero" 
                    aria-label="Scroll to top"
                    className="p-3 rounded-full bg-primary/10 hover:bg-primary/20 text-primary transition-colors duration-300"
                > 
                    <ArrowUp size={20} />
                </a>
            </div>
        </footer>
    );
};