import { z } from "zod";

export const ContactSchema = z.object({
  email: z.string().email("Adresse email invalide"),
  message: z.string().trim().min(10, "Au moins 10 caractères"),
  newsletter: z.boolean().optional().default(false),
});

export type ContactFormData = z.infer<typeof ContactSchema>;