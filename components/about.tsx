"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export function About() {
  return (
    <section id="about" className="py-12 sm:py-16 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative aspect-[4/5] lg:aspect-[3/4]"
          >
            <img
              src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=1000&fit=crop"
              alt="About Atelier"
              className="w-full h-full object-cover"
            />
            <div className="absolute -bottom-4 -right-4 sm:-bottom-6 sm:-right-6 w-24 sm:w-32 lg:w-40 aspect-square bg-primary flex items-center justify-center">
              <span className="text-primary-foreground text-center">
                <span className="text-2xl sm:text-3xl lg:text-4xl font-serif block">10+</span>
                <span className="text-[10px] sm:text-xs tracking-wide">YEARS OF CRAFT</span>
              </span>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6 lg:space-y-8"
          >
            <div>
              <p className="text-xs tracking-[0.2em] text-muted-foreground mb-2 sm:mb-3">
                OUR STORY
              </p>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-serif leading-tight text-balance">
                Crafting Timeless
                <br />
                <span className="italic">Essentials</span>
              </h2>
            </div>

            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              Founded in 2014, Atelier began with a simple vision: to create wardrobe 
              essentials that transcend seasons and trends. We believe in the power of 
              thoughtful design, premium materials, and meticulous craftsmanship.
            </p>

            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              Every piece in our collection is designed with intention—built to last, 
              made to be loved, and created with respect for both people and planet. 
              From sourcing the finest fabrics to ensuring fair working conditions, 
              we take responsibility for every step of our process.
            </p>

            <div className="grid grid-cols-3 gap-4 sm:gap-8 py-4 sm:py-6 border-y border-border">
              <div>
                <span className="text-xl sm:text-2xl lg:text-3xl font-serif block mb-1">50K+</span>
                <span className="text-[10px] sm:text-xs text-muted-foreground tracking-wide">
                  HAPPY CUSTOMERS
                </span>
              </div>
              <div>
                <span className="text-xl sm:text-2xl lg:text-3xl font-serif block mb-1">200+</span>
                <span className="text-[10px] sm:text-xs text-muted-foreground tracking-wide">
                  PRODUCTS MADE
                </span>
              </div>
              <div>
                <span className="text-xl sm:text-2xl lg:text-3xl font-serif block mb-1">15+</span>
                <span className="text-[10px] sm:text-xs text-muted-foreground tracking-wide">
                  CITIES REACHED
                </span>
              </div>
            </div>

            <Link
              href="#story"
              className="inline-flex items-center gap-2 text-sm font-medium hover:gap-3 transition-all group"
            >
              Read Our Full Story
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
