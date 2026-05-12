"use client";

import { useState, useEffect } from "react";
import { ShoppingBag, Search, Menu, X, User, Sparkles } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const { cartCount } = useCart();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header 
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-6 py-4",
          isScrolled ? "bg-background/80 backdrop-blur-xl border-b border-white/5 py-3" : "bg-transparent"
        )}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2 group cursor-pointer">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center group-hover:rotate-12 transition-transform duration-500">
              <Sparkles className="w-6 h-6 text-background" />
            </div>
            <span className="text-2xl font-black tracking-tighter text-gradient">LUMINA LUX</span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {["Store", "Discover", "Collections", "Support"].map((item) => (
              <a key={item} href="#" className="nav-link text-sm font-medium text-muted hover:text-white">
                {item}
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <button className="p-2.5 rounded-full hover:bg-white/5 text-muted hover:text-white transition-all">
              <Search className="w-5 h-5" />
            </button>
            <button className="p-2.5 rounded-full hover:bg-white/5 text-muted hover:text-white transition-all">
              <User className="w-5 h-5" />
            </button>
            <button className="relative p-2.5 rounded-full bg-primary/10 text-primary border border-primary/20 hover:bg-primary hover:text-background transition-all group">
              <ShoppingBag className="w-5 h-5" />
              <AnimatePresence>
                {cartCount > 0 && (
                  <motion.span 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute -top-1 -right-1 w-5 h-5 bg-accent text-background text-[10px] font-black rounded-full flex items-center justify-center border-2 border-background"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
            <button 
              className="md:hidden p-2.5 rounded-full hover:bg-white/5 text-muted hover:text-white transition-all"
              onClick={() => setIsMobileMenuOpen(true)}
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[60] bg-background p-10 flex flex-col gap-8 md:hidden"
          >
            <div className="flex items-center justify-between">
              <span className="text-2xl font-black text-gradient">MENU</span>
              <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 rounded-full bg-white/5">
                <X className="w-8 h-8 text-primary" />
              </button>
            </div>
            <nav className="flex flex-col gap-6">
              {["Store", "Discover", "Collections", "Support"].map((item) => (
                <a key={item} href="#" className="text-4xl font-bold hover:text-primary transition-colors">
                  {item}
                </a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
