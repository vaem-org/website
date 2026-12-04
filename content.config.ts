import { defineCollection, defineContentConfig, z } from '@nuxt/content'

export default defineContentConfig({
  collections: {
    docs: defineCollection({
      source: '*.md',
      type: 'page',
      schema: z.object({
        title: z.string().nonempty(),
        description: z.string().optional(),
        hero: z.object({
          src: z.string().nonempty(),
          text: z.string().nonempty(),
          subtitle: z.string().optional(),
          badge: z.string().optional(),
        }).optional(),
      }),
    }),
  },
})
