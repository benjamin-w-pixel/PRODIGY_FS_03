"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProductCard from "@/components/ProductCard";
import { Product } from "@/context/CartContext";
import { motion } from "framer-motion";
import { Cpu, Zap, Shield, Rocket } from "lucide-react";

const PRODUCTS: Product[] = [
  {
    id: "1",
    name: "Neural Link v4",
    price: 1299,
    category: "Neural",
    image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&q=80&w=600",
    description: "Direct brain-computer interface with 99.9% precision and ultra-low latency."
  },
  {
    id: "2",
    name: "Aero Pods Max",
    price: 549,
    category: "Audio",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=600",
    description: "Immersive spatial audio with adaptive noise cancellation and 50h battery life."
  },
  {
    id: "3",
    name: "Cyber Watch Pro",
    price: 899,
    category: "Wearable",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=600",
    description: "Holographic display with health monitoring and satellite connectivity."
  },
  {
    id: "4",
    name: "Vortex Console",
    price: 499,
    category: "Gaming",
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&q=80&w=600",
    description: "Next-gen gaming experience with 16k resolution support and haptic feedback."
  },
  {
    id: "5",
    name: "Titan Laptop",
    price: 2499,
    category: "Computing",
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&q=80&w=600",
    description: "Powered by AI-driven chips for extreme multitasking and creative workflows."
  },
  {
    id: "6",
    name: "Prism Camera",
    price: 1599,
    category: "Photography",
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=600",
    description: "Capture the unseen with 200MP sensor and intelligent autofocus."
  }
];

export default function Home() {
  const [activeFilter, setActiveFilter] = useState("All");
  const categories = ["All", ...new Set(PRODUCTS.map(p => p.category))];

  const filteredProducts = activeFilter === "All" 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === activeFilter);

  return (
    <main className="min-h-screen relative">
      <Navbar />
      <Hero />

      {/* Features */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8">
          {[
            { icon: Zap, title: "Ultra Fast", desc: "Global shipping within 48h" },
            { icon: Shield, title: "Secure", desc: "Encrypted payments systems" },
            { icon: Cpu, title: "Smart Tech", desc: "Powered by Neural AI" },
            { icon: Rocket, title: "Premium", desc: "Limited edition collections" }
          ].map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass p-6 rounded-3xl border-white/5 flex flex-col items-center text-center gap-3"
            >
              <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                <feature.icon className="w-6 h-6" />
              </div>
              <h4 className="font-bold">{feature.title}</h4>
              <p className="text-sm text-muted">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Store Section */}
      <section className="py-20 px-6 max-w-7xl mx-auto space-y-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h2 className="text-4xl md:text-5xl font-black tracking-tight">FEATURED <span className="text-gradient">COLLECTION</span></h2>
            <p className="text-muted mt-2">Explore our most popular and advanced technology pieces.</p>
          </div>
          
          <div className="flex items-center gap-2 overflow-x-auto pb-2 w-full md:w-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={cn(
                  "px-6 py-2 rounded-2xl text-sm font-bold transition-all whitespace-nowrap border",
                  activeFilter === cat 
                    ? "bg-primary text-background border-primary" 
                    : "bg-white/5 text-muted border-white/10 hover:border-white/20"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-32 px-6">
        <div className="max-w-5xl mx-auto glass rounded-[3rem] p-12 lg:p-20 relative overflow-hidden text-center space-y-8">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent" />
          
          <h2 className="text-4xl md:text-6xl font-black tracking-tight">JOIN THE <span className="text-gradient">FRONTIER</span></h2>
          <p className="text-xl text-muted max-w-2xl mx-auto">
            Be the first to receive updates on limited edition drops and early access to neural hardware.
          </p>
          
          <form className="max-w-md mx-auto flex flex-col sm:flex-row gap-4">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="flex-1 bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-primary/50 transition-all"
            />
            <button className="px-8 py-4 rounded-2xl bg-primary text-background font-black hover:scale-105 transition-all">
              Subscribe
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 px-6 border-t border-white/5 bg-surface/50">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-12">
          <div className="col-span-2 space-y-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-background">
                <Rocket className="w-5 h-5" />
              </div>
              <span className="text-xl font-black tracking-tighter text-gradient">LUMINA LUX</span>
            </div>
            <p className="text-muted max-w-xs text-sm leading-relaxed">
              The world's leading high-end tech boutique. Pushing the boundaries of human potential through design and neural innovation.
            </p>
          </div>
          
          <div className="space-y-4">
            <h5 className="font-bold">Links</h5>
            <ul className="space-y-2 text-sm text-muted">
              <li><a href="#" className="hover:text-primary transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Collections</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Neural Labs</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Press Kit</a></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h5 className="font-bold">Support</h5>
            <ul className="space-y-2 text-sm text-muted">
              <li><a href="#" className="hover:text-primary transition-colors">Help Center</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Shipping Info</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Returns</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Contact</a></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted">
          <p>© 2026 Lumina Lux. Designed for the Future.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
            <a href="#" className="hover:text-white">Cookie Settings</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
