import { z } from "zod";

export const suiviSchema = z.object({
  numeroMdp: z
    .string()
    .trim()
    .toUpperCase()
    .min(5, "Veuillez saisir votre numéro MDP"),
});

export type SuiviFormValues = z.infer<typeof suiviSchema>;