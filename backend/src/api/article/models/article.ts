export default {
  kind: "collectionType",
  collectionName: "articles",
  info: {
    singularName: "article",
    pluralName: "articles",
    displayName: "Article",
  },
  options: {
    increments: true,
    timestamps: ["createdAt", "updatedAt"],
    draftAndPublish: true,
  },
  pluginOptions: {},
  attributes: {
    title: {
      type: "string",
      required: true,
      minLength: 3,
    },
    description: {
      type: "text",
    },
    content: {
      type: "richtext",
      required: true,
    },
    slug: {
      type: "uid",
      targetField: "title",
      required: true,
    },
    author: {
      type: "relation",
      relation: "manyToOne",
      target: "plugin::users-permissions.user",
      inversedBy: "articles",
    },
    category: {
      type: "enumeration",
      enum: ["Technology", "Business", "Lifestyle", "Other"],
      default: "Other",
    },
    publishedAt: {
      type: "datetime",
    },
  },
};
