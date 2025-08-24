"use client";

import React from "react";
import { motion } from "framer-motion";
import { ContactForm } from "@/components/contact-form";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function ContactPage() {
  const fadeInUp = {
    initial: { opacity: 0, y: 40 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease: "easeOut" }
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: "Visit Our Office",
      details: [
        "123 Legal Plaza, Suite 500",
        "Downtown District",
        "New York, NY 10001"
      ]
    },
    {
      icon: Phone,
      title: "Call Us",
      details: [
        "Main: (555) 123-4567",
        "Emergency: (555) 123-4568",
        "Fax: (555) 123-4569"
      ]
    },
    {
      icon: Mail,
      title: "Email Us",
      details: [
        "General: contact@ayushilaw.com",
        "New Clients: intake@ayushilaw.com",
        "Media: press@ayushilaw.com"
      ]
    },
    {
      icon: Clock,
      title: "Office Hours",
      details: [
        "Monday - Friday: 8:00 AM - 6:00 PM",
        "Saturday: 9:00 AM - 2:00 PM",
        "Sunday: Emergency Only"
      ]
    }
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="section-padding gradient-primary text-white">
        <div className="container-custom">
          <motion.div
            className="text-center space-y-6 max-w-3xl mx-auto"
            initial="initial"
            animate="animate"
            variants={{
              animate: {
                transition: {
                  staggerChildren: 0.2
                }
              }
            }}
          >
            <motion.h1
              className="text-4xl md:text-5xl lg:text-6xl font-bold font-playfair"
              variants={fadeInUp}
            >
              Contact Us
            </motion.h1>
            <motion.p
              className="text-xl text-white/90 leading-relaxed"
              variants={fadeInUp}
            >
              Ready to discuss your legal needs? Get in touch with our expert team 
              for a free consultation and personalized legal guidance.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Contact Form & Info Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <div className="space-y-6">
                <div>
                  <h2 className="text-3xl font-bold font-playfair mb-4">
                    Schedule a <span className="text-gradient">Free Consultation</span>
                  </h2>
                  <p className="text-muted-foreground text-lg">
                    Fill out the form below and we&apos;ll get back to you within 24 hours 
                    to discuss your legal matter.
                  </p>
                </div>
                <ContactForm />
              </div>
            </motion.div>

            {/* Contact Information */}
            <motion.div
              className="space-y-6"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <div className="space-y-4">
                <h2 className="text-3xl font-bold font-playfair">
                  Get in <span className="text-gradient">Touch</span>
                </h2>
                <p className="text-muted-foreground text-lg">
                  Multiple ways to reach our legal experts. We&apos;re here to help 
                  with all your legal needs.
                </p>
              </div>

              <div className="space-y-4">
                {contactInfo.map((info, index) => (
                  <motion.div
                    key={info.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ 
                      duration: 0.6, 
                      delay: index * 0.1,
                      ease: "easeOut" 
                    }}
                  >
                    <Card className="hover:shadow-lg transition-shadow duration-300">
                      <CardContent className="p-6">
                        <div className="flex items-start space-x-4">
                          <div className="p-3 rounded-lg gradient-primary">
                            <info.icon className="h-6 w-6 text-white" />
                          </div>
                          <div className="space-y-1">
                            <h3 className="font-semibold text-lg">{info.title}</h3>
                            {info.details.map((detail, idx) => (
                              <p key={idx} className="text-muted-foreground">
                                {detail}
                              </p>
                            ))}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="section-padding bg-muted/30">
        <div className="container-custom">
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="text-center space-y-4">
              <h2 className="text-3xl font-bold font-playfair">
                Find <span className="text-gradient">Our Office</span>
              </h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Located in the heart of the legal district, our office is easily 
                accessible by public transportation and offers convenient parking.
              </p>
            </div>
            
            <div className="w-full h-96 bg-muted rounded-lg flex items-center justify-center">
              <div className="text-center space-y-2">
                <MapPin className="h-12 w-12 text-muted-foreground mx-auto" />
                <p className="text-muted-foreground">
                  Interactive map would be embedded here
                </p>
                <p className="text-sm text-muted-foreground">
                  123 Legal Plaza, Suite 500, New York, NY 10001
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
