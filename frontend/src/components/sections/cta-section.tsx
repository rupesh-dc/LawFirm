"use client";

import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Phone, Calendar } from "lucide-react";
import Link from "next/link";

export function CTASection() {
  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { 
      duration: 0.7, 
      ease: [0.215, 0.61, 0.355, 1],
      type: "spring",
      damping: 25,
      stiffness: 120
    }
  };

  return (
    <section className="section-padding gradient-secondary text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <defs>
            <pattern id="cta-pattern" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 0 40 L 40 0 M -10 10 L 10 -10 M 30 50 L 50 30" stroke="currentColor" strokeWidth="1" fill="none" />
            </pattern>
          </defs>
          <rect width="100" height="100" fill="url(#cta-pattern)" />
        </svg>
      </div>

      <div className="container-custom relative z-10">
        <motion.div
          className="text-center space-y-8 max-w-4xl mx-auto"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={{
            animate: {
                              transition: {
                  staggerChildren: 0.08
                }
            }
          }}
        >
          <motion.h2
            className="text-3xl md:text-4xl lg:text-6xl font-bold font-playfair leading-tight"
            variants={fadeInUp}
          >
            Ready to Get Started?
          </motion.h2>

          <motion.p
            className="text-xl md:text-2xl text-white/90 leading-relaxed max-w-3xl mx-auto"
            variants={fadeInUp}
          >
            Take the first step towards resolving your legal matters. 
            Schedule a free consultation with our expert attorneys today.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-6 justify-center items-center pt-8"
            variants={fadeInUp}
          >
            <Link href="/contact" className="inline-flex items-center space-x-2 btn-large rounded-lg px-8 py-4 text-lg font-semibold bg-white text-primary hover:bg-white/90 transition-all duration-300 hover:scale-105 hover:shadow-lg">
              <Calendar className="h-5 w-5" />
              <span>Schedule Free Consultation</span>
              <ArrowRight className="h-5 w-5" />
            </Link>
            
            <Link href="tel:+1-555-123-4567" className="inline-flex items-center space-x-2 btn-large rounded-lg px-8 py-4 text-lg font-semibold border-2 border-white text-white bg-transparent hover:bg-white hover:text-primary transition-all duration-300 hover:scale-105 hover:shadow-lg">
              <Phone className="h-5 w-5" />
              <span>Call Now: (555) 123-4567</span>
            </Link>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-16 border-t border-white/20"
            variants={fadeInUp}
          >
            <div className="text-center space-y-2">
              <h3 className="text-xl font-semibold">Free Consultation</h3>
              <p className="text-white/80">
                No cost, no obligation initial meeting to discuss your case
              </p>
            </div>
            <div className="text-center space-y-2">
              <h3 className="text-xl font-semibold">24/7 Availability</h3>
              <p className="text-white/80">
                Emergency legal assistance available around the clock
              </p>
            </div>
            <div className="text-center space-y-2">
              <h3 className="text-xl font-semibold">No Win, No Fee*</h3>
              <p className="text-white/80">
                Contingency fee structure for qualifying cases
              </p>
            </div>
          </motion.div>

          <motion.p
            className="text-sm text-white/60 pt-8"
            variants={fadeInUp}
          >
            *Terms and conditions apply. Contingency fee structure available for qualifying personal injury and certain litigation cases.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
