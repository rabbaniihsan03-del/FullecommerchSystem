"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Heart } from "lucide-react";
import { products } from "@/lib/data";
import { cn } from "@/lib/utils";

export function NewArrivals() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = scrollRef.current.clientWidth * 0.8;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price * 10000);
  };

  const newArrivals = products.filter((p) => p.badge === "NEW" || p.badge === "LIMITED");

  return (
    <section id="new-arrivals" className="py-12 sm:py-16 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-8 sm:mb-12 gap-4">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-xs tracking-[0.2em] text-muted-foreground mb-2"
            >
              JUST DROPPED
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-2xl sm:text-3xl lg:text-4xl font-serif"
            >
              New Arrivals
            </motion.h2>
          </div>
          <div className="hidden sm:flex items-center gap-2">
            <button
              onClick={() => scroll("left")}
              className="w-10 h-10 flex items-center justify-center border border-border hover:bg-secondary transition-colors"
              aria-label="Scroll left"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => scroll("right")}
              className="w-10 h-10 flex items-center justify-center border border-border hover:bg-secondary transition-colors"
              aria-label="Scroll right"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Horizontal Scroll */}
      <div className="relative">
        <div
          ref={scrollRef}
          className="flex gap-4 sm:gap-6 overflow-x-auto scrollbar-hide px-4 sm:px-6 lg:px-8 pb-4"
          style={{ scrollSnapType: "x mandatory" }}
        >
          {[...products, ...products.slice(0, 4)].map((product, index) => (
            <motion.div
              key={`${product.id}-${index}`}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="flex-shrink-0 w-[260px] sm:w-[300px] lg:w-[340px]"
              style={{ scrollSnapAlign: "start" }}
            >
              <div className="group">
                {/* Image */}
                <div className="relative aspect-[3/4] bg-secondary overflow-hidden mb-3">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  
                  {/* Badge */}
                  {product.badge && (
                    <span
                      className={cn(
                        "absolute top-3 left-3 px-2 py-1 text-[10px] sm:text-xs font-medium tracking-wide",
                        product.badge === "NEW" && "bg-primary text-primary-foreground",
                        product.badge === "LIMITED" && "bg-foreground text-background",
                        product.badge === "BESTSELLER" && "bg-accent text-accent-foreground"
                      )}
                    >
                      {product.badge}
                    </span>
                  )}

                  {/* Wishlist */}
                  <button
                    className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center bg-background/90 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity"
                    aria-label="Add to wishlist"
                  >
                    <Heart className="w-4 h-4" />
                  </button>

                  {/* Quick Add */}
                  <div className="absolute bottom-0 left-0 right-0 p-3 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all">
                    <button className="w-full bg-primary text-primary-foreground py-2.5 text-xs font-medium tracking-wide hover:opacity-90 transition-opacity">
                      ADD TO BAG
                    </button>
                  </div>
                </div>

                {/* Info */}
                <div className="space-y-1">
                  <p className="text-[10px] sm:text-xs text-muted-foreground tracking-wide uppercase">
                    {product.category}
                  </p>
                  <h3 className="text-sm sm:text-base font-medium">{product.name}</h3>
                  <p className="text-sm sm:text-base font-medium">
                    {formatPrice(product.price)}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Mobile Scroll Indicator */}
      <div className="flex sm:hidden justify-center gap-2 mt-4 px-4">
        <button
          onClick={() => scroll("left")}
          className="w-9 h-9 flex items-center justify-center border border-border"
          aria-label="Scroll left"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <button
          onClick={() => scroll("right")}
          className="w-9 h-9 flex items-center justify-center border border-border"
          aria-label="Scroll right"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </section>
  );
}
