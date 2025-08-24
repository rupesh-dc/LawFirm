"use client";

import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Scale, Target, Heart, CheckCircle } from "lucide-react";
import Link from "next/link";

export function AboutSection() {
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

  const values = [
    {
      icon: Scale,
      title: "Integrity",
      description: "We uphold the highest ethical standards in every case, ensuring transparent and honest communication."
    },
    {
      icon: Target,
      title: "Excellence",
      description: "Our commitment to exceptional results drives us to go above and beyond for every client."
    },
    {
      icon: Heart,
      title: "Dedication",
      description: "We are passionate advocates who fight tirelessly for our clients' rights and interests."
    }
  ];

  const achievements = [
    "Top-rated law firm for 5 consecutive years",
    "Successfully handled 1000+ complex cases",
    "Recognized by leading legal publications",
    "Board-certified attorneys in multiple specialties"
  ];

  return (
    <section className="section-padding bg-muted/30">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <motion.div
            className="space-y-8"
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-100px" }}
          >
            <motion.div variants={fadeInUp} className="space-y-4">
              <div className="inline-block">
                <span className="text-primary font-semibold text-lg">About Ayushi Mishra And Associates</span>
              </div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-playfair">
                <span className="text-gradient">Your Trusted</span> Legal Advocates
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                For over two decades, Ayushi Mishra And Associates has been at the forefront of 
                legal excellence, providing sophisticated legal solutions to individuals 
                and businesses across multiple practice areas.
              </p>
            </motion.div>

            <motion.div variants={fadeInUp} className="space-y-4">
              <h3 className="text-xl font-semibold">Our Achievements</h3>
              <ul className="space-y-3">
                {achievements.map((achievement, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <CheckCircle className="h-6 w-6 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">{achievement}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Link href="/about" className="btn-primary btn-large">
                Learn More About Us
              </Link>
            </motion.div>
          </motion.div>

          {/* Values Cards */}
          <motion.div
            className="space-y-6"
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-100px" }}
          >
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                variants={{
                  initial: { opacity: 0, x: 50 },
                  animate: { 
                                         opacity: 1, 
                     x: 0,
                     transition: { 
                       duration: 0.7, 
                       delay: index * 0.1,
                       ease: [0.215, 0.61, 0.355, 1]
                     }
                  }
                }}
              >
                <Card className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="p-3 rounded-lg gradient-primary group-hover:scale-110 transition-transform duration-300">
                        <value.icon className="h-6 w-6 text-white" />
                      </div>
                      <div className="space-y-2">
                        <h3 className="text-xl font-semibold">{value.title}</h3>
                        <p className="text-muted-foreground leading-relaxed">
                          {value.description}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
