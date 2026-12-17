import { z } from "zod"
import { defaultSchema, defineCollection, defineConfig } from "v0-cms/config"

export const portfolioSchema = defaultSchema.extend({
  profile: z.object({
    name: z.string(),
    title: z.string(),
    bio: z.string(),
    email: z.email(),
    phone: z.string(),
    location: z.string(),
    photo: z.string(),
    github: z.url(),
    linkedin: z.url(),
    resume: z.string(),
    education: z.string(),
    militaryStatus: z.string(),
    status: z.string(),
    languages: z.array(z.string()),
    focus: z.array(z.string()),
  }),
  experience: z.array(z.object({
    title: z.string(),
    company: z.string(),
    period: z.string(),
    description: z.string(),
  })),
  projects: z.array(z.object({
    id: z.number(),
    title: z.string(),
    period: z.string(),
    tech: z.array(z.string()),
    description: z.string(),
    highlights: z.array(z.string()),
    repoUrl: z.string(),
    demoUrl: z.string(),
  })),
  skills: z.array(z.object({
    category: z.string(),
    items: z.array(z.string()),
  })),
  certificates: z.array(z.string()),
  leadership: z.array(z.object({
    role: z.string(),
    org: z.string(),
    period: z.string(),
  })),
})

export type PortfolioContent = z.infer<typeof portfolioSchema>

export default defineConfig({
  collections: {
    portfolio: defineCollection({
      label: "Portfolio",
      body: false,
      titleField: "title",
      schema: portfolioSchema,
    }),
  },
})
