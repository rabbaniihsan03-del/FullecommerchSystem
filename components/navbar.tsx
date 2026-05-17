"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Search, ShoppingBag, User, Menu, X, Heart } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
  { name: "Shop", href: "#featured" },
  { name: "New Arrivals", href: "#new-arrivals" },
  { name: "Collections", href: "#categories" },
  { name: "Lookbook", href: "#lookbook" },
  { name: "About", href: "#about" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMobileMenuOpen]);

  return (
    <>
      {/* Announcement Bar */}
      <div className="bg-primary text-primary-foreground text-center py-2 px-4 text-xs sm:text-sm tracking-wide">
        FREE SHIPPING ON ORDERS OVER IDR 500K — USE CODE: FREESHIP
      </div>

      {/* Main Navbar */}
      <header
        className={cn(
          "sticky top-0 z-50 w-full transition-all duration-300",
          isScrolled
            ? "bg-background/90 backdrop-blur-md border-b border-border"
            : "bg-background"
        )}
      >
        <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="lg:hidden p-2 -ml-2 hover:bg-secondary rounded-sm transition-colors"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>

            {/* Logo */}
            <Link href="/" className="flex-shrink-0">
              <h1 className="text-xl sm:text-2xl font-serif font-bold tracking-tight">
                Rabbdev
              </h1>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-sm tracking-wide text-muted-foreground hover:text-foreground transition-colors relative group"
                >
                  {link.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-px bg-foreground transition-all duration-300 group-hover:w-full" />
                </Link>
              ))}
            </div>

            {/* Right Icons */}
            <div className="flex items-center gap-1 sm:gap-2">
              <button
                onClick={() => setIsSearchOpen(true)}
                className="p-2 hover:bg-secondary rounded-sm transition-colors"
                aria-label="Search"
              >
                <Search className="w-5 h-5" />
              </button>
              <Link
                href="#wishlist"
                className="hidden sm:block p-2 hover:bg-secondary rounded-sm transition-colors"
                aria-label="Wishlist"
              >
                <Heart className="w-5 h-5" />
              </Link>
              <Link
                href="#account"
                className="hidden sm:block p-2 hover:bg-secondary rounded-sm transition-colors"
                aria-label="Account"
              >
                <User className="w-5 h-5" />
              </Link>
              <button
                onClick={() => setIsCartOpen(true)}
                className="p-2 hover:bg-secondary rounded-sm transition-colors relative"
                aria-label="Cart"
              >
                <ShoppingBag className="w-5 h-5" />
                <span className="absolute top-1 right-1 w-4 h-4 bg-primary text-primary-foreground text-[10px] rounded-full flex items-center justify-center">
                  2
                </span>
              </button>
            </div>
          </div>
        </nav>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] lg:hidden"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-primary/20 backdrop-blur-sm"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "tween", duration: 0.3 }}
              className="absolute left-0 top-0 h-full w-[85%] max-w-sm bg-background shadow-xl"
            >
              <div className="flex items-center justify-between p-4 border-b border-border">
                <h2 className="text-lg font-serif font-bold">ATELIER</h2>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-2 hover:bg-secondary rounded-sm transition-colors"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <nav className="p-4">
                <ul className="space-y-1">
                  {navLinks.map((link, index) => (
                    <motion.li
                      key={link.name}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Link
                        href={link.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="block py-3 text-lg font-medium hover:text-muted-foreground transition-colors border-b border-border"
                      >
                        {link.name}
                      </Link>
                    </motion.li>
                  ))}
                </ul>
                <div className="mt-8 pt-8 border-t border-border">
                  <div className="flex items-center gap-4">
                    <Link
                      href="#wishlist"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      <Heart className="w-5 h-5" />
                      Wishlist
                    </Link>
                    <Link
                      href="#account"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      <User className="w-5 h-5" />
                      Account
                    </Link>
                  </div>
                </div>
              </nav>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Search Overlay */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-background/95 backdrop-blur-md"
          >
            <div className="container mx-auto px-4 pt-20">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-xl font-serif">Search</h2>
                <button
                  onClick={() => setIsSearchOpen(false)}
                  className="p-2 hover:bg-secondary rounded-sm transition-colors"
                  aria-label="Close search"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              <div className="relative max-w-2xl mx-auto">
                <input
                  type="text"
                  placeholder="Search for products..."
                  autoFocus
                  className="w-full bg-transparent border-b-2 border-foreground py-4 text-lg sm:text-2xl placeholder:text-muted-foreground focus:outline-none"
                />
                <Search className="absolute right-0 top-1/2 -translate-y-1/2 w-6 h-6 text-muted-foreground" />
              </div>
              <div className="mt-12 max-w-2xl mx-auto">
                <p className="text-sm text-muted-foreground mb-4">Popular Searches</p>
                <div className="flex flex-wrap gap-2">
                  {["Oversized Tee", "Hoodie", "Cargo Pants", "Jacket", "Accessories"].map(
                    (term) => (
                      <button
                        key={term}
                        className="px-4 py-2 bg-secondary text-sm hover:bg-accent transition-colors"
                      >
                        {term}
                      </button>
                    )
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Cart Drawer */}
      <AnimatePresence>
        {isCartOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100]"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-primary/20 backdrop-blur-sm"
              onClick={() => setIsCartOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.3 }}
              className="absolute right-0 top-0 h-full w-full sm:w-[400px] max-w-full bg-background shadow-xl"
            >
              <div className="flex flex-col h-full">
                <div className="flex items-center justify-between p-4 border-b border-border">
                  <h2 className="text-lg font-serif">Shopping Bag (2)</h2>
                  <button
                    onClick={() => setIsCartOpen(false)}
                    className="p-2 hover:bg-secondary rounded-sm transition-colors"
                    aria-label="Close cart"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                  {/* Cart Item 1 */}
                  <div className="flex gap-4">
                    <div className="w-20 h-24 bg-secondary flex-shrink-0">
                      <img
                        src="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=200&h=250&fit=crop"
                        alt="Product"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-sm font-medium">Essential Oversized Tee</h3>
                      <p className="text-xs text-muted-foreground mt-1">Black / M</p>
                      <p className="text-sm font-medium mt-2">IDR 450.000</p>
                      <div className="flex items-center gap-2 mt-2">
                        <button className="w-6 h-6 border border-border text-xs hover:bg-secondary transition-colors">
                          -
                        </button>
                        <span className="text-sm">1</span>
                        <button className="w-6 h-6 border border-border text-xs hover:bg-secondary transition-colors">
                          +
                        </button>
                      </div>
                    </div>
                    <button className="text-muted-foreground hover:text-foreground transition-colors">
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  {/* Cart Item 2 */}
                  <div className="flex gap-4">
                    <div className="w-20 h-24 bg-secondary flex-shrink-0">
                      <img
                        src="https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=200&h=250&fit=crop"
                        alt="Product"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-sm font-medium">Premium Heavyweight Hoodie</h3>
                      <p className="text-xs text-muted-foreground mt-1">Charcoal / L</p>
                      <p className="text-sm font-medium mt-2">IDR 1.200.000</p>
                      <div className="flex items-center gap-2 mt-2">
                        <button className="w-6 h-6 border border-border text-xs hover:bg-secondary transition-colors">
                          -
                        </button>
                        <span className="text-sm">1</span>
                        <button className="w-6 h-6 border border-border text-xs hover:bg-secondary transition-colors">
                          +
                        </button>
                      </div>
                    </div>
                    <button className="text-muted-foreground hover:text-foreground transition-colors">
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <div className="border-t border-border p-4 space-y-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span className="font-medium">IDR 1.650.000</span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Shipping and taxes calculated at checkout
                  </p>
                  <button className="w-full bg-primary text-primary-foreground py-3 text-sm font-medium tracking-wide hover:opacity-90 transition-opacity">
                    CHECKOUT
                  </button>
                  <button
                    onClick={() => setIsCartOpen(false)}
                    className="w-full border border-border py-3 text-sm font-medium tracking-wide hover:bg-secondary transition-colors"
                  >
                    CONTINUE SHOPPING
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
