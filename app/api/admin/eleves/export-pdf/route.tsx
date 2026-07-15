import { NextRequest, NextResponse } from "next/server";
import { renderToBuffer } from "@react-pdf/renderer";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth/session";
import { ListeEleves } from "@/lib/pdf/ListeEleves";
import type { Prisma, StatutInscription } from "@prisma/client";

const STATUTS_VALIDES: StatutInscription[] = [
  "BROUILLON",
  "EN_ATTENTE_PAIEMENT",
  "EN_ATTENTE_VALIDATION",
  "VALIDE",
  "REFUSE",
  "ANNULE",
];

const STATUT_LABELS: Record<string, string> = {
  BROUILLON: "Brouillon",
  EN_ATTENTE_PAIEMENT: "En attente de paiement",
  EN_ATTENTE_VALIDATION: "En attente de validation",
  VALIDE: "Validé",
  REFUSE: "Refusé",
  ANNULE: "Annulé",
};

export async function GET(request: NextRequest) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ message: "Non autorisé" }, { status: 401 });
  }

  const searchParams = request.nextUrl.searchParams;
  const q = searchParams.get("q")?.trim() ?? "";
  const statut = searchParams.get("statut") ?? "";
  const campagneId = searchParams.get("campagneId") ?? "";

  const where: Prisma.EleveWhereInput = {};

  if (q) {
    where.OR = [
      { nom: { contains: q } },
      { prenoms: { contains: q } },
      { matricule: { contains: q } },
      { numeroMdp: { contains: q } },
    ];
  }

  if (statut && STATUTS_VALIDES.includes(statut as StatutInscription)) {
    where.statut = statut as StatutInscription;
  }

  if (campagneId) {
    where.campagneId = campagneId;
  }

  const eleves = await prisma.eleve.findMany({
    where,
    orderBy: { createdAt: "desc" },
    include: { campagne: true },
  });

  const campagne = campagneId
    ? await prisma.campagne.findUnique({ where: { id: campagneId } })
    : null;

  const filtresLabels: string[] = [];
  if (q) filtresLabels.push(`Recherche : "${q}"`);
  if (statut) filtresLabels.push(`Statut : ${STATUT_LABELS[statut] ?? statut}`);
  if (campagne) filtresLabels.push(`Campagne : ${campagne.nom}`);

  const buffer = await renderToBuffer(
    <ListeEleves
      eleves={eleves}
      filtresActifs={filtresLabels.join(" — ")}
      dateGeneration={new Date()}
    />
  );

  return new NextResponse(buffer, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `inline; filename="liste-eleves-${new Date().toISOString().slice(0, 10)}.pdf"`,
    },
  });
}