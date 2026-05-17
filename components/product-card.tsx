"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Heart, Eye } from "lucide-react";
import { cn } from "@/lib/utils";

interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  originalPrice?: number;
  image: string;
  hoverImage?: string;
  badge?: string;
  colors?: string[];
}

interface ProductCardProps {
  product: Product;
  index?: number;
  onQuickView?: () => void;
}

export function ProductCard({ product, index = 0, onQuickView }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(false);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price * 10000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Container */}
      <div className="relative aspect-[3/4] bg-secondary overflow-hidden mb-3 sm:mb-4">
        {/* Main Image */}
        <img
          src={product.image}
          alt={product.name}
          className={cn(
            "w-full h-full object-cover transition-all duration-700 ease-out",
            isHovered && product.hoverImage ? "opacity-0 scale-105" : "opacity-100 scale-100"
          )}
        />

        {/* Hover Image */}
        {product.hoverImage && (
          <img
            src={product.hoverImage}
            alt={product.name}
            className={cn(
              "absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-out",
              isHovered ? "opacity-100 scale-100" : "opacity-0 scale-95"
            )}
          />
        )}

        {/* Badge */}
        {product.badge && (
          <span
            className={cn(
              "absolute top-2 sm:top-3 left-2 sm:left-3 px-2 py-1 text-[10px] sm:text-xs font-medium tracking-wide",
              product.badge === "NEW" && "bg-primary text-primary-foreground",
              product.badge === "LIMITED" && "bg-foreground text-background",
              product.badge === "BESTSELLER" && "bg-accent text-accent-foreground"
            )}
          >
            {product.badge}
          </span>
        )}

        {/* Actions */}
        <div
          className={cn(
            "absolute top-2 sm:top-3 right-2 sm:right-3 flex flex-col gap-2 transition-all duration-300",
            isHovered ? "opacity-100 translate-x-0" : "opacity-0 translate-x-2 sm:opacity-0 sm:translate-x-2"
          )}
        >
          <button
            onClick={(e) => {
              e.stopPropagation();
              setIsWishlisted(!isWishlisted);
            }}
            className={cn(
              "w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center bg-background/90 backdrop-blur-sm hover:bg-background transition-colors",
              isWishlisted && "text-red-500"
            )}
            aria-label="Add to wishlist"
          >
            <Heart className={cn("w-4 h-4", isWishlisted && "fill-current")} />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onQuickView?.();
            }}
            className="w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center bg-background/90 backdrop-blur-sm hover:bg-background transition-colors"
            aria-label="Quick view"
          >
            <Eye className="w-4 h-4" />
          </button>
        </div>

        {/* Quick Add - Desktop */}
        <div
          className={cn(
            "absolute bottom-0 left-0 right-0 p-2 sm:p-3 transition-all duration-300 hidden sm:block",
            isHovered ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          )}
        >
          <button className="w-full bg-primary text-primary-foreground py-2.5 text-xs font-medium tracking-wide hover:opacity-90 transition-opacity">
            ADD TO BAG
          </button>
        </div>
      </div>

      {/* Product Info */}
      <div className="space-y-1 sm:space-y-2">
        <p className="text-[10px] sm:text-xs text-muted-foreground tracking-wide uppercase">
          {product.category}
        </p>
        <h3 className="text-sm sm:text-base font-medium leading-tight line-clamp-1">
          {product.name}
        </h3>
        <div className="flex items-center gap-2">
          <span className="text-sm sm:text-base font-medium">
            {formatPrice(product.price)}
          </span>
          {product.originalPrice && (
            <span className="text-xs sm:text-sm text-muted-foreground line-through">
              {formatPrice(product.originalPrice)}
            </span>
          )}
        </div>

        {/* Colors */}
        {product.colors && product.colors.length > 0 && (
          <div className="flex items-center gap-1.5 pt-1">
            {product.colors.slice(0, 4).map((color, i) => (
              <span
                key={i}
                className="w-3 h-3 sm:w-3.5 sm:h-3.5 rounded-full border border-border"
                style={{ backgroundColor: color }}
              />
            ))}
            {product.colors.length > 4 && (
              <span className="text-[10px] text-muted-foreground">
                +{product.colors.length - 4}
              </span>
            )}
          </div>
        )}
      </div>

      {/* Mobile Add to Bag */}
      <button className="sm:hidden w-full mt-3 border border-foreground py-2.5 text-xs font-medium tracking-wide active:bg-foreground active:text-background transition-colors">
        ADD TO BAG
      </button>
    </motion.div>
  );
}
