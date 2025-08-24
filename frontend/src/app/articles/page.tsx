"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, ArrowRight, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { strapiAPI, getStrapiImageUrl, formatStrapiDate } from "@/lib/strapi";

interface Category {
  id: number;
  attributes: {
    name: string;
    slug: string;
    description: string;
    color: string;
    articles: {
      data: Article[];
    };
  };
}

interface Article {
  id: number;
  attributes: {
    title: string;
    slug: string;
    excerpt: string;
    publishedDate: string;
    readTime: number;
    featured: boolean;
    bannerImage: {
      data: {
        attributes: {
          url: string;
          alternativeText: string;
        };
      };
    } | null;
    category: {
      data: Category;
    };
    author: {
      name: string;
      title: string;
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

export default function ArticlesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [articles, setArticles] = useState<Article[]>([]);
  const [featuredArticles, setFeaturedArticles] = useState<Article[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // Fetch data from Strapi
        const [categoriesResponse, articlesResponse, featuredResponse] = await Promise.all([
          strapiAPI.getCategories(),
          strapiAPI.getArticles({ pageSize: 50 }),
          strapiAPI.getFeaturedArticles()
        ]);

        // Convert Strapi entities to component format (new Strapi v5 structure)
        const convertedCategories: Category[] = categoriesResponse
          .filter((cat: any) => cat && cat.name) // Filter out invalid entries
          .map((cat: any) => ({
            id: cat.id,
            attributes: {
              name: cat.name || 'Unnamed Category',
              slug: cat.slug || 'unnamed',
              description: cat.description || '',
              color: cat.color || '#3B82F6',
              articles: { data: [] }
            }
          }));

        const convertedArticles: Article[] = (articlesResponse.data || [])
          .filter((article: any) => article && article.title) // Filter out invalid entries
          .map((article: any) => ({
            id: article.id,
            attributes: {
              title: article.title || 'Untitled Article',
              slug: article.slug || 'untitled',
              excerpt: article.excerpt || '',
              publishedDate: article.publishedDate || new Date().toISOString(),
              readTime: article.readTime || 5,
              featured: article.featured || false,
              bannerImage: article.bannerImage ? {
                data: {
                  attributes: {
                    url: getStrapiImageUrl(article.bannerImage.url),
                    alternativeText: article.bannerImage.alternativeText || article.title
                  }
                }
              } : null,
              category: {
                data: {
                  id: article.category.id,
                  attributes: {
                    name: article.category.name,
                    slug: article.category.slug,
                    description: article.category.description || '',
                    color: article.category.color || '#3B82F6',
                    articles: { data: [] }
                  }
                }
              },
              author: {
                name: article.author?.name || 'Ayushi Mishra And Associates Team',
                title: article.author?.title || 'Legal Expert',
                avatar: article.author?.avatar ? {
                  data: {
                    attributes: {
                      url: getStrapiImageUrl(article.author.avatar.url),
                      alternativeText: article.author.avatar.alternativeText || article.author.name
                    }
                  }
                } : null
              }
            }
          }));

        const convertedFeatured: Article[] = (featuredResponse || [])
          .filter((article: any) => article && article.title) // Filter out invalid entries
          .map((article: any) => ({
            id: article.id,
            attributes: {
              title: article.title || 'Untitled Article',
              slug: article.slug || 'untitled',
              excerpt: article.excerpt || '',
              publishedDate: article.publishedDate || new Date().toISOString(),
              readTime: article.readTime || 5,
              featured: article.featured || false,
              bannerImage: article.bannerImage ? {
                data: {
                  attributes: {
                    url: getStrapiImageUrl(article.bannerImage.url),
                    alternativeText: article.bannerImage.alternativeText || article.title
                  }
                }
              } : null,
              category: {
                data: {
                  id: article.category.id,
                  attributes: {
                    name: article.category.name,
                    slug: article.category.slug,
                    description: article.category.description || '',
                    color: article.category.color || '#3B82F6',
                    articles: { data: [] }
                  }
                }
              },
              author: {
                name: article.author?.name || 'Ayushi Mishra And Associates Team',
                title: article.author?.title || 'Legal Expert',
                avatar: article.author?.avatar ? {
                  data: {
                    attributes: {
                      url: getStrapiImageUrl(article.author.avatar.url),
                      alternativeText: article.author.avatar.alternativeText || article.author.name
                    }
                  }
                } : null
              }
            }
          }));

        setCategories(convertedCategories);
        setArticles(convertedArticles);
        setFeaturedArticles(convertedFeatured);
      } catch (err) {
        console.error('Error fetching articles:', err);
        setError('Failed to load articles. Please make sure Strapi is running and configured correctly.');
        
        // Fallback to empty state
        setCategories([]);
        setArticles([]);
        setFeaturedArticles([]);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const filteredArticles = articles.filter((article) => {
    const matchesSearch = !searchTerm || 
                         article.attributes.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         article.attributes.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = !selectedCategory || 
                           article.attributes.category.data.attributes.slug === selectedCategory;
    
    // Debug logging
    console.log('Filtering article:', {
      title: article.attributes.title,
      categorySlug: article.attributes.category.data.attributes.slug,
      selectedCategory,
      matchesCategory,
      matchesSearch
    });
    
    return matchesSearch && matchesCategory;
  });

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
          <p className="text-muted-foreground">Loading articles...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center">
        <div className="text-center max-w-md mx-auto">
          <div className="text-red-500 text-6xl mb-4">⚠️</div>
          <h1 className="text-2xl font-bold mb-2">Unable to Load Articles</h1>
          <p className="text-muted-foreground mb-4">{error}</p>
          <Button onClick={() => window.location.reload()}>
            Try Again
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="section-padding bg-gradient-to-br from-blue-100 via-purple-100 via-indigo-150 to-cyan-200">
        <div className="absolute inset-0 bg-white/20"/>
        <div className="container-custom relative">
          <motion.div
            className="text-center space-y-6 max-w-3xl mx-auto"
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
            <motion.h1
              className="text-4xl md:text-5xl lg:text-6xl font-bold font-serif"
              variants={fadeInUp}
            >
              Legal <span className="text-gradient">Insights & News</span>
            </motion.h1>
            <motion.p
              className="text-xl text-white/90 leading-relaxed"
              variants={fadeInUp}
            >
              Stay informed with expert legal analysis, industry updates, and practical 
              guidance from our experienced attorneys.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Search and Filter Section */}
      <section className="section-padding bg-muted/30">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto space-y-8">
            {/* Search Bar */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search articles..."
                className="pl-10 py-3 text-lg"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            {/* Categories Filter */}
            {categories.length > 0 && (
              <div className="flex flex-wrap gap-3 justify-center">
                <Button
                  variant={selectedCategory === null ? "default" : "outline"}
                  onClick={() => setSelectedCategory(null)}
                  className="rounded-full cursor-pointer"
                >
                  All Categories
                </Button>
                {categories.map((category) => (
                  <Button
                    key={category.id}
                    variant={selectedCategory === category.attributes.slug ? "default" : "outline"}
                    onClick={() => {
                      console.log('Category clicked:', category.attributes.slug);
                      setSelectedCategory(category.attributes.slug);
                    }}
                    className="rounded-full cursor-pointer"
                    style={{
                      backgroundColor: selectedCategory === category.attributes.slug ? category.attributes.color : undefined,
                      borderColor: category.attributes.color
                    }}
                  >
                    {category.attributes.name}
                  </Button>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Featured Articles */}
      {featuredArticles.length > 0 && (
        <section className="section-padding">
          <div className="container-custom">
            <motion.div
              className="space-y-8"
              initial="initial"
              whileInView="animate"
              viewport={{ once: true, margin: "-100px" }}
            >
              <motion.h2
                className="text-3xl font-bold font-serif text-center"
                variants={fadeInUp}
              >
                Featured <span className="text-gradient">Articles</span>
              </motion.h2>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {featuredArticles.slice(0, 2).map((article, index) => (
                  <motion.div
                    key={article.id}
                    variants={{
                      initial: { opacity: 0, y: 40 },
                      animate: { 
                        opacity: 1, 
                        y: 0,
                        transition: { 
                          duration: 1.4,
                          delay: index * 0.1,
                          ease: [0.215, 0.61, 0.355, 1],
                          ...springConfig
                        }
                      }
                    }}
                  >
                    <ArticleCard article={article} featured />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {/* All Articles */}
      <section className="section-padding bg-muted/30">
        <div className="container-custom">
          <motion.div
            className="space-y-8"
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-100px" }}
          >
            <motion.h2
              className="text-3xl font-bold font-serif text-center"
              variants={fadeInUp}
            >
              Latest <span className="text-gradient">Articles</span>
            </motion.h2>
            
            {filteredArticles.length === 0 ? (
              <motion.div
                className="text-center py-16"
                variants={fadeInUp}
              >
                <p className="text-muted-foreground text-lg">
                  {searchTerm || selectedCategory ? 'No articles found matching your criteria.' : 'No articles available yet.'}
                </p>
              </motion.div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredArticles.map((article, index) => (
                  <motion.div
                    key={article.id}
                    variants={{
                      initial: { opacity: 0, y: 40 },
                      animate: { 
                        opacity: 1, 
                        y: 0,
                        transition: { 
                          duration: 1.2,
                          delay: index * 0.06,
                          ease: [0.215, 0.61, 0.355, 1],
                          ...springConfig
                        }
                      }
                    }}
                  >
                    <ArticleCard article={article} />
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>
        </div>
      </section>
    </div>
  );
}

interface ArticleCardProps {
  article: Article;
  featured?: boolean;
}

function ArticleCard({ article, featured = false }: ArticleCardProps) {
  const handleCardClick = () => {
    console.log('Article clicked:', article.attributes.slug);
    window.location.href = `/articles/${article.attributes.slug}`;
  };

  return (
    <Card 
      className={`group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-0 shadow-md h-full cursor-pointer ${featured ? 'lg:col-span-1' : ''}`}
      onClick={handleCardClick}
    >
      <CardContent className="p-0 h-full flex flex-col">
        {/* Image */}
        <div className={`${featured ? 'h-64' : 'h-48'} bg-muted flex items-center justify-center rounded-t-lg overflow-hidden`}>
          {article.attributes.bannerImage?.data ? (
            <img
              src={article.attributes.bannerImage.data.attributes.url}
              alt={article.attributes.bannerImage.data.attributes.alternativeText}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          ) : (
            <span className="text-muted-foreground">Article Image</span>
          )}
        </div>

        {/* Content */}
        <div className="p-6 flex-1 flex flex-col">
          <div className="flex-1">
            {/* Category */}
            <Badge 
              className="mb-3"
              style={{ backgroundColor: article.attributes.category.data.attributes.color }}
            >
              {article.attributes.category.data.attributes.name}
            </Badge>

            {/* Title */}
            <h3 className={`${featured ? 'text-xl' : 'text-lg'} font-bold group-hover:text-primary transition-colors line-clamp-2 mb-3`}>
              {article.attributes.title}
            </h3>

            {/* Excerpt */}
            <p className="text-muted-foreground line-clamp-3 mb-4">
              {article.attributes.excerpt}
            </p>
          </div>

          {/* Meta Info */}
          <div className="flex items-center justify-between pt-4 border-t">
            <div className="flex items-center space-x-4 text-sm text-muted-foreground">
              <div className="flex items-center space-x-1">
                <Calendar className="h-4 w-4" />
                <span>{formatStrapiDate(article.attributes.publishedDate)}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Clock className="h-4 w-4" />
                <span>{article.attributes.readTime} min read</span>
              </div>
            </div>
            
            <Button 
              size="sm" 
              variant="ghost" 
              className="group/btn pointer-events-none"
              onClick={(e) => e.stopPropagation()}
            >
              <Link href={`/articles/${article.attributes.slug}`} className="flex items-center space-x-1 pointer-events-auto">
                <span>Read More</span>
                <ArrowRight className="h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
              </Link>
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}