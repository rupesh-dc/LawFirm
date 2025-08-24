/**
 * article controller
 */

import { factories } from '@strapi/strapi'

export default factories.createCoreController('api::article.article', ({ strapi }) => ({
  async find(ctx) {
    const { query } = ctx;
    
    const entity = await strapi.entityService.findMany('api::article.article', {
      ...query,
      populate: {
        bannerImage: true,
        category: true,
        author: {
          populate: {
            avatar: true
          }
        },
        seo: {
          populate: {
            metaImage: true
          }
        }
      }
    });

    const sanitizedEntity = await this.sanitizeOutput(entity, ctx);
    return this.transformResponse(sanitizedEntity);
  },

  async findOne(ctx) {
    const { id } = ctx.params;
    const { query } = ctx;

    const entity = await strapi.entityService.findOne('api::article.article', id, {
      ...query,
      populate: {
        bannerImage: true,
        category: true,
        author: {
          populate: {
            avatar: true
          }
        },
        seo: {
          populate: {
            metaImage: true
          }
        }
      }
    });

    const sanitizedEntity = await this.sanitizeOutput(entity, ctx);
    return this.transformResponse(sanitizedEntity);
  },

  async findBySlug(ctx) {
    const { slug } = ctx.params;
    
    const entities = await strapi.entityService.findMany('api::article.article', {
      filters: { slug },
      populate: {
        bannerImage: true,
        category: true,
        author: {
          populate: {
            avatar: true
          }
        },
        seo: {
          populate: {
            metaImage: true
          }
        }
      }
    });

    if (!entities || entities.length === 0) {
      return ctx.notFound('Article not found');
    }

    const sanitizedEntity = await this.sanitizeOutput(entities[0], ctx);
    return this.transformResponse(sanitizedEntity);
  },

  async findFeatured(ctx) {
    const { query } = ctx;
    
    const entity = await strapi.entityService.findMany('api::article.article', {
      ...query,
      filters: { featured: true },
      populate: {
        bannerImage: true,
        category: true,
        author: {
          populate: {
            avatar: true
          }
        }
      }
    });

    const sanitizedEntity = await this.sanitizeOutput(entity, ctx);
    return this.transformResponse(sanitizedEntity);
  }
}));
