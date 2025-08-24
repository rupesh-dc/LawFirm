"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

export function StatsSection() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const stats = [
    {
      value: 25,
      suffix: "+",
      label: "Years Experience",
      description: "Serving clients with excellence"
    },
    {
      value: 500,
      suffix: "+",
      label: "Cases Won",
      description: "Successful legal outcomes"
    },
    {
      value: 98,
      suffix: "%",
      label: "Success Rate",
      description: "Client satisfaction guarantee"
    },
    {
      value: 50,
      suffix: "+",
      label: "Expert Attorneys",
      description: "Dedicated legal professionals"
    }
  ];

  return (
    <section ref={sectionRef} className="section-padding gradient-primary text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <defs>
            <pattern id="stats-grid" width="20" height="20" patternUnits="userSpaceOnUse">
              <circle cx="10" cy="10" r="1" fill="currentColor" />
            </pattern>
          </defs>
          <rect width="100" height="100" fill="url(#stats-grid)" />
        </svg>
      </div>

      <div className="container-custom relative z-10">
        <motion.div
          className="text-center space-y-6 mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.215, 0.61, 0.355, 1] }}
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-playfair">
            Proven Track Record of Success
          </h2>
          <p className="text-xl text-white/80 max-w-2xl mx-auto leading-relaxed">
            Our numbers speak for themselves. We&apos;ve built our reputation on delivering 
            exceptional results for our clients across all practice areas.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              className="text-center space-y-2"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ 
                duration: 0.7, 
                delay: index * 0.08,
                ease: [0.215, 0.61, 0.355, 1]
              }}
            >
              <div className="space-y-1">
                <div className="text-4xl md:text-5xl lg:text-6xl font-bold">
                  <AnimatedCounter
                    value={stat.value}
                    suffix={stat.suffix}
                    isInView={isInView}
                    delay={index * 0.08}
                  />
                </div>
                <h3 className="text-lg md:text-xl font-semibold">
                  {stat.label}
                </h3>
                <p className="text-white/70 text-sm md:text-base">
                  {stat.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

interface AnimatedCounterProps {
  value: number;
  suffix: string;
  isInView: boolean;
  delay: number;
}

function AnimatedCounter({ value, suffix, isInView, delay }: AnimatedCounterProps) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    const timer = setTimeout(() => {
      const duration = 2000; // 2 seconds
      const steps = 60;
      const increment = value / steps;
      let current = 0;

      const interval = setInterval(() => {
        current += increment;
        if (current >= value) {
          setCount(value);
          clearInterval(interval);
        } else {
          setCount(Math.floor(current));
        }
      }, duration / steps);

      return () => clearInterval(interval);
    }, delay * 1000);

    return () => clearTimeout(timer);
  }, [isInView, value, delay]);

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
}
