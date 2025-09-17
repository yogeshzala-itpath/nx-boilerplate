// /schemaTypes/locale/localeSlug.ts
import {defineType} from "sanity"

export default defineType({
  name: "localeSlug",
  title: "Localized Slug",
  type: "object",
  fields: [
    {
      name: "en",
      title: "English",
      type: "slug",
      options: {
        source: (doc: any) => doc.title?.en,
        maxLength: 96,
        slugify: (input: string) =>
          input
            .toLowerCase()
            .replace(/\s+/g, "-")
            .replace(/[^a-z0-9-]/g, "")
            .slice(0, 96),
      },
    },
    {
      name: "es",
      title: "Spanish",
      type: "slug",
      options: {
        source: (doc: any) => doc.title?.es,
        maxLength: 96,
        slugify: (input: string) =>
          input
            .toLowerCase()
            .replace(/\s+/g, "-")
            .replace(/[^a-z0-9-]/g, "")
            .slice(0, 96),
      },
    },
    {
      name: "hi",
      title: "Hindi",
      type: "slug",
      options: {
        source: (doc: any) => doc.title?.hi,
        maxLength: 96,
        slugify: (input: string) =>
          input
            .toLowerCase()
            .replace(/\s+/g, "-")
            .replace(/[^a-z0-9-]/g, "")
            .slice(0, 96),
      },
    },
    {
      name: "zh",
      title: "Chinese",
      type: "slug",
      options: {
        source: (doc: any) => doc.title?.zh,
        maxLength: 96,
        slugify: (input: string) =>
          input
            .toLowerCase()
            .replace(/\s+/g, "-")
            .replace(/[^a-z0-9-]/g, "")
            .slice(0, 96),
      },
    },
    {
      name: "ru",
      title: "Russian",
      type: "slug",
      options: {
        source: (doc: any) => doc.title?.ru,
        maxLength: 96,
        slugify: (input: string) =>
          input
            .toLowerCase()
            .replace(/\s+/g, "-")
            .replace(/[^a-z0-9-]/g, "")
            .slice(0, 96),
      },
    },
  ],
})
