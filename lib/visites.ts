import { prisma } from "@/lib/prisma";

export async function incrementerEtObtenirVisites(): Promise<number> {
  const existant = await prisma.statistique.findFirst();

  if (!existant) {
    const cree = await prisma.statistique.create({
      data: { compteurVisites: 1 },
    });
    return cree.compteurVisites;
  }

  const misAJour = await prisma.statistique.update({
    where: { id: existant.id },
    data: { compteurVisites: { increment: 1 } },
  });

  return misAJour.compteurVisites;
}