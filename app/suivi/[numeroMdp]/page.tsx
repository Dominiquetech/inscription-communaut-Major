import Link from "next/link";
import { notFound } from "next/navigation";
import {
  CheckCircle2,
  Clock,
  XCircle,
  CircleDashed,
  FileDown,
  ArrowLeft,
} from "lucide-react";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

const ETAPES = [
  { cle: "EN_ATTENTE_PAIEMENT", label: "Inscription enregistrée" },
  { cle: "EN_ATTENTE_VALIDATION", label: "Paiement déclaré" },
  { cle: "VALIDE", label: "Inscription validée" },
] as const;

// Correction de la syntaxe du Record TypeScript ici
const STATUT_INFOS: Record<
  string,
  { titre: string; description: string; couleur: string }
> = {
  BROUILLON: {
    titre: "Inscription non finalisée",
    description: "Votre inscription n'a pas encore été complétée.",
    couleur: "text-gray-500",
  },
  EN_ATTENTE_PAIEMENT: {
    titre: "En attente de paiement",
    description:
      "Votre inscription est enregistrée. Merci d'effectuer le paiement des frais et de le déclarer sur la page de paiement.",
    couleur: "text-yellow-600",
  },
  EN_ATTENTE_VALIDATION: {
    titre: "Paiement en cours de vérification",
    description:
      "Votre paiement a bien été déclaré et est en cours de vérification par notre équipe. Cela peut prendre quelques heures.",
    couleur: "text-orange-600",
  },
  VALIDE: {
    titre: "Inscription validée",
    description:
      "Félicitations, votre inscription a été validée. Vous pouvez télécharger votre confirmation ci-dessous.",
    couleur: "text-green-600",
  },
  REFUSE: {
    titre: "Inscription refusée",
    description:
      "Votre paiement n'a pas pu être validé. Consultez le motif ci-dessous ou contactez l'administration.",
    couleur: "text-red-600",
  },
  ANNULE: {
    titre: "Inscription annulée",
    description: "Cette inscription a été annulée.",
    couleur: "text-gray-500",
  },
};

export default async function SuiviDetailPage({
  params,
}: {
  params: Promise<{ numeroMdp: string }>;
}) {
  const { numeroMdp } = await params;

  const eleve = await prisma.eleve.findUnique({
    where: { numeroMdp: numeroMdp.toUpperCase() },
    include: {
      paiements: { orderBy: { createdAt: "desc" }, take: 1 },
    },
  });

  if (!eleve) {
    notFound();
  }

  const infos = STATUT_INFOS[eleve.statut] ?? STATUT_INFOS.BROUILLON;
  const dernierPaiement = eleve.paiements[0] ?? null;

  const indexEtapeActuelle = ETAPES.findIndex((e) => e.cle === eleve.statut);
  const estRefuseOuAnnule = eleve.statut === "REFUSE" || eleve.statut === "ANNULE";

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-10">
      <div className="mx-auto max-w-xl">
        <Link
          href="/suivi"
          className="mb-4 inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-blue-600"
        >
          <ArrowLeft className="h-4 w-4" />
          Nouvelle recherche
        </Link>

        {/* Carte principale */}
        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
          <div className="p-6">
            <p className="font-mono text-sm text-gray-400">{eleve.numeroMdp}</p>
            <h1 className="mt-1 text-xl font-bold text-gray-900">
              {eleve.nom} {eleve.prenoms}
            </h1>
            <p className="text-sm text-gray-500">{eleve.etablissement}</p>

            <div className="mt-4 rounded-lg bg-gray-50 p-4">
              <p className={`text-base font-semibold ${infos.couleur}`}>
                {infos.titre}
              </p>
              <p className="mt-1 text-sm text-gray-600">{infos.description}</p>
            </div>

            {/* Timeline des étapes */}
            {!estRefuseOuAnnule && (
              <div className="mt-6 space-y-1">
                {ETAPES.map((etape, i) => {
                  const estPassee = i < indexEtapeActuelle;
                  const estActuelle = i === indexEtapeActuelle;
                  const estAVenir = i > indexEtapeActuelle;

                  return (
                    <div key={etape.cle} className="flex gap-3">
                      <div className="flex flex-col items-center">
                        {estPassee || estActuelle ? (
                          <CheckCircle2
                            className={`h-6 w-6 z-10 bg-white ${
                              estActuelle && eleve.statut !== "VALIDE"
                                ? "text-orange-500"
                                : "text-green-500"
                            }`}
                          />
                        ) : (
                          <CircleDashed className="h-6 w-6 text-gray-300 z-10 bg-white" />
                        )}
                        {i < ETAPES.length - 1 && (
                          <div
                            className={`h-8 w-0.5 -mt-1 ${
                              estPassee ? "bg-green-300" : "bg-gray-200"
                            }`}
                          />
                        )}
                      </div>
                      <div className="pb-6 pt-0.5">
                        <p
                          className={`text-sm font-medium ${
                            estAVenir ? "text-gray-400" : "text-gray-900"
                          }`}
                        >
                          {etape.label}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Motif de refus si applicable */}
            {eleve.statut === "REFUSE" && dernierPaiement?.commentaire && (
              <div className="mt-4 flex items-start gap-2 rounded-lg bg-red-50 p-4">
                <XCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-red-500" />
                <div>
                  <p className="text-sm font-medium text-red-800">
                    Motif du refus
                  </p>
                  <p className="text-sm text-red-700">
                    {dernierPaiement.commentaire}
                  </p>
                </div>
              </div>
            )}

            {/* Bouton paiement si en attente */}
            {eleve.statut === "EN_ATTENTE_PAIEMENT" && (
              <Link
                href={`/paiement/${eleve.numeroMdp}`}
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-md bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                <Clock className="h-4 w-4" />
                Déclarer mon paiement
              </Link>
            )}

            {/* Bouton PDF si validé - Correction de la balise ouvrante <a> ici */}
            {eleve.statut === "VALIDE" && (
              <a
                href={`/api/pdf/${eleve.numeroMdp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-md bg-green-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-green-700"
              >
                <FileDown className="h-4 w-4" />
                Télécharger ma confirmation
              </a>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}