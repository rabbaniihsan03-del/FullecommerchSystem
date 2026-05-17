"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Heart, Minus, Plus, Truck, RotateCcw, Shield } from "lucide-react";
import { cn } from "@/lib/utils";
import { products } from "@/lib/data";
import { ProductCard } from "./product-card";

const productImages = [
  "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&h=1000&fit=crop",
  "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800&h=1000&fit=crop",
  "https://images.unsplash.com/photo-1562157873-818bc0726f68?w=800&h=1000&fit=crop",
  "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800&h=1000&fit=crop",
];

const sizes = ["XS", "S", "M", "L", "XL", "XXL"];
const colors = [
  { name: "Black", value: "#000000" },
  { name: "White", value: "#FFFFFF" },
  { name: "Charcoal", value: "#4a4a4a" },
  { name: "Sand", value: "#C4B5A3" },
];

export function ProductDetail() {
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [selectedColor, setSelectedColor] = useState(colors[0]);
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  return (
    <section id="product-detail" className="py-12 sm:py-16 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16">
          {/* Image Gallery */}
          <div className="space-y-3 sm:space-y-4">
            {/* Main Image */}
            <motion.div
              key={selectedImage}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="aspect-[3/4] bg-secondary overflow-hidden"
            >
              <img
                src={productImages[selectedImage]}
                alt="Product"
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* Thumbnails */}
            <div className="grid grid-cols-4 gap-2 sm:gap-3">
              {productImages.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={cn(
                    "aspect-[3/4] bg-secondary overflow-hidden transition-all",
                    selectedImage === index
                      ? "ring-2 ring-foreground ring-offset-2"
                      : "opacity-60 hover:opacity-100"
                  )}
                >
                  <img
                    src={image}
                    alt={`Product view ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="lg:sticky lg:top-32 lg:self-start">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="space-y-6 sm:space-y-8"
            >
              {/* Breadcrumb */}
              <p className="text-xs text-muted-foreground tracking-wide">
                <span className="hover:text-foreground cursor-pointer">Home</span>
                {" / "}
                <span className="hover:text-foreground cursor-pointer">T-Shirts</span>
                {" / "}
                <span>Essential Oversized Tee</span>
              </p>

              {/* Title & Price */}
              <div className="space-y-3">
                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-serif">
                  Essential Oversized Tee
                </h1>
                <div className="flex items-center gap-3">
                  <span className="text-xl sm:text-2xl font-medium">
                    {formatPrice(450000)}
                  </span>
                  <span className="text-base sm:text-lg text-muted-foreground line-through">
                    {formatPrice(600000)}
                  </span>
                  <span className="px-2 py-0.5 bg-foreground text-background text-xs font-medium">
                    -25%
                  </span>
                </div>
              </div>

              {/* Description */}
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                Premium heavyweight cotton tee with a relaxed oversized fit. 
                Features dropped shoulders, ribbed crew neck, and our signature 
                minimalist branding. Perfect for layering or worn on its own.
              </p>

              {/* Color Selector */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Color</span>
                  <span className="text-sm text-muted-foreground">{selectedColor.name}</span>
                </div>
                <div className="flex items-center gap-2">
                  {colors.map((color) => (
                    <button
                      key={color.name}
                      onClick={() => setSelectedColor(color)}
                      className={cn(
                        "w-8 h-8 rounded-full transition-all",
                        selectedColor.name === color.name
                          ? "ring-2 ring-foreground ring-offset-2"
                          : "hover:scale-110"
                      )}
                      style={{ backgroundColor: color.value }}
                      aria-label={color.name}
                    />
                  ))}
                </div>
              </div>

              {/* Size Selector */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Size</span>
                  <button className="text-sm text-muted-foreground underline hover:text-foreground transition-colors">
                    Size Guide
                  </button>
                </div>
                <div className="grid grid-cols-6 gap-2">
                  {sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={cn(
                        "py-2.5 sm:py-3 text-xs sm:text-sm font-medium border transition-all",
                        selectedSize === size
                          ? "bg-primary text-primary-foreground border-primary"
                          : "border-border hover:border-foreground"
                      )}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity & Add to Cart */}
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                {/* Quantity */}
                <div className="flex items-center border border-border">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-10 sm:w-12 h-10 sm:h-12 flex items-center justify-center hover:bg-secondary transition-colors"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-10 sm:w-12 text-center text-sm font-medium">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-10 sm:w-12 h-10 sm:h-12 flex items-center justify-center hover:bg-secondary transition-colors"
                    aria-label="Increase quantity"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                {/* Add to Cart */}
                <button className="flex-1 bg-primary text-primary-foreground h-10 sm:h-12 text-sm font-medium tracking-wide hover:opacity-90 transition-opacity">
                  ADD TO BAG
                </button>

                {/* Wishlist */}
                <button
                  onClick={() => setIsWishlisted(!isWishlisted)}
                  className={cn(
                    "w-10 sm:w-12 h-10 sm:h-12 flex items-center justify-center border transition-colors",
                    isWishlisted
                      ? "bg-red-50 border-red-200 text-red-500"
                      : "border-border hover:border-foreground"
                  )}
                  aria-label="Add to wishlist"
                >
                  <Heart className={cn("w-5 h-5", isWishlisted && "fill-current")} />
                </button>
              </div>

              {/* Features */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-border">
                <div className="flex items-center gap-3">
                  <Truck className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                  <div>
                    <p className="text-xs sm:text-sm font-medium">Free Shipping</p>
                    <p className="text-[10px] sm:text-xs text-muted-foreground">Orders over IDR 500K</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <RotateCcw className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                  <div>
                    <p className="text-xs sm:text-sm font-medium">Easy Returns</p>
                    <p className="text-[10px] sm:text-xs text-muted-foreground">14-day return policy</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Shield className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                  <div>
                    <p className="text-xs sm:text-sm font-medium">Secure Payment</p>
                    <p className="text-[10px] sm:text-xs text-muted-foreground">100% protected</p>
                  </div>
                </div>
              </div>

              {/* Accordion Details */}
              <div className="space-y-0 border-t border-border">
                {[
                  { title: "Product Details", content: "100% Premium Cotton, 280gsm heavyweight fabric. Machine washable. Made in Indonesia." },
                  { title: "Shipping & Returns", content: "Free shipping on orders over IDR 500K. Standard delivery 3-5 business days. Easy 14-day returns." },
                  { title: "Care Instructions", content: "Machine wash cold with like colors. Tumble dry low. Do not bleach. Iron on low heat if needed." },
                ].map((item, index) => (
                  <details key={index} className="border-b border-border group">
                    <summary className="py-4 cursor-pointer text-sm font-medium flex items-center justify-between hover:text-muted-foreground transition-colors">
                      {item.title}
                      <Plus className="w-4 h-4 group-open:rotate-45 transition-transform" />
                    </summary>
                    <p className="pb-4 text-sm text-muted-foreground leading-relaxed">
                      {item.content}
                    </p>
                  </details>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Related Products */}
        <div className="mt-16 sm:mt-24">
          <h2 className="text-xl sm:text-2xl font-serif mb-6 sm:mb-8">You May Also Like</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {products.slice(0, 4).map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
