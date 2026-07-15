import { NextRequest, NextResponse } from "next/server";
import { renderToBuffer } from "@react-pdf/renderer";
import { prisma } from "@/lib/prisma";
import { ConfirmationInscription } from "@/lib/pdf/ConfirmationInscription";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ numeroMdp: string }> }
) {
  const { numeroMdp } = await params;

  const eleve = await prisma.eleve.findUnique({
    where: { numeroMdp },
    include: {
      campagne: true,
      paiements: {
        where: { statut: "VALIDE" },
        orderBy: { dateValidation: "desc" },
        take: 1,
      },
    },
  });

  if (!eleve) {
    return NextResponse.json(
      { message: "Inscription introuvable" },
      { status: 404 }
    );
  }

  if (eleve.statut !== "VALIDE") {
    return NextResponse.json(
      {
        message:
          "Le PDF de confirmation n'est disponible que pour les inscriptions validées",
      },
      { status: 403 }
    );
  }

  const paiementValide = eleve.paiements[0] ?? null;

  const buffer = await renderToBuffer(
    <ConfirmationInscription
      eleve={eleve}
      campagne={eleve.campagne}
      paiement={paiementValide}
      dateGeneration={new Date()}
    />
  );

  return new NextResponse(buffer, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `inline; filename="confirmation-${eleve.numeroMdp}.pdf"`,
    },
  });
}