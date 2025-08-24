"use client";

import React from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { 
  Building2, 
  Gavel, 
  Home, 
  Users, 
  Lightbulb, 
  Calculator,
  Shield,
  Heart,
  Scale,
  ArrowRight,
  CheckCircle,
  Phone,
  Calendar
} from "lucide-react";

export default function PracticeAreasPage() {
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

  const practiceAreas = [
    {
      icon: Building2,
      title: "Corporate Law",
      slug: "corporate-law",
      description: "Comprehensive business legal services for companies of all sizes, from startups to Fortune 500 corporations.",
      services: [
        "Mergers & Acquisitions",
        "Corporate Governance", 
        "Securities Law",
        "Business Formation",
        "Contract Negotiation",
        "Regulatory Compliance"
      ],
      expertise: "Our corporate law team has advised on transactions worth over $2 billion and helped hundreds of businesses navigate complex legal challenges.",
      caseStudy: "Successfully guided a tech startup through a $50M acquisition, ensuring optimal terms and seamless transition.",
      color: "bg-blue-500"
    },
    {
      icon: Gavel,
      title: "Litigation",
      slug: "litigation", 
      description: "Aggressive representation in complex civil and commercial litigation matters across state and federal courts.",
      services: [
        "Commercial Litigation",
        "Employment Disputes",
        "Contract Disputes",
        "Intellectual Property Litigation",
        "Class Action Defense",
        "Appeals"
      ],
      expertise: "With a 95% success rate in trials, our litigation team is known for strategic thinking and courtroom excellence.",
      caseStudy: "Won a landmark $25M judgment for a client in a complex commercial dispute involving breach of contract.",
      color: "bg-red-500"
    },
    {
      icon: Home,
      title: "Real Estate",
      slug: "real-estate",
      description: "Complete real estate legal services for residential and commercial transactions, development, and property disputes.",
      services: [
        "Commercial Real Estate",
        "Residential Transactions", 
        "Property Development",
        "Zoning & Land Use",
        "Real Estate Financing",
        "Title Issues"
      ],
      expertise: "Our real estate practice has closed over $500M in transactions and resolved countless property disputes.",
      caseStudy: "Facilitated the development of a $100M mixed-use complex, navigating complex zoning and financing requirements.",
      color: "bg-green-500"
    },
    {
      icon: Users,
      title: "Employment Law",
      slug: "employment-law",
      description: "Protecting both employers and employees in workplace legal matters and compliance issues.",
      services: [
        "Employment Contracts",
        "Wrongful Termination",
        "Discrimination Claims",
        "Wage & Hour Disputes",
        "Executive Compensation",
        "HR Policy Development"
      ],
      expertise: "We've helped over 200 companies develop compliant HR policies and successfully defended numerous employment claims.",
      caseStudy: "Secured favorable settlement for executive in wrongful termination case involving $2M in damages.",
      color: "bg-purple-500"
    },
    {
      icon: Lightbulb,
      title: "Intellectual Property",
      slug: "intellectual-property",
      description: "Safeguarding your innovations, trademarks, and creative works in an increasingly competitive marketplace.",
      services: [
        "Patent Applications",
        "Trademark Registration",
        "Copyright Protection",
        "Trade Secret Protection",
        "IP Litigation",
        "Licensing Agreements"
      ],
      expertise: "Our IP attorneys have secured hundreds of patents and trademarks, protecting millions in intellectual property value.",
      caseStudy: "Protected a tech company's key patent portfolio worth $10M through strategic prosecution and defense.",
      color: "bg-yellow-500"
    },
    {
      icon: Calculator,
      title: "Tax Law",
      slug: "tax-law",
      description: "Strategic tax planning and compliance for individuals and businesses to minimize liability and ensure compliance.",
      services: [
        "Tax Planning",
        "IRS Audits",
        "Estate Tax Planning",
        "Corporate Tax Strategy",
        "Tax Controversy",
        "International Tax"
      ],
      expertise: "Our tax practice has saved clients millions in tax liability through strategic planning and effective dispute resolution.",
      caseStudy: "Reduced a corporation's tax burden by $5M annually through strategic restructuring and compliance optimization.",
      color: "bg-indigo-500"
    }
  ];

  const whyChooseUs = [
    {
      icon: Shield,
      title: "Proven Track Record",
      description: "25+ years of experience with a 98% success rate across all practice areas."
    },
    {
      icon: Users,
      title: "Expert Team",
      description: "Board-certified attorneys with specialized expertise in their respective fields."
    },
    {
      icon: Heart,
      title: "Client-Focused",
      description: "Personalized attention and tailored legal strategies for each unique situation."
    },
    {
      icon: Scale,
      title: "Ethical Standards",
      description: "Unwavering commitment to integrity and the highest professional standards."
    }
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
                Our Practice Areas
              </Badge>
            </motion.div>
            <motion.h1
              className="text-4xl md:text-5xl lg:text-6xl font-bold font-serif leading-tight"
              variants={fadeInUp}
            >
              <span className="text-gradient">Comprehensive Legal</span>
              <br />Services & Expertise
            </motion.h1>
            <motion.p
              className="text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto"
              variants={fadeInUp}
            >
              Our experienced attorneys provide expert legal counsel across multiple practice areas, 
              ensuring comprehensive solutions for all your legal needs with proven results.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Practice Areas Grid */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {practiceAreas.map((area, index) => (
              <motion.div
                key={area.slug}
                initial={{ opacity: 0, y: 80, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ 
                  duration: 1.4, 
                  ease: [0.215, 0.61, 0.355, 1],
                  delay: index * 0.08,
                  ...springConfig
                }}
              >
                <Card className="h-full hover:shadow-xl transition-all duration-700 hover:-translate-y-2">
                  <CardContent className="p-8">
                    <div className="space-y-6">
                      {/* Header */}
                      <div className="flex items-start space-x-4">
                        <motion.div 
                          className={`p-4 rounded-xl ${area.color} w-fit`}
                          whileHover={{ scale: 1.1, rotate: 5 }}
                          transition={{ duration: 0.3, ease: [0.215, 0.61, 0.355, 1] }}
                        >
                          <area.icon className="h-8 w-8 text-white" />
                        </motion.div>
                        <div className="flex-1">
                          <h3 className="text-2xl font-bold mb-2">{area.title}</h3>
                          <p className="text-muted-foreground leading-relaxed">
                            {area.description}
                          </p>
                        </div>
                      </div>

                      {/* Services */}
                      <div>
                        <h4 className="font-semibold mb-3 text-primary">Our Services Include:</h4>
                        <div className="grid grid-cols-2 gap-2">
                          {area.services.map((service, serviceIndex) => (
                            <motion.div 
                              key={serviceIndex} 
                              className="flex items-center space-x-2"
                              initial={{ opacity: 0, x: -20 }}
                              whileInView={{ opacity: 1, x: 0 }}
                              viewport={{ once: true }}
                              transition={{ 
                                duration: 0.8, 
                                ease: [0.215, 0.61, 0.355, 1],
                                delay: serviceIndex * 0.05 
                              }}
                            >
                              <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                              <span className="text-sm text-muted-foreground">{service}</span>
                            </motion.div>
                          ))}
                        </div>
                      </div>

                      {/* Expertise */}
                      <motion.div 
                        className="bg-muted/50 p-4 rounded-lg"
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ 
                          duration: 0.8, 
                          ease: [0.215, 0.61, 0.355, 1],
                          delay: 0.2
                        }}
                      >
                        <h4 className="font-semibold mb-2 text-primary">Our Expertise</h4>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {area.expertise}
                        </p>
                      </motion.div>

                      {/* Case Study */}
                      <motion.div 
                        className="border-l-4 border-primary pl-4"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ 
                          duration: 0.8, 
                          ease: [0.215, 0.61, 0.355, 1],
                          delay: 0.3
                        }}
                      >
                        <h4 className="font-semibold mb-2 text-primary">Recent Success</h4>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {area.caseStudy}
                        </p>
                      </motion.div>

                      {/* CTA */}
                      <motion.div 
                        className="pt-4"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ 
                          duration: 0.8, 
                          ease: [0.215, 0.61, 0.355, 1],
                          delay: 0.4
                        }}
                      >
                        <Link 
                          href={`/practice-areas/${area.slug}`}
                          className="btn-ghost flex items-center space-x-2 group/btn transition-all duration-300"
                        >
                          <span>Learn More About {area.title}</span>
                          <ArrowRight className="h-4 w-4 group-hover/btn:translate-x-1 transition-transform duration-300" />
                        </Link>
                      </motion.div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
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
              Why Choose <span className="text-gradient">Ayushi Mishra And Associates</span>?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our commitment to excellence and client success sets us apart from other law firms.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyChooseUs.map((reason, index) => (
              <motion.div
                key={reason.title}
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
                <Card className="h-full text-center hover:shadow-lg transition-all duration-700 hover:-translate-y-2">
                  <CardContent className="p-6">
                    <motion.div 
                      className="p-3 rounded-full bg-primary/10 w-fit mx-auto mb-4"
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ duration: 0.3, ease: [0.215, 0.61, 0.355, 1] }}
                    >
                      <reason.icon className="h-8 w-8 text-primary" />
                    </motion.div>
                    <h3 className="text-xl font-semibold mb-3">{reason.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {reason.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Awards & Recognition */}
      <section className="section-padding">
        <div className="container-custom">
          <motion.div
            className="text-center space-y-8"
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-80px" }}
            variants={{
              animate: {
                transition: {
                  staggerChildren: 0.1,
                  delayChildren: 0.1
                }
              }
            }}
          >
            <motion.h2 
              className="text-3xl md:text-4xl font-bold font-serif"
              variants={fadeInUp}
            >
              Awards & <span className="text-gradient">Recognition</span>
            </motion.h2>
            
            <motion.div 
              className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center"
              variants={{
                animate: {
                  transition: {
                    staggerChildren: 0.08
                  }
                }
              }}
            >
              {[
                { title: "AV Preeminent", subtitle: "Martindale-Hubbell Rating" },
                { title: "Super Lawyers", subtitle: "Top 5% of Attorneys" },
                { title: "Best Law Firm", subtitle: "U.S. News & World Report" },
                { title: "Chambers Ranked", subtitle: "Leading Practitioners" }
              ].map((award, index) => (
                <motion.div 
                  key={award.title}
                  className="text-center space-y-2"
                  variants={{
                    initial: { opacity: 0, y: 40 },
                    animate: { 
                      opacity: 1, 
                      y: 0,
                      transition: { 
                        duration: 1.0, 
                        ease: [0.215, 0.61, 0.355, 1],
                        ...springConfig
                      }
                    }
                  }}
                >
                  <div className="text-2xl font-bold text-primary">{award.title}</div>
                  <div className="text-sm text-muted-foreground">{award.subtitle}</div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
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
              Get Expert Legal Representation
            </motion.h2>
            <motion.p
              className="text-xl text-white/90 leading-relaxed"
              variants={fadeInUp}
            >
              Don't navigate complex legal matters alone. Our experienced attorneys are ready 
              to provide the expert guidance you need to achieve the best possible outcome.
            </motion.p>
            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-6"
              variants={fadeInUp}
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.2, ease: [0.215, 0.61, 0.355, 1] }}
              >
                <Link href="/contact" className="inline-flex items-center space-x-2 btn-large rounded-lg px-8 py-4 text-lg font-semibold bg-white text-primary hover:bg-white/90 transition-all duration-300 hover:shadow-lg">
                  <Calendar className="h-5 w-5" />
                  <span>Schedule Free Consultation</span>
                </Link>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.2, ease: [0.215, 0.61, 0.355, 1] }}
              >
                <Link href="tel:+1-555-123-4567" className="inline-flex items-center space-x-2 btn-large rounded-lg px-8 py-4 text-lg font-semibold border-2 border-white text-white bg-transparent hover:bg-white hover:text-primary transition-all duration-300 hover:shadow-lg">
                  <Phone className="h-5 w-5" />
                  <span>Call (555) 123-4567</span>
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}