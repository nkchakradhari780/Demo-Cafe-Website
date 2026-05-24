import React from "react";
import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-alabaster border-t border-gold/15 text-charcoal py-16 px-6 lg:px-8 mt-auto">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* Brand & Mission */}
        <div className="flex flex-col space-y-6">
          <Link href="/" className="group flex flex-col w-max">
            <span className="font-serif text-2xl tracking-luxury text-charcoal font-medium uppercase group-hover:text-gold transition-luxury">
              L&apos;Ambre
            </span>
            <span className="text-[9px] font-sans tracking-luxury-wide uppercase text-gold-dark text-center -mt-1 group-hover:text-charcoal transition-luxury">
              Fine Dining
            </span>
          </Link>
          <p className="text-xs text-charcoal/60 leading-relaxed max-w-sm">
            Curating exquisite culinary narratives in an environment of sheer warm elegance. Our philosophy bridges the richness of local ingredients with time-honored techniques.
          </p>
          <div className="flex space-x-4">
            <a href="#" className="p-2 border border-charcoal/10 rounded-full hover:border-gold hover:text-gold transition-luxury flex items-center justify-center w-8 h-8" aria-label="Instagram">
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
              </svg>
            </a>
            <a href="#" className="p-2 border border-charcoal/10 rounded-full hover:border-gold hover:text-gold transition-luxury flex items-center justify-center w-8 h-8" aria-label="Facebook">
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z" />
              </svg>
            </a>
            <a href="#" className="p-2 border border-charcoal/10 rounded-full hover:border-gold hover:text-gold transition-luxury flex items-center justify-center w-8 h-8" aria-label="Twitter">
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="flex flex-col space-y-4">
          <h4 className="font-serif text-base uppercase tracking-luxury text-gold-dark">
            Navigations
          </h4>
          <nav className="flex flex-col space-y-2">
            <Link href="/about" className="text-xs text-charcoal/65 hover:text-gold transition-luxury">Our Story</Link>
            <Link href="/menu" className="text-xs text-charcoal/65 hover:text-gold transition-luxury">The Gastronomy Menu</Link>
            <Link href="/gallery" className="text-xs text-charcoal/65 hover:text-gold transition-luxury">Visual Gallery</Link>
            <Link href="/reservation" className="text-xs text-charcoal/65 hover:text-gold transition-luxury">Table Bookings</Link>
            <Link href="/testimonials" className="text-xs text-charcoal/65 hover:text-gold transition-luxury">Gourmet Reviews</Link>
            <Link href="/contact" className="text-xs text-charcoal/65 hover:text-gold transition-luxury">Find Us</Link>
          </nav>
        </div>

        {/* Hours & Info */}
        <div className="flex flex-col space-y-4">
          <h4 className="font-serif text-base uppercase tracking-luxury text-gold-dark">
            Opening Hours
          </h4>
          <div className="space-y-3 text-xs text-charcoal/70">
            <div>
              <p className="font-semibold text-charcoal/80 uppercase tracking-luxury">Monday - Friday</p>
              <p className="text-charcoal/60 mt-0.5">12:00 PM - 10:00 PM</p>
            </div>
            <div>
              <p className="font-semibold text-charcoal/80 uppercase tracking-luxury">Saturday - Sunday</p>
              <p className="text-charcoal/60 mt-0.5">11:30 AM - 11:00 PM</p>
            </div>
            <div>
              <p className="font-semibold text-charcoal/80 uppercase tracking-luxury">Chef&apos;s Table</p>
              <p className="text-charcoal/60 mt-0.5">Thursday - Saturday (Booking Only)</p>
            </div>
          </div>
        </div>

        {/* Contact & Location */}
        <div className="flex flex-col space-y-4">
          <h4 className="font-serif text-base uppercase tracking-luxury text-gold-dark">
            The Salon
          </h4>
          <div className="space-y-3 text-xs text-charcoal/70">
            <div className="flex items-start space-x-2.5">
              <MapPin size={15} className="text-gold-dark shrink-0 mt-0.5" />
              <span>45 Amber Avenue, Gourmet Heights, NY 10012</span>
            </div>
            <div className="flex items-center space-x-2.5">
              <Phone size={15} className="text-gold-dark shrink-0" />
              <span>+1 (212) 555-0188</span>
            </div>
            <div className="flex items-center space-x-2.5">
              <Mail size={15} className="text-gold-dark shrink-0" />
              <span>reservations@lambredining.com</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto border-t border-gold/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-[10px] uppercase tracking-luxury text-charcoal/40">
        <p>© 2026 L&apos;Ambre Dining. All rights reserved.</p>
        <div className="flex space-x-6 mt-4 md:mt-0">
          <a href="#" className="hover:text-gold transition-luxury">Privacy Policy</a>
          <a href="#" className="hover:text-gold transition-luxury">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
