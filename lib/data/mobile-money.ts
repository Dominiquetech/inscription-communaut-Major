export interface OperateurInfo {
  code: "ORANGE_MONEY" | "MTN_MONEY" | "MOOV_MONEY" | "WAVE";
  nom: string;
  numero: string;
  couleur: string;
  instructions: string;
  logo: string;
}

export const OPERATEURS_MOBILE_MONEY: OperateurInfo[] = [
  {
    code: "ORANGE_MONEY",
    nom: "Orange Money",
    numero: "07 98 37 77 85",
    couleur: "#FF6600",
    instructions: "Composez #144# puis suivez les instructions pour envoyer de l'argent.",
    logo: "/logos/logo orange.png",
  },
  {
    code: "MTN_MONEY",
    nom: "MTN Mobile Money",
    numero: "05 85 32 30 89",
    couleur: "#FFCC00",
    instructions: "Composez *133# puis suivez les instructions pour envoyer de l'argent.",
    logo: "/logos/logo mtn money.png",
  },
  {
    code: "MOOV_MONEY",
    nom: "Moov Money",
    numero: "01 02 39 48 23",
    couleur: "#0066CC",
    instructions: "Composez *555# puis suivez les instructions pour envoyer de l'argent.",
    logo: "/logos/logo moov.png",
  },
  {
    code: "WAVE",
    nom: "Wave",
    numero: "01 02 39 48 23",
    couleur: "#1DC8CD",
    instructions: "Ouvrez l'application Wave et envoyez directement au numéro indiqué.",
    logo: "/logos/logo wave.png",
  },
];

// ⚠️ Montant fixe des frais d'inscription — à ajuster selon votre tarif réel
export const MONTANT_INSCRIPTION = 5000; // en FCFA