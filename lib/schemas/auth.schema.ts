import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email("Email invalide"),
  motDePasse: z.string().min(1, "Le mot de passe est obligatoire"),
});

export type LoginFormValues = z.infer<typeof loginSchema>;