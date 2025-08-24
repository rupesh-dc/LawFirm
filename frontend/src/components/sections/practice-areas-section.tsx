"use client";

import React from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Building2, 
  Gavel, 
  Home, 
  Users, 
  Lightbulb, 
  Calculator,
  ArrowRight 
} from "lucide-react";
import Link from "next/link";

export function PracticeAreasSection() {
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

  const practiceAreas = [
    {
      icon: Building2,
      title: "Corporate Law",
      description: "Comprehensive business legal services including mergers, acquisitions, and corporate governance.",
      href: "/practice-areas/corporate-law"
    },
    {
      icon: Gavel,
      title: "Litigation",
      description: "Aggressive representation in complex civil and commercial litigation matters.",
      href: "/practice-areas/litigation"
    },
    {
      icon: Home,
      title: "Real Estate",
      description: "Complete real estate legal services for residential and commercial transactions.",
      href: "/practice-areas/real-estate"
    },
    {
      icon: Users,
      title: "Employment Law",
      description: "Protecting both employers and employees in workplace legal matters.",
      href: "/practice-areas/employment-law"
    },
    {
      icon: Lightbulb,
      title: "Intellectual Property",
      description: "Safeguarding your innovations, trademarks, and creative works.",
      href: "/practice-areas/intellectual-property"
    },
    {
      icon: Calculator,
      title: "Tax Law",
      description: "Strategic tax planning and compliance for individuals and businesses.",
      href: "/practice-areas/tax-law"
    }
  ];

  return (
    <section className="section-padding">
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
            <span className="text-primary font-semibold text-lg">Our Expertise</span>
          </motion.div>
          <motion.h2
            className="text-3xl md:text-4xl lg:text-5xl font-bold font-playfair max-w-3xl mx-auto"
            variants={fadeInUp}
          >
            <span className="text-gradient">Comprehensive Legal Services</span> 
            <span className="text-foreground"> Across Multiple Practice Areas</span>
          </motion.h2>
          <motion.p
            className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed"
            variants={fadeInUp}
          >
            Our experienced attorneys provide expert legal counsel across a wide range 
            of practice areas, ensuring comprehensive solutions for all your legal needs.
          </motion.p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={{
                           animate: {
                 transition: {
                   staggerChildren: 0.06
                 }
               }
          }}
        >
          {practiceAreas.map((area) => (
            <motion.div
              key={area.title}
              variants={{
                initial: { opacity: 0, y: 40 },
                animate: { 
                  opacity: 1, 
                  y: 0,
                                     transition: { 
                     duration: 0.7, 
                     ease: [0.215, 0.61, 0.355, 1]
                   }
                }
              }}
            >
              <Card className="group h-full hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-0 shadow-md">
                <CardContent className="p-8 h-full flex flex-col">
                  <div className="space-y-4 flex-grow">
                    <div className="p-4 rounded-xl gradient-primary group-hover:scale-110 transition-transform duration-300 w-fit">
                      <area.icon className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="text-xl font-bold group-hover:text-primary transition-colors">
                      {area.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {area.description}
                    </p>
                  </div>
                  <div className="mt-6">
                    <Link href={area.href} className="btn-ghost flex items-center space-x-2 group/btn">
                      <span>Learn More</span>
                      <ArrowRight className="h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="text-center mt-16"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
        >
          <Link href="/practice-areas" className="btn-primary btn-large">
            View All Practice Areas
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
