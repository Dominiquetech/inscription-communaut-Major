import { prisma } from "@/lib/prisma";

/**
 * Récupère la campagne active. Si aucune campagne active n'existe,
 * lève une erreur claire plutôt que de planter silencieusement.
 */
export async function getCampagneActive() {
  const campagne = await prisma.campagne.findFirst({
    where: { active: true },
    orderBy: { createdAt: "desc" },
  });

  if (!campagne) {
    throw new Error(
      "Aucune campagne d'inscription active. Contactez l'administration."
    );
  }

  return campagne;
}