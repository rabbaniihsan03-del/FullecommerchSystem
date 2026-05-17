"use client";

import Link from "next/link";
import { Instagram, Twitter, Youtube, MessageCircle } from "lucide-react";

const footerLinks = {
  shop: [
    { name: "New Arrivals", href: "#new-arrivals" },
    { name: "Best Sellers", href: "#bestsellers" },
    { name: "T-Shirts", href: "#tshirts" },
    { name: "Hoodies", href: "#hoodies" },
    { name: "Pants", href: "#pants" },
    { name: "Accessories", href: "#accessories" },
  ],
  help: [
    { name: "FAQs", href: "#faq" },
    { name: "Shipping Info", href: "#shipping" },
    { name: "Returns & Exchanges", href: "#returns" },
    { name: "Size Guide", href: "#size-guide" },
    { name: "Track Order", href: "#track-order" },
    { name: "Contact Us", href: "#contact" },
  ],
  company: [
    { name: "About Us", href: "#about" },
    { name: "Our Story", href: "#story" },
    { name: "Careers", href: "#careers" },
    { name: "Sustainability", href: "#sustainability" },
    { name: "Press", href: "#press" },
  ],
};

const socialLinks = [
  { name: "Instagram", href: "https://instagram.com", icon: Instagram },
  { name: "Twitter", href: "https://twitter.com", icon: Twitter },
  { name: "TikTok", href: "https://tiktok.com", icon: Youtube },
  { name: "WhatsApp", href: "https://wa.me/", icon: MessageCircle },
];

const paymentMethods = ["Visa", "Mastercard", "BCA", "Mandiri", "GOPAY", "OVO"];

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      {/* Main Footer */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-4 lg:col-span-1 mb-4 lg:mb-0">
            <Link href="/" className="inline-block mb-4 sm:mb-6">
              <h2 className="text-xl sm:text-2xl font-serif font-bold tracking-tight">
                ATELIER
              </h2>
            </Link>
            <p className="text-sm text-primary-foreground/70 leading-relaxed mb-4 sm:mb-6 max-w-xs">
              Crafting timeless essentials with premium materials and thoughtful design. 
              Made for those who appreciate understated elegance.
            </p>
            
            {/* Social Links */}
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 flex items-center justify-center bg-primary-foreground/10 hover:bg-primary-foreground/20 transition-colors"
                  aria-label={social.name}
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Shop Links */}
          <div>
            <h3 className="text-sm font-medium tracking-wide mb-4 sm:mb-6">SHOP</h3>
            <ul className="space-y-2 sm:space-y-3">
              {footerLinks.shop.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Help Links */}
          <div>
            <h3 className="text-sm font-medium tracking-wide mb-4 sm:mb-6">HELP</h3>
            <ul className="space-y-2 sm:space-y-3">
              {footerLinks.help.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="text-sm font-medium tracking-wide mb-4 sm:mb-6">COMPANY</h3>
            <ul className="space-y-2 sm:space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="col-span-2 md:col-span-1">
            <h3 className="text-sm font-medium tracking-wide mb-4 sm:mb-6">CONTACT</h3>
            <ul className="space-y-2 sm:space-y-3 text-sm text-primary-foreground/70">
              <li>
                <a href="mailto:rabbdevstudio@gmail.com" className="hover:text-primary-foreground transition-colors">
                  rabbdevstudio@gmail.com
                </a>
              </li>
              <li>
                <a href="tel:+6281234567890" className="hover:text-primary-foreground transition-colors">
                  +62 815 6479 5908
                </a>
              </li>
              <li className="pt-2">
                <span className="text-primary-foreground/50 text-xs">Customer Service</span>
                <br />
                Mon - Fri, 09:00 - 18:00 WIB
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-primary-foreground/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            {/* Copyright */}
            <p className="text-xs text-primary-foreground/50 text-center sm:text-left">
              © 2026 rabbdev. All rights reserved.
            </p>

            {/* Payment Methods */}
            <div className="flex items-center gap-2 flex-wrap justify-center">
              {paymentMethods.map((method) => (
                <span
                  key={method}
                  className="px-2 py-1 bg-primary-foreground/10 text-[10px] sm:text-xs text-primary-foreground/70"
                >
                  {method}
                </span>
              ))}
            </div>

            {/* Legal Links */}
            <div className="flex items-center gap-4 text-xs text-primary-foreground/50">
              <Link href="#privacy" className="hover:text-primary-foreground transition-colors">
                Privacy Policy
              </Link>
              <Link href="#terms" className="hover:text-primary-foreground transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
