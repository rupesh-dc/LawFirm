"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useParams } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Calendar, 
  Clock, 
  ArrowLeft,
  Facebook,
  Twitter,
  Linkedin,
  Mail
} from "lucide-react";
import { strapiAPI, getStrapiImageUrl, formatStrapiDate, type Article as StrapiArticle } from "@/lib/strapi";

interface Article {
  id: number;
  attributes: {
    title: string;
    slug: string;
    excerpt: string;
    content: string;
    publishedDate: string;
    readTime: number;
    featured: boolean;
    tags?: string[];
    bannerImage: {
      data: {
        attributes: {
          url: string;
          alternativeText: string;
        };
      };
    } | null;
    category: {
      data: {
        id: number;
        attributes: {
          name: string;
          slug: string;
          description: string;
          color: string;
        };
      };
    };
    author: {
      name: string;
      title: string;
      bio: string;
      avatar?: {
        data: {
          attributes: {
            url: string;
            alternativeText?: string;
          };
        };
      } | null;
    };
  };
}

export default function ArticlePage() {
  const params = useParams();
  const slug = params.slug as string;
  const [article, setArticle] = useState<Article | null>(null);
  const [relatedArticles, setRelatedArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchArticle = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // Fetch article from Strapi
        const strapiArticle = await strapiAPI.getArticleBySlug(slug);
        
        if (!strapiArticle) {
          setError('Article not found');
          return;
        }

        // Convert Strapi article to component format (new Strapi v5 structure)
        const convertedArticle: Article = {
          id: strapiArticle.id,
          attributes: {
            title: strapiArticle.title,
            slug: strapiArticle.slug,
            excerpt: strapiArticle.excerpt,
            content: strapiArticle.content,
            publishedDate: strapiArticle.publishedDate,
            readTime: strapiArticle.readTime,
            featured: strapiArticle.featured,
            tags: strapiArticle.tags || [],
            bannerImage: strapiArticle.bannerImage ? {
              data: {
                attributes: {
                  url: getStrapiImageUrl(strapiArticle.bannerImage.url),
                  alternativeText: strapiArticle.bannerImage.alternativeText || strapiArticle.title
                }
              }
            } : null,
            category: {
              data: {
                id: strapiArticle.category.id,
                attributes: {
                  name: strapiArticle.category.name,
                  slug: strapiArticle.category.slug,
                  description: strapiArticle.category.description || '',
                  color: strapiArticle.category.color || '#3B82F6'
                }
              }
            },
            author: {
              name: strapiArticle.author?.name || 'Ayushi Mishra And Associates Team',
              title: strapiArticle.author?.title || 'Legal Expert',
              bio: strapiArticle.author?.bio || '',
              avatar: strapiArticle.author?.avatar ? {
                data: {
                  attributes: {
                    url: getStrapiImageUrl(strapiArticle.author.avatar.url),
                    alternativeText: strapiArticle.author.avatar.alternativeText || strapiArticle.author.name
                  }
                }
              } : null
            }
          }
        };

        setArticle(convertedArticle);

        // Fetch related articles
        try {
          const relatedResponse = await strapiAPI.getRelatedArticles(
            strapiArticle.id,
            strapiArticle.category.id,
            3
          );
          
          const convertedRelated: Article[] = relatedResponse.map((related: any) => ({
            id: related.id,
            attributes: {
              title: related.title,
              slug: related.slug,
              excerpt: related.excerpt,
              content: related.content,
              publishedDate: related.publishedDate,
              readTime: related.readTime,
              featured: related.featured,
              tags: related.tags || [],
              bannerImage: related.bannerImage ? {
                data: {
                  attributes: {
                    url: getStrapiImageUrl(related.bannerImage.url),
                    alternativeText: related.bannerImage.alternativeText || related.title
                  }
                }
              } : null,
              category: {
                data: {
                  id: related.category.id,
                  attributes: {
                    name: related.category.name,
                    slug: related.category.slug,
                    description: related.category.description || '',
                    color: related.category.color || '#3B82F6'
                  }
                }
              },
              author: {
                name: related.author?.name || 'Ayushi Mishra And Associates Team',
                title: related.author?.title || 'Legal Expert',
                bio: related.author?.bio || '',
                avatar: related.author?.avatar ? {
                  data: {
                    attributes: {
                      url: getStrapiImageUrl(related.author.avatar.url),
                      alternativeText: related.author.avatar.alternativeText || related.author.name
                    }
                  }
                } : null
              }
            }
          }));
          
          setRelatedArticles(convertedRelated);
        } catch (relatedError) {
          console.error('Error fetching related articles:', relatedError);
          // Don't set error state for related articles, just leave empty
        }
      } catch (err) {
        console.error('Error fetching article:', err);
        setError('Failed to load article. Please make sure Strapi is running and the article exists.');
      } finally {
        setLoading(false);
      }
    };

    if (slug) {
      fetchArticle();
    }
  }, [slug]);

  const shareUrl = typeof window !== 'undefined' ? window.location.href : '';
  const shareTitle = article?.attributes.title || '';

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

  if (loading) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading article...</p>
        </div>
      </div>
    );
  }

  if (error || !article) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center">
        <div className="text-center max-w-md mx-auto">
          <div className="text-red-500 text-6xl mb-4">📄</div>
          <h1 className="text-2xl font-bold mb-2">Article Not Found</h1>
          <p className="text-muted-foreground mb-4">
            {error || 'The article you&apos;re looking for could not be found.'}
          </p>
          <Button asChild>
            <Link href="/articles">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Articles
            </Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-20">
      {/* Back Button */}
      <div className="container-custom py-6">
        <Button variant="ghost" asChild className="mb-4">
          <Link href="/articles" className="flex items-center space-x-2">
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Articles</span>
          </Link>
        </Button>
      </div>

      {/* Article Header */}
      <section className="section-padding bg-gradient-to-br from-blue-100 via-purple-100 via-indigo-150 to-cyan-200">
        <div className="absolute inset-0 bg-white/20"/>
        <div className="container-custom relative">
          <motion.div
            className="max-w-4xl mx-auto space-y-8"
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
            {/* Category and Meta */}
            <motion.div
              className="space-y-4"
              variants={fadeInUp}
            >
              <Badge 
                className="text-sm px-3 py-1"
                style={{ backgroundColor: article.attributes.category.data.attributes.color }}
              >
                {article.attributes.category.data.attributes.name}
              </Badge>
              <div className="flex items-center space-x-4 text-white/80">
                <span className="flex items-center space-x-1">
                  <Calendar className="h-4 w-4" />
                  <span>{formatStrapiDate(article.attributes.publishedDate)}</span>
                </span>
                <span className="flex items-center space-x-1">
                  <Clock className="h-4 w-4" />
                  <span>{article.attributes.readTime} min read</span>
                </span>
              </div>
            </motion.div>

            {/* Title */}
            <motion.h1
              className="text-3xl md:text-4xl lg:text-5xl font-bold font-serif leading-tight text-white"
              variants={fadeInUp}
            >
              {article.attributes.title}
            </motion.h1>

            {/* Excerpt */}
            <motion.p
              className="text-xl text-white/90 leading-relaxed max-w-3xl"
              variants={fadeInUp}
            >
              {article.attributes.excerpt}
            </motion.p>

            {/* Author */}
            <motion.div
              className="flex items-center space-x-4 pt-8 border-t border-white/20"
              variants={fadeInUp}
            >
              {/* Author Avatar */}
              <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center overflow-hidden">
                {article.attributes.author.avatar?.data ? (
                  <img
                    src={article.attributes.author.avatar.data.attributes.url}
                    alt={article.attributes.author.avatar.data.attributes.alternativeText || article.attributes.author.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span className="text-white text-xl font-bold">
                    {article.attributes.author.name.charAt(0)}
                  </span>
                )}
              </div>
              
              {/* Author Info */}
              <div>
                <h3 className="font-semibold text-white text-lg">
                  {article.attributes.author.name}
                </h3>
                <p className="text-white/80">
                  {article.attributes.author.title}
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Article Content */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto space-y-12">
            {/* Banner Image */}
            {article.attributes.bannerImage?.data && (
              <motion.div
                className="h-96 bg-muted rounded-lg overflow-hidden"
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ 
                  duration: 1.2, 
                  ease: [0.215, 0.61, 0.355, 1],
                  ...springConfig
                }}
              >
                <img
                  src={article.attributes.bannerImage.data.attributes.url}
                  alt={article.attributes.bannerImage.data.attributes.alternativeText}
                  className="w-full h-full object-cover"
                />
              </motion.div>
            )}

            {/* Article Body */}
            <motion.div
              className="prose prose-lg max-w-none"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ 
                duration: 1.2, 
                ease: [0.215, 0.61, 0.355, 1],
                ...springConfig
              }}
              dangerouslySetInnerHTML={{ __html: article.attributes.content }}
            />

            {/* Tags */}
            {article.attributes.tags && article.attributes.tags.length > 0 && (
              <motion.div
                className="pt-8 border-t"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ 
                  duration: 1.2, 
                  ease: [0.215, 0.61, 0.355, 1],
                  ...springConfig
                }}
              >
                <h3 className="text-lg font-semibold mb-4">Tags</h3>
                <div className="flex flex-wrap gap-2">
                  {article.attributes.tags.map((tag, index) => (
                    <Badge key={index} variant="outline">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Social Sharing */}
            <motion.div
              className="pt-8 border-t"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ 
                duration: 1.2, 
                ease: [0.215, 0.61, 0.355, 1],
                ...springConfig
              }}
            >
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold mb-4">Share this article</h3>
                  <div className="flex space-x-4">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`, '_blank')}
                    >
                      <Facebook className="h-4 w-4 mr-2" />
                      Facebook
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => window.open(`https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareTitle)}`, '_blank')}
                    >
                      <Twitter className="h-4 w-4 mr-2" />
                      Twitter
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`, '_blank')}
                    >
                      <Linkedin className="h-4 w-4 mr-2" />
                      LinkedIn
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => window.open(`mailto:?subject=${encodeURIComponent(shareTitle)}&body=${encodeURIComponent(shareUrl)}`, '_blank')}
                    >
                      <Mail className="h-4 w-4 mr-2" />
                      Email
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Related Articles */}
      {relatedArticles.length > 0 && (
        <section className="section-padding bg-muted/30">
          <div className="container-custom">
            <motion.div
              className="space-y-8"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ 
                duration: 1.2, 
                ease: [0.215, 0.61, 0.355, 1],
                ...springConfig
              }}
            >
              <h2 className="text-3xl md:text-4xl font-bold font-serif text-center">
                Related <span className="text-gradient">Articles</span>
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {relatedArticles.map((relatedArticle) => (
                  <Card key={relatedArticle.id} className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                    <CardContent className="p-0">
                      <div className="h-48 bg-muted flex items-center justify-center rounded-t-lg overflow-hidden">
                        {relatedArticle.attributes.bannerImage?.data ? (
                          <img
                            src={relatedArticle.attributes.bannerImage.data.attributes.url}
                            alt={relatedArticle.attributes.bannerImage.data.attributes.alternativeText}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        ) : (
                          <span className="text-muted-foreground">Article Image</span>
                        )}
                      </div>
                      <div className="p-6">
                        <Badge 
                          className="mb-3"
                          style={{ backgroundColor: relatedArticle.attributes.category.data.attributes.color }}
                        >
                          {relatedArticle.attributes.category.data.attributes.name}
                        </Badge>
                        <h3 className="font-bold text-lg mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                          {relatedArticle.attributes.title}
                        </h3>
                        <p className="text-muted-foreground line-clamp-2 mb-4">
                          {relatedArticle.attributes.excerpt}
                        </p>
                        <Button asChild size="sm" variant="ghost" className="group/btn">
                          <Link href={`/articles/${relatedArticle.attributes.slug}`}>
                            Read More
                          </Link>
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="section-padding gradient-secondary text-white">
        <div className="container-custom">
          <motion.div
            className="text-center space-y-6 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ 
              duration: 1.2, 
              ease: [0.215, 0.61, 0.355, 1],
              ...springConfig
            }}
          >
            <h2 className="text-3xl md:text-4xl font-bold font-serif">
              Need Legal Assistance?
            </h2>
            <p className="text-xl text-white/90 leading-relaxed">
              Our experienced attorneys are ready to help you navigate complex legal matters. 
              Contact us today for a consultation.
            </p>
            <Button
              size="lg"
              className="bg-white text-primary hover:bg-white/90 transition-all duration-300 transform hover:scale-105"
            >
              <Link href="/contact">Schedule Consultation</Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}