import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth/session";

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ message: "Non autorisé" }, { status: 401 });
  }

  const { id } = await params;
  const body = await request.json().catch(() => ({}));
  const commentaire = typeof body.commentaire === "string" ? body.commentaire : null;

  try {
    const paiement = await prisma.paiement.findUnique({
      where: { id },
      include: { eleve: true },
    });

    if (!paiement) {
      return NextResponse.json(
        { message: "Paiement introuvable" },
        { status: 404 }
      );
    }

    await prisma.paiement.update({
      where: { id },
      data: {
        statut: "REFUSE",
        validePar: session.adminId,
        dateValidation: new Date(),
        commentaire,
      },
    });

    await prisma.eleve.update({
      where: { id: paiement.eleveId },
      data: { statut: "REFUSE" },
    });

    await prisma.journalAudit.create({
      data: {
        action: "REFUS_PAIEMENT",
        details: `Paiement refusé pour ${paiement.eleve.numeroMdp} par ${session.email}${commentaire ? ` — Motif: ${commentaire}` : ""}`,
        adminId: session.adminId,
        eleveId: paiement.eleveId,
      },
    });

    return NextResponse.json({ message: "Paiement refusé" });
  } catch (error) {
    console.error("Erreur refus paiement:", error);
    return NextResponse.json(
      { message: "Erreur interne du serveur" },
      { status: 500 }
    );
  }
}