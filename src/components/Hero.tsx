"use client";

import { motion } from "framer-motion";
import { ArrowRight, Play, Cpu } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 px-6 overflow-hidden">
      <div className="bg-gradient-glow -top-40 -right-40" />
      <div className="bg-gradient-glow -bottom-40 -left-40 opacity-50" style={{ backgroundImage: 'radial-gradient(circle, rgba(163, 230, 53, 0.15) 0%, rgba(3, 0, 20, 0) 70%)' }} />

      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-8"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md">
            <Cpu className="w-4 h-4 text-primary" />
            <span className="text-xs font-bold tracking-widest uppercase text-muted">Future Tech Is Here</span>
          </div>

          <h1 className="text-6xl md:text-8xl font-black leading-none tracking-tighter">
            ELEVATE YOUR <br />
            <span className="text-gradient">REALITY.</span>
          </h1>

          <p className="text-xl text-muted max-w-lg leading-relaxed">
            Experience the next generation of neural-enhanced gadgets. Handcrafted for the pioneers of the digital frontier.
          </p>

          <div className="flex flex-wrap gap-4">
            <button className="px-8 py-4 rounded-2xl bg-primary text-background font-black flex items-center gap-2 hover:scale-105 active:scale-95 transition-all shadow-xl shadow-primary/20">
              Shop Now <ArrowRight className="w-5 h-5" />
            </button>
            <button className="px-8 py-4 rounded-2xl bg-white/5 border border-white/10 font-bold flex items-center gap-2 hover:bg-white/10 transition-all">
              Watch Demo <Play className="w-5 h-5" />
            </button>
          </div>

          <div className="flex items-center gap-8 pt-4">
            {[
              { label: "Products", value: "240+" },
              { label: "Customers", value: "12k+" },
              { label: "Rating", value: "4.9/5" }
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-2xl font-bold">{stat.value}</div>
                <div className="text-xs text-muted uppercase tracking-widest">{stat.label}</div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative"
        >
          <div className="absolute inset-0 bg-primary/20 blur-[120px] rounded-full animate-pulse" />
          <div className="relative glass p-4 rounded-[3rem] border-white/10 animate-float">
            <img 
              src="https://images.unsplash.com/photo-1593305841991-05c297ba4575?auto=format&fit=crop&q=80&w=1000" 
              alt="Premium Headset" 
              className="w-full h-full object-cover rounded-[2.5rem] shadow-2xl"
            />
            
            <div className="absolute -bottom-6 -left-6 glass p-6 rounded-3xl border-white/20 animate-bounce duration-[3000ms]">
               <div className="flex items-center gap-4">
                 <div className="w-12 h-12 rounded-full bg-emerald-500/20 flex items-center justify-center">
                   <Star className="w-6 h-6 text-emerald-400 fill-current" />
                 </div>
                 <div>
                   <div className="font-bold">Next-Gen Audio</div>
                   <div className="text-xs text-muted">99% Positive Feedback</div>
                 </div>
               </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Star({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
  );
}
