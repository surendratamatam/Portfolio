import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Enter your name (at least 2 characters).").max(80, "Name is too long."),
  email: z.string().trim().email("Enter a valid email address.").max(120),
  subject: z.string().trim().min(3, "Enter a subject (at least 3 characters).").max(120, "Subject is too long."),
  message: z.string().trim().min(10, "Write a message of at least 10 characters.").max(4000, "Message is too long (max 4000 characters)."),
  website: z.string().max(0).optional(), // honeypot
});
export type ContactInput = z.infer<typeof contactSchema>;
