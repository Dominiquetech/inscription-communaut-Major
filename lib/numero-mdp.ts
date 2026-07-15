import { prisma } from "@/lib/prisma";

/**
 * Génère le prochain numéro MDP pour une campagne donnée,
 * de façon atomique pour éviter les doublons en cas de forte affluence.
 * Format : MDP-2026-000001
 */
export async function genererNumeroMdp(campagneId: string, anneeScolaire: string): Promise<string> {
  // On utilise une transaction avec incrémentation atomique
  const campagne = await prisma.campagne.update({
    where: { id: campagneId },
    data: {
      dernierNumero: { increment: 1 },
    },
    select: { dernierNumero: true },
  });

  const numeroFormate = String(campagne.dernierNumero).padStart(6, "0");
  return `MDP-${anneeScolaire}-${numeroFormate}`;
}