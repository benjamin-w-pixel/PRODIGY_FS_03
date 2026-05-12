"use client";

import { motion } from "framer-motion";
import { ShoppingCart, Eye, Star } from "lucide-react";
import { Product, useCart } from "@/context/CartContext";
import { cn } from "@/lib/utils";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group relative glass rounded-[2.5rem] overflow-hidden border border-white/5 product-card"
    >
      <div className="aspect-square overflow-hidden relative">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        <div className="absolute top-4 right-4 flex flex-col gap-2 translate-x-12 group-hover:translate-x-0 transition-transform duration-500">
          <button className="p-3 rounded-full bg-white/10 backdrop-blur-md hover:bg-primary hover:text-background transition-all">
            <Eye className="w-5 h-5" />
          </button>
          <button 
            onClick={() => addToCart(product)}
            className="p-3 rounded-full bg-white/10 backdrop-blur-md hover:bg-primary hover:text-background transition-all"
          >
            <ShoppingCart className="w-5 h-5" />
          </button>
        </div>

        <div className="absolute top-4 left-4">
          <div className="px-3 py-1 rounded-full bg-primary/20 backdrop-blur-md text-primary text-xs font-bold border border-primary/20">
            {product.category}
          </div>
        </div>
      </div>

      <div className="p-6 space-y-3">
        <div className="flex items-center gap-1 text-amber-400">
          <Star className="w-4 h-4 fill-current" />
          <Star className="w-4 h-4 fill-current" />
          <Star className="w-4 h-4 fill-current" />
          <Star className="w-4 h-4 fill-current" />
          <Star className="w-4 h-4 fill-current" />
          <span className="text-xs text-muted ml-1">(48)</span>
        </div>
        
        <h3 className="text-xl font-bold group-hover:text-primary transition-colors line-clamp-1">
          {product.name}
        </h3>
        
        <p className="text-muted text-sm line-clamp-2">
          {product.description}
        </p>

        <div className="flex items-center justify-between pt-2">
          <span className="text-2xl font-black text-gradient">
            ${product.price}
          </span>
          <button 
            onClick={() => addToCart(product)}
            className="px-5 py-2 rounded-2xl bg-white/5 border border-white/10 hover:bg-primary hover:text-background hover:border-primary transition-all font-bold text-sm"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </motion.div>
  );
}
