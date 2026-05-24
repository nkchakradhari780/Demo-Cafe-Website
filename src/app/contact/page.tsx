"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, Mail, MapPin, Clock, MessageSquare, CheckCircle, ArrowRight } from "lucide-react";
import Button from "@/components/Button";

interface ContactForm {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export default function ContactPage() {
  const [form, setForm] = useState<ContactForm>({
    name: "",
    email: "",
    subject: "Inquiry",
    message: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [sent, setSent] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const validate = (): boolean => {
    const tempErrors: FormErrors = {};
    if (!form.name.trim()) tempErrors.name = "Please tell us your name.";
    
    if (!form.email.trim()) {
      tempErrors.email = "Please tell us your email.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      tempErrors.email = "Please check your email format.";
    }

    if (!form.message.trim()) tempErrors.message = "Please write a message description.";

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSent(true);
      setForm({ name: "", email: "", subject: "Inquiry", message: "" });
    }, 1500);
  };

  return (
    <article className="bg-cream min-h-screen py-16 px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <div className="flex justify-center items-center space-x-3">
            <span className="h-[1px] w-6 bg-gold-dark" />
            <span className="text-[10px] sm:text-xs font-sans tracking-luxury uppercase text-gold-dark font-semibold">
              Get in Touch
            </span>
            <span className="h-[1px] w-6 bg-gold-dark" />
          </div>
          <h1 className="font-serif text-4xl sm:text-6xl text-charcoal font-light leading-tight">
            Connect With <span className="font-normal italic text-gold-dark">L&apos;Ambre</span>
          </h1>
          <p className="text-xs sm:text-sm text-charcoal/60 font-sans font-light max-w-md mx-auto leading-relaxed">
            Have questions regarding private salons, customized chef caterings, or culinary bookings? Drop us a line and our concierge will contact you.
          </p>
        </div>

        {/* Core Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-20">
          
          {/* Left Column: Contact details & schedules */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* Quick Cards Grid */}
            <div className="bg-alabaster border border-gold/15 p-8 space-y-6">
              <h3 className="font-serif text-2xl text-charcoal font-light pb-4 border-b border-gold/10">
                The Concierge Desk
              </h3>
              
              <div className="space-y-4">
                {/* Location */}
                <div className="flex items-start space-x-4 text-xs font-sans font-light">
                  <MapPin size={18} className="text-gold-dark shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <p className="font-semibold text-charcoal uppercase tracking-luxury text-[10px]">Location</p>
                    <p className="text-charcoal/70">45 Amber Avenue, Gourmet Heights, NY 10012</p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start space-x-4 text-xs font-sans font-light">
                  <Phone size={18} className="text-gold-dark shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <p className="font-semibold text-charcoal uppercase tracking-luxury text-[10px]">Direct Call / WhatsApp</p>
                    <a href="tel:+12125550188" className="text-charcoal/70 hover:text-gold transition-luxury font-medium">+1 (212) 555-0188</a>
                  </div>
                </div>

                {/* Mail */}
                <div className="flex items-start space-x-4 text-xs font-sans font-light">
                  <Mail size={18} className="text-gold-dark shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <p className="font-semibold text-charcoal uppercase tracking-luxury text-[10px]">Inquiries</p>
                    <a href="mailto:reservations@lambredining.com" className="text-charcoal/70 hover:text-gold transition-luxury font-medium">reservations@lambredining.com</a>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick WhatsApp / Call CTAs */}
            <div className="grid grid-cols-2 gap-4">
              <a
                href="tel:+12125550188"
                className="flex items-center justify-center space-x-2 py-4 bg-charcoal text-cream font-sans uppercase tracking-luxury text-[10px] sm:text-xs font-semibold transition-luxury hover:bg-gold hover:text-charcoal border border-charcoal hover:border-gold"
              >
                <Phone size={14} />
                <span>Call Desk</span>
              </a>
              <a
                href="https://wa.me/12125550188"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center space-x-2 py-4 bg-transparent text-charcoal font-sans uppercase tracking-luxury text-[10px] sm:text-xs font-semibold border border-charcoal/20 hover:border-gold-dark hover:text-gold-dark transition-luxury"
              >
                <MessageSquare size={14} className="text-emerald-600" />
                <span>WhatsApp</span>
              </a>
            </div>

            {/* Detailed Operation Times */}
            <div className="bg-alabaster border border-gold/15 p-8 space-y-6">
              <div className="flex items-center space-x-3 text-gold-dark">
                <Clock size={16} />
                <h4 className="font-serif text-lg uppercase tracking-luxury font-medium">Gastronomy Schedule</h4>
              </div>
              
