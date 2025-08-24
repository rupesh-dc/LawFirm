"use client";

import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";

export function TestimonialsSection() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "CEO, TechCorp",
      content: "Elite Legal Partners provided exceptional guidance during our complex merger. Their expertise and attention to detail were invaluable throughout the entire process.",
      rating: 5,
      image: "/api/placeholder/80/80"
    },
    {
      name: "Michael Chen",
      role: "Real Estate Developer",
      content: "I've worked with many law firms over the years, but none compare to Elite Legal Partners. They consistently deliver outstanding results with professionalism and integrity.",
      rating: 5,
      image: "/api/placeholder/80/80"
    },
    {
      name: "Emily Rodriguez",
      role: "Small Business Owner",
      content: "The team at Elite Legal Partners helped me navigate a difficult employment law case. Their personalized approach and dedication to my case was remarkable.",
      rating: 5,
      image: "/api/placeholder/80/80"
    },
    {
      name: "David Thompson",
      role: "Startup Founder",
      content: "From intellectual property protection to corporate structuring, Elite Legal Partners has been an invaluable partner in growing our business. Highly recommended!",
      rating: 5,
      image: "/api/placeholder/80/80"
    }
  ];

  const nextTestimonial = useCallback(() => {
    setCurrentTestimonial((prev) => 
      prev === testimonials.length - 1 ? 0 : prev + 1
    );
  }, [testimonials.length]);

  const prevTestimonial = useCallback(() => {
    setCurrentTestimonial((prev) => 
      prev === 0 ? testimonials.length - 1 : prev - 1
    );
  }, [testimonials.length]);

  // Auto-advance testimonials
  useEffect(() => {
    const interval = setInterval(nextTestimonial, 5000);
    return () => clearInterval(interval);
  }, [nextTestimonial]);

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
    <section className="section-padding bg-muted/30">
      <div className="container-custom">
        <motion.div
          className="text-center space-y-6 mb-16"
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
          <motion.div variants={fadeInUp}>
            <span className="text-primary font-semibold text-lg">Client Testimonials</span>
          </motion.div>
          <motion.h2
            className="text-3xl md:text-4xl lg:text-5xl font-bold font-playfair max-w-3xl mx-auto"
            variants={fadeInUp}
          >
            <span className="text-gradient">What Our Clients</span> 
            <span className="text-foreground"> Say About Us</span>
          </motion.h2>
          <motion.p
            className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed"
            variants={fadeInUp}
          >
            Don&apos;t just take our word for it. Hear from the clients who have experienced 
            our commitment to excellence firsthand.
          </motion.p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentTestimonial}
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
              >
                <Card className="border-0 shadow-xl">
                  <CardContent className="p-8 md:p-12">
                    <div className="text-center space-y-6">
                      <div className="mx-auto w-16 h-16 gradient-primary rounded-full flex items-center justify-center">
                        <Quote className="h-8 w-8 text-white" />
                      </div>
                      
                      <div className="flex justify-center space-x-1">
                        {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                          <Star key={i} className="h-5 w-5 fill-current text-yellow-400" />
                        ))}
                      </div>

                      <blockquote className="text-xl md:text-2xl text-muted-foreground italic leading-relaxed">
                        &ldquo;{testimonials[currentTestimonial].content}&rdquo;
                      </blockquote>

                      <div className="space-y-2">
                        <h4 className="text-lg font-semibold">
                          {testimonials[currentTestimonial].name}
                        </h4>
                        <p className="text-muted-foreground">
                          {testimonials[currentTestimonial].role}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </AnimatePresence>

            {/* Navigation Buttons */}
            <div className="absolute top-1/2 -translate-y-1/2 -left-4 md:-left-12">
              <Button
                variant="ghost"
                size="icon"
                className="h-12 w-12 rounded-full bg-background shadow-lg hover:shadow-xl"
                onClick={prevTestimonial}
              >
                <ChevronLeft className="h-6 w-6" />
              </Button>
            </div>
            <div className="absolute top-1/2 -translate-y-1/2 -right-4 md:-right-12">
              <Button
                variant="ghost"
                size="icon"
                className="h-12 w-12 rounded-full bg-background shadow-lg hover:shadow-xl"
                onClick={nextTestimonial}
              >
                <ChevronRight className="h-6 w-6" />
              </Button>
            </div>
          </div>

          {/* Pagination Dots */}
          <div className="flex justify-center space-x-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentTestimonial
                    ? "bg-primary scale-125"
                    : "bg-muted-foreground/30 hover:bg-muted-foreground/50"
                }`}
                onClick={() => setCurrentTestimonial(index)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
