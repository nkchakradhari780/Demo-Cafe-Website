"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import Button from "./Button";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Menu", href: "/menu" },
    { label: "Gallery", href: "/gallery" },
    { label: "Testimonials", href: "/testimonials" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-luxury ${
          scrolled
            ? "bg-cream/90 backdrop-blur-md border-b border-gold/10 shadow-sm py-4"
            : "bg-transparent border-b border-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between">
          {/* Brand Logo */}
          <Link href="/" className="group flex flex-col">
            <span className="font-serif text-xl sm:text-2xl tracking-luxury text-charcoal font-medium uppercase group-hover:text-gold transition-luxury">
              L&apos;Ambre
            </span>
            <span className="text-[8px] font-sans tracking-luxury-wide uppercase text-gold-dark text-center -mt-1 group-hover:text-charcoal transition-luxury">
              Fine Dining
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`font-sans text-[10px] sm:text-xs uppercase tracking-luxury font-medium transition-luxury relative py-2 ${
                    isActive ? "text-gold-dark font-semibold" : "text-charcoal/70 hover:text-charcoal"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 w-full h-[1.5px] bg-gold-dark" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* CTA Button */}
          <div className="hidden md:block">
            <Button href="/reservation" variant="primary" className="py-2.5 px-6 text-[10px]">
              Reserve Table
            </Button>
          </div>

          {/* Mobile Burger Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-charcoal focus:outline-none"
            aria-label="Toggle navigation"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile Navigation Drawer */}
        {isOpen && (
          <div className="md:hidden fixed inset-0 top-[60px] z-40 bg-cream/98 backdrop-blur-lg flex flex-col justify-between py-12 px-8 border-t border-gold/10">
            <nav className="flex flex-col space-y-6">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className={`font-serif text-2xl uppercase tracking-luxury transition-luxury ${
                      isActive ? "text-gold-dark font-medium" : "text-charcoal/70 hover:text-gold"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>
            <div className="flex flex-col space-y-4">
              <Button
                href="/reservation"
                onClick={() => setIsOpen(false)}
                variant="gold"
                className="w-full py-4 text-xs font-semibold"
              >
                Reserve Table
              </Button>
              <div className="text-[10px] text-center uppercase tracking-luxury text-bronze/60">
                Open Daily: 12:00 PM - 11:00 PM
              </div>
            </div>
          </div>
        )}
      </header>
      {/* Spacer to avoid layout jump on scroll trigger */}
      <div className="h-[76px] w-full" />
    </>
  );
}
