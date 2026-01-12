import { z } from "zod"

export const testSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  fee: z.number().min(0, "Fee must be a positive number"),
  startDate: z.string(),
  isActive: z.boolean().default(true),
  link: z.string().url().optional().or(z.literal("")),
})

export type TestInput = z.infer<typeof testSchema>
