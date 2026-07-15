import { NextRequest, NextResponse } from "next/server";
import { writeFile, mkdir } from "fs/promises";
import path from "path";
import { v4 as uuidv4 } from "uuid";
import { prisma } from "@/lib/prisma";
import { paiementSchema } from "@/lib/schemas/paiement.schema";
import { MONTANT_INSCRIPTION } from "@/lib/data/mobile-money";

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();

    const numeroMdp = formData.get("numeroMdp");
    const operateur = formData.get("operateur");
    const referenceDeclaree = formData.get("referenceDeclaree");
    const numeroEnvoyeur = formData.get("numeroEnvoyeur");
    const preuve = formData.get("preuve");

    if (typeof numeroMdp !== "string") {
      return NextResponse.json(
        { message: "Numéro MDP manquant" },
        { status: 400 }
      );
    }

    // 1. Validation des champs texte avec Zod
    const parsed = paiementSchema.safeParse({
      operateur,
      referenceDeclaree,
      numeroEnvoyeur,
    });

    if (!parsed.success) {
      return NextResponse.json(
        {
          message: "Données invalides",
          errors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    // 2. Vérifier la présence du fichier
    if (!(preuve instanceof File)) {
      return NextResponse.json(
        { message: "La capture d'écran est obligatoire" },
        { status: 400 }
      );
    }

    // 3. Retrouver l'élève concerné
    const eleve = await prisma.eleve.findUnique({
      where: { numeroMdp },
    });

    if (!eleve) {
      return NextResponse.json(
        { message: "Aucune inscription trouvée pour ce numéro MDP" },
        { status: 404 }
      );
    }

    // 4. Sauvegarder le fichier sur le disque local
    const dossierUploads = path.join(
      process.cwd(),
      "public",
      "uploads",
      "preuves"
    );
    await mkdir(dossierUploads, { recursive: true });

    const extension = preuve.name.split(".").pop() ?? "jpg";
    const nomFichier = `${uuidv4()}.${extension}`;
    const cheminComplet = path.join(dossierUploads, nomFichier);

    const bytes = await preuve.arrayBuffer();
    await writeFile(cheminComplet, Buffer.from(bytes));

    const preuveUrl = `/uploads/preuves/${nomFichier}`;

    // 5. Créer le paiement en base
    const paiement = await prisma.paiement.create({
      data: {
        eleveId: eleve.id,
        operateur: parsed.data.operateur,
        montant: MONTANT_INSCRIPTION,
        referenceDeclaree: parsed.data.referenceDeclaree,
        numeroEnvoyeur: parsed.data.numeroEnvoyeur,
        preuveUrl,
        statut: "DECLARE",
      },
    });

    // 6. Mettre à jour le statut de l'élève
    await prisma.eleve.update({
      where: { id: eleve.id },
      data: { statut: "EN_ATTENTE_VALIDATION" },
    });

    // 7. Journaliser
    await prisma.journalAudit.create({
      data: {
        action: "DECLARATION_PAIEMENT",
        details: `Paiement déclaré (${parsed.data.operateur}) pour ${eleve.numeroMdp}`,
        eleveId: eleve.id,
      },
    });

    return NextResponse.json(
      { message: "Paiement déclaré avec succès", paiementId: paiement.id },
      { status: 201 }
    );
  } catch (error) {
    console.error("Erreur déclaration paiement:", error);
    const message =
      error instanceof Error ? error.message : "Erreur interne du serveur";
    return NextResponse.json({ message }, { status: 500 });
  }
}