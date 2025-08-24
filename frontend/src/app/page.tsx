"use client";

import React from "react";
import { HeroSection } from "@/components/sections/hero-section";
import { AboutSection } from "@/components/sections/about-section";
import { PracticeAreasSection } from "@/components/sections/practice-areas-section";
import { TestimonialsSection } from "@/components/sections/testimonials-section";
import { StatsSection } from "@/components/sections/stats-section";
import { CTASection } from "@/components/sections/cta-section";

export default function Home() {
  return (
    <div className="overflow-x-hidden">
      <HeroSection />
      <AboutSection />
      <PracticeAreasSection />
      <StatsSection />
      <TestimonialsSection />
      <CTASection />
    </div>
  );
}