              <div className="space-y-3 text-xs font-sans font-light">
                <div className="flex justify-between border-b border-gold/5 pb-2">
                  <span className="text-charcoal/60">Lunch Seating (Mon - Fri)</span>
                  <span className="font-medium">12:00 PM - 3:00 PM</span>
                </div>
                <div className="flex justify-between border-b border-gold/5 pb-2">
                  <span className="text-charcoal/60">Dinner Seating (Mon - Fri)</span>
                  <span className="font-medium">5:30 PM - 10:00 PM</span>
                </div>
                <div className="flex justify-between border-b border-gold/5 pb-2">
                  <span className="text-charcoal/60">Weekend Gastronomy (Sat - Sun)</span>
                  <span className="font-medium">11:30 AM - 11:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-charcoal/60">The Lounge Bar</span>
                  <span className="font-medium text-gold-dark">Until 12:30 AM</span>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Inquiry Contact Form */}
          <div className="lg:col-span-7 bg-alabaster border border-gold/15 p-8 sm:p-12 shadow-md relative">
            <AnimatePresence mode="wait">
              {!sent ? (
                <motion.div
                  key="contact-form"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-6"
                >
                  <h3 className="font-serif text-2xl sm:text-3xl text-charcoal font-light pb-4 border-b border-gold/10">
                    Send an <span className="font-normal italic text-gold-dark">Inquiry</span>
                  </h3>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Name */}
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-luxury font-semibold text-charcoal/80">Your Name</label>
                      <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleInputChange}
                        placeholder="e.g. Lady Genevieve"
                        className={`w-full px-4 py-3 bg-cream border text-xs text-charcoal outline-none rounded-none transition-luxury focus:border-gold-dark ${
                          errors.name ? "border-red-400" : "border-gold/20"
                        }`}
                      />
                      {errors.name && <p className="text-[9px] text-red-500 font-sans">{errors.name}</p>}
                    </div>

                    {/* Email */}
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-luxury font-semibold text-charcoal/80">Email Address</label>
                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleInputChange}
                        placeholder="e.g. genevieve@soho.com"
                        className={`w-full px-4 py-3 bg-cream border text-xs text-charcoal outline-none rounded-none transition-luxury focus:border-gold-dark ${
                          errors.email ? "border-red-400" : "border-gold/20"
                        }`}
                      />
                      {errors.email && <p className="text-[9px] text-red-500 font-sans">{errors.email}</p>}
                    </div>

                    {/* Subject dropdown */}
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-luxury font-semibold text-charcoal/80">Inquiry Subject</label>
                      <select
                        name="subject"
                        value={form.subject}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-cream border border-gold/20 text-xs text-charcoal outline-none rounded-none transition-luxury focus:border-gold-dark"
                      >
                        <option value="Inquiry">General Dining Inquiry</option>
                        <option value="Private Salon">Private Salon / Occasions</option>
                        <option value="Chef Sourcing">Bespoke Catering / Organic Sourcing</option>
                        <option value="Press">Press & PR Relations</option>
                      </select>
                    </div>

                    {/* Message */}
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-luxury font-semibold text-charcoal/80">Message Description</label>
                      <textarea
                        name="message"
                        value={form.message}
                        onChange={handleInputChange}
                        rows={4}
                        placeholder="e.g. Share details on scheduling a private wine tasting event for 8 guests..."
                        className={`w-full px-4 py-3 bg-cream border text-xs text-charcoal outline-none rounded-none resize-none transition-luxury focus:border-gold-dark ${
                          errors.message ? "border-red-400" : "border-gold/20"
                        }`}
                      />
                      {errors.message && <p className="text-[9px] text-red-500 font-sans">{errors.message}</p>}
                    </div>

                    {/* Submit */}
                    <div>
                      <Button
                        type="submit"
                        variant="primary"
                        disabled={isSubmitting}
                        className="w-full py-4 text-xs font-semibold"
                      >
                        {isSubmitting ? "Routing Message..." : "Transmit Inquiry"}
                      </Button>
                    </div>
                  </form>
                </motion.div>
              ) : (
                /* Dynamic inquiry transmitted visual state */
                <motion.div
                  key="contact-success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6 }}
                  className="flex flex-col items-center justify-center py-16 text-center space-y-6"
                >
                  <div className="p-4 bg-gold/15 border border-gold/30 rounded-full text-gold-dark">
                    <CheckCircle size={32} />
                  </div>
                  <div className="space-y-2">
                    <span className="text-[10px] uppercase tracking-luxury text-gold-dark font-bold">Inquiry Transmitted</span>
                    <h3 className="font-serif text-2xl sm:text-3xl text-charcoal font-light">Thank You for Connecting</h3>
                    <p className="text-xs text-charcoal/65 max-w-sm mx-auto leading-relaxed">
                      We have received your request. Our guest relations manager will reach out to you within the next 24 operating hours.
                    </p>
                  </div>
                  <Button onClick={() => setSent(false)} variant="secondary" className="px-6 py-3 text-[10px]">
                    Send Another Message
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

        {/* Full-width Responsive Google Maps location Frame */}
        <div className="w-full border border-gold/15 shadow-sm overflow-hidden mb-12">
          <div className="bg-charcoal px-6 py-3.5 border-b border-gold/10 flex justify-between items-center">
            <span className="text-[9px] uppercase tracking-luxury text-gold font-bold">Global Coordinates</span>
            <span className="text-[10px] text-cream/40 font-mono">Latitude: 40.7248° N • Longitude: 73.9967° W</span>
          </div>
          <div className="relative w-full h-[350px] sm:h-[420px] bg-alabaster">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3023.2372439162985!2d-73.99967408459424!3d40.72483867933022!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c2598be1a293bf%3A0x6e9f1a23c34a2e5!2sSoHo%2C%20New%20York%2C%20NY!5e0!3m2!1sen!2sus!4v1652876000000!5m2!1sen!2sus"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="L'Ambre SoHo location details map layout"
              className="absolute inset-0 grayscale contrast-110 filter"
            ></iframe>
          </div>
        </div>

      </div>
    </article>
  );
}
