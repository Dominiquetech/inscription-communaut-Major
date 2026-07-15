import { z } from "zod";

export const inscriptionSchema = z.object({
  // Identité de l'élève
  matricule: z
    .string()
    .trim()
    .toUpperCase()
    .min(3, "Le matricule doit contenir au moins 3 caractères")
    .max(20, "Le matricule ne doit pas dépasser 20 caractères")
    .regex(
      /^[A-Z0-9\-\/\s]+$/,
      "Le matricule ne peut contenir que des lettres, chiffres, tirets ou barres obliques"
    ),
  nom: z.string().min(2, "Le nom est obligatoire"),
  prenoms: z.string().min(2, "Les prénoms sont obligatoires"),
  dateNaissance: z
    .string()
    .refine((val) => !isNaN(Date.parse(val)), "Date de naissance invalide"),
  sexe: z.enum(["M", "F"], { required_error: "Le sexe est obligatoire" }),

  // Scolarité
  etablissement: z.string().min(2, "L'établissement est obligatoire"),
  ville: z.string().min(1, "La ville/commune est obligatoire"),
  serie: z.enum(["Terminal A1", "Terminal A2", "Terminal C", "Terminal D"], {
    required_error: "La série est obligatoire",
  }),

  // Contact
  pays: z.string().min(1, "Le pays est obligatoire"),
  telephone: z
    .string()
    .min(1, "Le téléphone est obligatoire")
    .regex(/^\+\d{1,4}\s?\d{6,12}$/, "Numéro de téléphone invalide"),
  email: z.string().email("Email invalide").optional().or(z.literal("")),

  // Tuteur / parent
  tuteurNom: z.string().min(2, "Le nom du tuteur est obligatoire"),
  tuteurTelephone: z
    .string()
    .regex(/^(\+\d{1,4})?\s?\d{6,12}$/, "Numéro du tuteur invalide"),

  // Consentement
  accepteConditions: z.literal(true, {
    errorMap: () => ({ message: "Vous devez accepter les conditions" }),
  }),
});

export type InscriptionFormValues = z.infer<typeof inscriptionSchema>;