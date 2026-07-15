import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { inscriptionSchema } from "@/lib/schemas/inscription.schema";
import { getCampagneActive } from "@/lib/campagne-active";
import { genererNumeroMdp } from "@/lib/numero-mdp";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // 1. Validation des données côté serveur (jamais confiance au client seul)
    const parsed = inscriptionSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          message: "Données invalides",
          errors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const data = parsed.data;

    // 2. Récupérer la campagne active
    const campagne = await getCampagneActive();

    // 3. Vérifier qu'il n'y a pas déjà une inscription avec ce matricule pour cette campagne
    const inscriptionExistante = await prisma.eleve.findUnique({
      where: {
        matricule_campagneId: {
          matricule: data.matricule,
          campagneId: campagne.id,
        },
      },
    });

    if (inscriptionExistante) {
      return NextResponse.json(
        {
          message: `Ce matricule est déjà inscrit (numéro MDP: ${inscriptionExistante.numeroMdp}). Consultez votre suivi d'inscription.`,
        },
        { status: 409 }
      );
    }

    // 4. Générer le numéro MDP de façon atomique
    const numeroMdp = await genererNumeroMdp(campagne.id, campagne.anneeScolaire);

    // 5. Créer l'élève en base
    const eleve = await prisma.eleve.create({
      data: {
        numeroMdp,
        matricule: data.matricule,
        nom: data.nom,
        prenoms: data.prenoms,
        dateNaissance: new Date(data.dateNaissance),
        sexe: data.sexe,
        etablissement: data.etablissement,
        ville: data.ville,
        serie: data.serie,
        pays: data.pays,
        telephone: data.telephone,
        email: data.email || null,
        tuteurNom: data.tuteurNom,
        tuteurTelephone: data.tuteurTelephone,
        statut: "EN_ATTENTE_PAIEMENT",
        campagneId: campagne.id,
      },
    });

    // 6. Journaliser l'action
    await prisma.journalAudit.create({
      data: {
        action: "CREATION_INSCRIPTION",
        details: `Inscription créée pour ${eleve.nom} ${eleve.prenoms} (${eleve.numeroMdp})`,
        eleveId: eleve.id,
      },
    });

    return NextResponse.json(
      {
        numeroMdp: eleve.numeroMdp,
        message: "Inscription créée avec succès",
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Erreur création inscription:", error);

    const message =
      error instanceof Error ? error.message : "Erreur interne du serveur";

    return NextResponse.json({ message }, { status: 500 });
  }
}