"use client";

import { motion } from "framer-motion";
import { lookbookImages } from "@/lib/data";
import { ArrowUpRight } from "lucide-react";

export function Lookbook() {
  return (
    <section id="lookbook" className="py-12 sm:py-16 lg:py-24 bg-secondary/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-8 sm:mb-12">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs tracking-[0.2em] text-muted-foreground mb-2"
          >
            SS24 CAMPAIGN
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-2xl sm:text-3xl lg:text-4xl font-serif mb-3 sm:mb-4"
          >
            catalogue showcase
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-sm sm:text-base text-muted-foreground max-w-md mx-auto"
          >
            Explore our latest collection through the lens of modern editorial photography.
          </motion.p>
        </div>

        {/* Masonry Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4 lg:gap-6">
          {lookbookImages.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`group relative overflow-hidden cursor-pointer ${
                index === 0
                  ? "col-span-2 md:col-span-1 md:row-span-2 aspect-[4/5] md:aspect-auto"
                  : index === 3
                  ? "col-span-2 md:col-span-2 aspect-[16/9] md:aspect-[2/1]"
                  : "aspect-[3/4]"
              }`}
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/40 transition-all duration-500" />
              
              {/* Content */}
              <div className="absolute inset-0 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500">
                <h3 className="text-primary-foreground text-base sm:text-lg lg:text-xl font-medium mb-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  {item.title}
                </h3>
                <span className="w-10 h-10 flex items-center justify-center border border-primary-foreground rounded-full translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-75">
                  <ArrowUpRight className="w-4 h-4 text-primary-foreground" />
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
