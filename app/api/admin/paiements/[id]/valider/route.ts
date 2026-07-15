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
        statut: "VALIDE",
        validePar: session.adminId,
        dateValidation: new Date(),
      },
    });

    await prisma.eleve.update({
      where: { id: paiement.eleveId },
      data: { statut: "VALIDE" },
    });

    await prisma.journalAudit.create({
      data: {
        action: "VALIDATION_PAIEMENT",
        details: `Paiement validé pour ${paiement.eleve.numeroMdp} par ${session.email}`,
        adminId: session.adminId,
        eleveId: paiement.eleveId,
      },
    });

    return NextResponse.json({ message: "Paiement validé" });
  } catch (error) {
    console.error("Erreur validation paiement:", error);
    return NextResponse.json(
      { message: "Erreur interne du serveur" },
      { status: 500 }
    );
  }
}