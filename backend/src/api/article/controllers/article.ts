import { factories } from "@strapi/strapi";

export default factories.createCoreController(
  "api::article.article",
  ({ strapi }) => ({
    async find(ctx) {
      const { query } = ctx;
      const articles = await strapi.entityService.findMany(
        "api::article.article",
        {
          filters: query.filters,
          sort: query.sort || { createdAt: "desc" },
          pagination: query.pagination || { limit: 10, offset: 0 },
          populate: query.populate || { author: true },
          publicationState: "live",
        }
      );

      return articles;
    },
  })
);
