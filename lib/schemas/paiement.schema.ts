import { z } from "zod";

export const paiementSchema = z.object({
  operateur: z.enum(["ORANGE_MONEY", "MTN_MONEY", "MOOV_MONEY", "WAVE"], {
    required_error: "Veuillez sélectionner l'opérateur utilisé",
  }),
  referenceDeclaree: z
    .string()
    .min(3, "La référence de transaction est obligatoire")
    .max(50, "Référence trop longue"),
  numeroEnvoyeur: z
    .string()
    .regex(/^\+?\d{8,14}$/, "Numéro d'envoi invalide"),
});

export type PaiementFormValues = z.infer<typeof paiementSchema>;