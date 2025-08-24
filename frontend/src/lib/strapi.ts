const STRAPI_API_URL = process.env.NEXT_PUBLIC_STRAPI_API_URL || 'http://localhost:1337';
const STRAPI_API_TOKEN = process.env.NEXT_PUBLIC_STRAPI_API_TOKEN;

interface StrapiResponse<T> {
  data: T;
  meta?: {
    pagination?: {
      page: number;
      pageSize: number;
      pageCount: number;
      total: number;
    };
  };
}

interface StrapiEntity<T> {
  id: number;
  attributes: T;
}

class StrapiAPI {
  private baseUrl: string;
  private token?: string;

  constructor() {
    this.baseUrl = STRAPI_API_URL;
    this.token = STRAPI_API_TOKEN;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<StrapiResponse<T>> {
    const url = `${this.baseUrl}/api${endpoint}`;
    
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      ...options.headers,
    };

    if (this.token) {
      headers.Authorization = `Bearer ${this.token}`;
    }

    try {
      const response = await fetch(url, {
        ...options,
        headers,
      });

      if (!response.ok) {
        throw new Error(`Strapi API error: ${response.status} ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Strapi API request failed:', error);
      throw error;
    }
  }

  // Categories
  async getCategories(): Promise<StrapiEntity<Category>[]> {
    const response = await this.request<StrapiEntity<Category>[]>(
      '/categories?populate=articles.bannerImage,articles.author,articles.category'
    );
    return response.data;
  }

  async getCategory(id: number): Promise<StrapiEntity<Category>> {
    const response = await this.request<StrapiEntity<Category>>(
      `/categories/${id}?populate=articles.bannerImage,articles.author,articles.category`
    );
    return response.data;
  }

  async getCategoryBySlug(slug: string): Promise<StrapiEntity<Category> | null> {
    const response = await this.request<StrapiEntity<Category>[]>(
      `/categories?filters[slug][$eq]=${slug}&populate=articles.bannerImage,articles.author,articles.category`
    );
    return response.data.length > 0 ? response.data[0] : null;
  }

  // Articles
  async getArticles(params?: {
    page?: number;
    pageSize?: number;
    category?: string;
    featured?: boolean;
    search?: string;
  }): Promise<{
    data: StrapiEntity<Article>[];
    meta?: {
      pagination?: {
        page: number;
        pageSize: number;
        pageCount: number;
        total: number;
      };
    };
  }> {
    let query = '/articles?populate=bannerImage,category,author.avatar,seo.metaImage';
    
    const filters: string[] = [];
    
    if (params?.category) {
      filters.push(`filters[category][slug][$eq]=${params.category}`);
    }
    
    if (params?.featured !== undefined) {
      filters.push(`filters[featured][$eq]=${params.featured}`);
    }
    
    if (params?.search) {
      filters.push(`filters[$or][0][title][$containsi]=${params.search}`);
      filters.push(`filters[$or][1][excerpt][$containsi]=${params.search}`);
    }
    
    if (params?.page) {
      filters.push(`pagination[page]=${params.page}`);
    }
    
    if (params?.pageSize) {
      filters.push(`pagination[pageSize]=${params.pageSize}`);
    }
    
    if (filters.length > 0) {
      query += '&' + filters.join('&');
    }

    const response = await this.request<StrapiEntity<Article>[]>(query);
    return response;
  }

  async getArticle(id: number): Promise<StrapiEntity<Article>> {
    const response = await this.request<StrapiEntity<Article>>(
      `/articles/${id}?populate=bannerImage,category,author.avatar,seo.metaImage`
    );
    return response.data;
  }

  async getArticleBySlug(slug: string): Promise<StrapiEntity<Article> | null> {
    const response = await this.request<StrapiEntity<Article>[]>(
      `/articles?filters[slug][$eq]=${slug}&populate=bannerImage,category,author.avatar,seo.metaImage`
    );
    return response.data.length > 0 ? response.data[0] : null;
  }

  async getFeaturedArticles(): Promise<StrapiEntity<Article>[]> {
    const response = await this.request<StrapiEntity<Article>[]>(
      '/articles?filters[featured][$eq]=true&populate=bannerImage,category,author.avatar'
    );
    return response.data;
  }

  // Related articles based on category
  async getRelatedArticles(
    articleId: number, 
    categoryId: number, 
    limit: number = 3
  ): Promise<StrapiEntity<Article>[]> {
    const response = await this.request<StrapiEntity<Article>[]>(
      `/articles?filters[category][id][$eq]=${categoryId}&filters[id][$ne]=${articleId}&pagination[pageSize]=${limit}&populate=bannerImage,category,author.avatar`
    );
    return response.data;
  }
}

// Type definitions for Strapi entities
export interface Category {
  name: string;
  slug: string;
  description?: string;
  color: string;
  icon?: string;
  articles?: {
    data: StrapiEntity<Article>[];
  };
  seo?: SEO;
}

export interface Article {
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
        alternativeText?: string;
        width?: number;
        height?: number;
      };
    };
  };
  category: {
    data: StrapiEntity<Category>;
  };
  author: Author;
  seo?: SEO;
}

export interface Author {
  name: string;
  bio?: string;
  title?: string;
  email?: string;
  linkedin?: string;
  twitter?: string;
  avatar?: {
    data: {
      attributes: {
        url: string;
        alternativeText?: string;
      };
    };
  };
}

export interface SEO {
  metaTitle?: string;
  metaDescription?: string;
  keywords?: string;
  canonicalURL?: string;
  metaImage?: {
    data: {
      attributes: {
        url: string;
        alternativeText?: string;
      };
    };
  };
  structuredData?: Record<string, unknown>;
}

// Create and export the API instance
export const strapiAPI = new StrapiAPI();

// Helper function to build full image URLs
export const getStrapiImageUrl = (url: string): string => {
  if (url.startsWith('http')) {
    return url;
  }
  return `${STRAPI_API_URL}${url}`;
};

// Helper function to format Strapi date
export const formatStrapiDate = (dateString: string): string => {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
};

export default strapiAPI;
