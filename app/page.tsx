"use client";

import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { FeaturedCollection } from "@/components/featured-collection";
import { Categories } from "@/components/categories";
import { NewArrivals } from "@/components/new-arrivals";
import { Lookbook } from "@/components/lookbook";
import { ProductDetail } from "@/components/product-detail";
import { About } from "@/components/about";
import { Testimonials } from "@/components/testimonials";
import { InstagramFeed } from "@/components/instagram-feed";
import { Newsletter } from "@/components/newsletter";
import { Footer } from "@/components/footer";
import { ScrollProgress } from "@/components/scroll-progress";

export default function Home() {
  return (
    <main className="min-h-screen">
      <ScrollProgress />
      <Navbar />
      <Hero />
      <FeaturedCollection />
      <Categories />
      <NewArrivals />
      <Lookbook />
      <ProductDetail />
      <About />
      <Testimonials />
      <InstagramFeed />
      <Newsletter />
      <Footer />
    </main>
  );
}
