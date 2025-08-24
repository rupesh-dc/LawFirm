"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Shield, Award, Users } from "lucide-react";

export function HeroSection() {
  const fadeInUp = {
    initial: { opacity: 0, y: 40 },
    animate: { opacity: 1, y: 0 },
    transition: { 
      duration: 0.8, 
      ease: [0.215, 0.61, 0.355, 1],
      type: "spring",
      damping: 25,
      stiffness: 120
    }
  };

  const staggerChildren = {
    animate: {
      transition: {
        staggerChildren: 0.08,  // Reduced from 0.2 to 0.08
        delayChildren: 0.1
      }
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Clean diagonal gradient from top-left to bottom-right */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-100 via-purple-100 via-indigo-150 to-cyan-200"/>
      
      {/* Light overlay for perfect text readability */}
      <div className="absolute inset-0 bg-white/20"/>

      <div className="container-custom section-padding relative z-10">
        <motion.div
          className="text-center space-y-8 max-w-4xl mx-auto"
          variants={staggerChildren}
          initial="initial"
          animate="animate"
        >
          {/* Badge */}
          <motion.div variants={fadeInUp}>
            <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium">
              <Award className="h-4 w-4" />
              <span>Award-Winning Legal Excellence</span>
            </div>
          </motion.div>

          {/* Headline */}
          <motion.h1
            className="text-4xl md:text-6xl lg:text-7xl font-bold font-serif leading-tight"
            variants={fadeInUp}
          >
                            <span className="text-gradient">Expert Legal Solutions</span>
            <br />
            <span className="text-foreground">For Complex Challenges</span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed"
            variants={fadeInUp}
          >
            We deliver exceptional legal services with unwavering integrity, 
            cutting-edge expertise, and personalized attention that puts your 
            success at the center of everything we do.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            variants={fadeInUp}
          >
            <Link href="/contact" className="btn-primary btn-large flex items-center space-x-2">
              <span>Book Free Consultation</span>
              <ArrowRight className="h-5 w-5" />
            </Link>
            <Link href="/about" className="btn-secondary btn-large">
              Learn About Us
            </Link>
          </motion.div>

          {/* Trust Indicators */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-16"
            variants={fadeInUp}
          >
            <div className="flex flex-col items-center space-y-2">
              <div className="p-3 rounded-full bg-primary/10">
                <Shield className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-semibold text-lg">25+ Years Experience</h3>
              <p className="text-muted-foreground text-center">
                Proven track record in complex legal matters
              </p>
            </div>
            <div className="flex flex-col items-center space-y-2">
              <div className="p-3 rounded-full bg-primary/10">
                <Users className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-semibold text-lg">500+ Clients Served</h3>
              <p className="text-muted-foreground text-center">
                Trusted by individuals and corporations
              </p>
            </div>
            <div className="flex flex-col items-center space-y-2">
              <div className="p-3 rounded-full bg-primary/10">
                <Award className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-semibold text-lg">98% Success Rate</h3>
              <p className="text-muted-foreground text-center">
                Exceptional outcomes for our clients
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.8 }}
      >
        <motion.div
          className="w-6 h-10 border-2 border-muted-foreground rounded-full flex justify-center"
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <motion.div
            className="w-1 h-3 bg-muted-foreground rounded-full mt-2"
            animate={{ scaleY: [1, 0.5, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
