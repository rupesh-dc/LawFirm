"use client";

import React from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { 
  Scale, 
  Target, 
  Heart, 
  Users, 
  Award, 
  Shield,
  CheckCircle,
  Calendar,
  MapPin,
  Phone,
  Mail,
  Linkedin,
  Twitter
} from "lucide-react";

export default function AboutPage() {
  // Apple-style smooth easing
  const springConfig = {
    type: "spring",
    damping: 30,
    stiffness: 100,
    mass: 0.8
  };

  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { 
      duration: 1.2, 
      ease: [0.215, 0.61, 0.355, 1],
      ...springConfig
    }
  };

  const fadeInLeft = {
    initial: { opacity: 0, x: -80 },
    animate: { opacity: 1, x: 0 },
    transition: { 
      duration: 1.4, 
      ease: [0.215, 0.61, 0.355, 1],
      ...springConfig
    }
  };

  const fadeInRight = {
    initial: { opacity: 0, x: 80 },
    animate: { opacity: 1, x: 0 },
    transition: { 
      duration: 1.4, 
      ease: [0.215, 0.61, 0.355, 1],
      ...springConfig
    }
  };

  const teamMembers = [
    {
      name: "Sarah Mitchell",
      role: "Managing Partner",
      specialization: "Corporate Law & M&A",
      image: "/api/placeholder/300/400",
      bio: "With over 20 years of experience, Sarah leads our corporate practice and has advised on transactions worth over $2 billion.",
      education: "Harvard Law School, JD • Columbia University, MBA",
      linkedin: "#",
      email: "s.mitchell@elitelegal.com"
    },
    {
      name: "Michael Chen",
      role: "Senior Partner", 
      specialization: "Litigation & Dispute Resolution",
      image: "/api/placeholder/300/400",
      bio: "Michael has successfully represented clients in complex commercial litigation matters across state and federal courts.",
      education: "Stanford Law School, JD • UC Berkeley, BA",
      linkedin: "#",
      email: "m.chen@elitelegal.com"
    },
    {
      name: "Emily Rodriguez",
      role: "Partner",
      specialization: "Employment & Labor Law",
      image: "/api/placeholder/300/400", 
      bio: "Emily specializes in employment law and has helped hundreds of businesses navigate complex workplace regulations.",
      education: "NYU School of Law, JD • Georgetown University, BA",
      linkedin: "#",
      email: "e.rodriguez@elitelegal.com"
    },
    {
      name: "David Thompson",
      role: "Partner",
      specialization: "Real Estate & Property Law",
      image: "/api/placeholder/300/400",
      bio: "David brings extensive experience in commercial and residential real estate transactions and development projects.",
      education: "Yale Law School, JD • Princeton University, BA",
      linkedin: "#", 
      email: "d.thompson@elitelegal.com"
    }
  ];

  const values = [
    {
      icon: Scale,
      title: "Integrity",
      description: "We uphold the highest ethical standards in every case, ensuring transparent and honest communication with our clients at all times."
    },
    {
      icon: Target,
      title: "Excellence",
      description: "Our commitment to exceptional results drives us to go above and beyond for every client, delivering superior legal outcomes."
    },
    {
      icon: Heart,
      title: "Dedication",
      description: "We are passionate advocates who fight tirelessly for our clients' rights and interests with unwavering commitment."
    },
    {
      icon: Users,
      title: "Collaboration",
      description: "We work as a unified team, leveraging our collective expertise to provide comprehensive legal solutions."
    }
  ];

  const milestones = [
    { year: "2001", event: "Founded Ayushi Mishra And Associates" },
    { year: "2005", event: "Reached 100+ successful cases" },
    { year: "2010", event: "Expanded to corporate law practice" },
    { year: "2015", event: "Opened second office location" },
    { year: "2020", event: "Achieved AV Preeminent rating" },
    { year: "2024", event: "Celebrating 23 years of excellence" }
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="section-padding bg-gradient-to-br from-blue-100 via-purple-100 via-indigo-150 to-cyan-200">
        <div className="absolute inset-0 bg-white/20"/>
        <div className="container-custom relative">
          <motion.div
            className="text-center space-y-6 max-w-4xl mx-auto"
            initial="initial"
            animate="animate"
            variants={{
              animate: {
                transition: {
                  staggerChildren: 0.12,
                  delayChildren: 0.1
                }
              }
            }}
          >
            <motion.div variants={fadeInUp}>
              <Badge className="bg-primary/10 text-primary border-primary/20">
                About Ayushi Mishra And Associates
              </Badge>
            </motion.div>
            <motion.h1
              className="text-4xl md:text-5xl lg:text-6xl font-bold font-serif leading-tight"
              variants={fadeInUp}
            >
              <span className="text-gradient">Building Trust</span> Through 
              <br />Legal Excellence
            </motion.h1>
            <motion.p
              className="text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto"
              variants={fadeInUp}
            >
              For over two decades, Ayushi Mishra And Associates has been dedicated to providing exceptional legal services 
              with integrity, expertise, and a commitment to achieving the best possible outcomes for our clients.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              className="space-y-6"
              initial="initial"
              whileInView="animate"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeInLeft}
            >
              <div>
                <span className="text-primary font-semibold text-lg">Our Story</span>
                <h2 className="text-3xl md:text-4xl font-bold font-serif mt-2">
                  <span className="text-gradient">25+ Years</span> of Legal Excellence
                </h2>
              </div>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Founded in 2001, Ayushi Mishra And Associates began with a simple mission: to provide 
                  sophisticated legal counsel with a personal touch. What started as a small practice 
                  has grown into one of the region's most respected law firms.
                </p>
                <p>
                  Our founders, driven by a shared commitment to excellence and client service, 
                  established a firm culture that prioritizes integrity, innovation, and results. 
                  Today, we continue to uphold these values while adapting to meet the evolving 
                  needs of our clients in an increasingly complex legal landscape.
                </p>
                <p>
                  From our early days handling local business matters to our current practice 
                  representing Fortune 500 companies and high-net-worth individuals, we've 
                  maintained our core belief that every client deserves exceptional representation.
                </p>
              </div>
            </motion.div>

            <motion.div
              className="space-y-6"
              initial="initial"
              whileInView="animate"
              viewport={{ once: true, margin: "-100px" }}
              variants={{
                ...fadeInRight,
                transition: {
                  ...fadeInRight.transition,
                  delay: 0.2
                }
              }}
            >
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-6 bg-primary/5 rounded-lg">
                  <div className="text-3xl font-bold text-primary">500+</div>
                  <div className="text-sm text-muted-foreground">Cases Won</div>
                </div>
                <div className="text-center p-6 bg-primary/5 rounded-lg">
                  <div className="text-3xl font-bold text-primary">25+</div>
                  <div className="text-sm text-muted-foreground">Years Experience</div>
                </div>
                <div className="text-center p-6 bg-primary/5 rounded-lg">
                  <div className="text-3xl font-bold text-primary">98%</div>
                  <div className="text-sm text-muted-foreground">Success Rate</div>
                </div>
                <div className="text-center p-6 bg-primary/5 rounded-lg">
                  <div className="text-3xl font-bold text-primary">15+</div>
                  <div className="text-sm text-muted-foreground">Expert Attorneys</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section-padding bg-muted/30">
        <div className="container-custom">
          <motion.div
            className="text-center space-y-6 mb-16"
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-80px" }}
            variants={fadeInUp}
          >
            <h2 className="text-3xl md:text-4xl font-bold font-serif">
              Our <span className="text-gradient">Core Values</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              These fundamental principles guide everything we do and shape how we serve our clients.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 60, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ 
                  duration: 1.2, 
                  ease: [0.215, 0.61, 0.355, 1],
                  delay: index * 0.08,
                  ...springConfig
                }}
              >
                <Card className="h-full hover:shadow-lg transition-all duration-500 hover:-translate-y-2">
                  <CardContent className="p-6 text-center">
                    <div className="p-3 rounded-full bg-primary/10 w-fit mx-auto mb-4">
                      <value.icon className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold mb-3">{value.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {value.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="section-padding">
        <div className="container-custom">
          <motion.div
            className="text-center space-y-6 mb-16"
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-80px" }}
            variants={fadeInUp}
          >
            <h2 className="text-3xl md:text-4xl font-bold font-serif">
              Meet Our <span className="text-gradient">Expert Team</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our attorneys bring decades of experience and a proven track record of success 
              across multiple practice areas.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 80, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ 
                  duration: 1.4, 
                  ease: [0.215, 0.61, 0.355, 1],
                  delay: index * 0.1,
                  ...springConfig
                }}
              >
                <Card className="h-full hover:shadow-xl transition-all duration-700 hover:-translate-y-3">
                  <CardContent className="p-0">
                    <div className="h-64 bg-muted flex items-center justify-center rounded-t-lg">
                      <span className="text-muted-foreground">Attorney Photo</span>
                    </div>
                    <div className="p-6 space-y-4">
                      <div>
                        <h3 className="text-xl font-bold">{member.name}</h3>
                        <p className="text-primary font-medium">{member.role}</p>
                        <p className="text-sm text-muted-foreground">{member.specialization}</p>
                      </div>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {member.bio}
                      </p>
                      <div className="text-xs text-muted-foreground">
                        <strong>Education:</strong> {member.education}
                      </div>
                      <div className="flex items-center space-x-3 pt-2">
                        <a href={`mailto:${member.email}`} className="text-primary hover:text-primary/80 transition-colors duration-300">
                          <Mail className="h-4 w-4" />
                        </a>
                        <a href={member.linkedin} className="text-primary hover:text-primary/80 transition-colors duration-300">
                          <Linkedin className="h-4 w-4" />
                        </a>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="section-padding bg-muted/30">
        <div className="container-custom">
          <motion.div
            className="text-center space-y-6 mb-16"
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-80px" }}
            variants={fadeInUp}
          >
            <h2 className="text-3xl md:text-4xl font-bold font-serif">
              Our <span className="text-gradient">Journey</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Key milestones that have shaped our firm's growth and success over the years.
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            <div className="relative">
              <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-primary/20"></div>
              {milestones.map((milestone, index) => (
                <motion.div
                  key={milestone.year}
                  className="relative flex items-center space-x-8 pb-8"
                  initial={{ opacity: 0, x: -60 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ 
                    duration: 1.2, 
                    ease: [0.215, 0.61, 0.355, 1],
                    delay: index * 0.1,
                    ...springConfig
                  }}
                >
                  <motion.div 
                    className="w-16 h-16 bg-primary rounded-full flex items-center justify-center text-white font-bold"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.3, ease: [0.215, 0.61, 0.355, 1] }}
                  >
                    {milestone.year}
                  </motion.div>
                  <div>
                    <p className="text-lg font-medium">{milestone.event}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding gradient-secondary text-white">
        <div className="container-custom">
          <motion.div
            className="text-center space-y-6 max-w-3xl mx-auto"
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-80px" }}
            variants={{
              animate: {
                transition: {
                  staggerChildren: 0.12,
                  delayChildren: 0.1
                }
              }
            }}
          >
            <motion.h2
              className="text-3xl md:text-4xl font-bold font-serif"
              variants={fadeInUp}
            >
              Ready to Work With Us?
            </motion.h2>
            <motion.p
              className="text-xl text-white/90 leading-relaxed"
              variants={fadeInUp}
            >
              Experience the difference that dedicated, experienced legal counsel can make. 
              Contact us today for a consultation.
            </motion.p>
            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-6"
              variants={fadeInUp}
            >
              <Link href="/contact" className="btn-primary btn-large bg-white text-primary hover:bg-white/90">
                Schedule Consultation
              </Link>
              <Link href="tel:+1-555-123-4567" className="btn-secondary btn-large border-white text-white hover:bg-white hover:text-primary">
                Call (555) 123-4567
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}