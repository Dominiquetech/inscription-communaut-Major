import Link from "next/link";
import { notFound } from "next/navigation";
import { PrintButton } from "@/components/admin/PrintButton";
import {
  ArrowLeft,
  User,
  Calendar,
  Venus,
  Mars,
  School,
  MapPin,
  BookOpen,
  Flag,
  Phone,
  Mail,
  UserRound,
  Wallet,
  FileImage,
  Clock,
  ShieldCheck,
} from "lucide-react";
import { prisma } from "@/lib/prisma";
import { InfoField } from "@/components/admin/InfoField";

export const dynamic = "force-dynamic";

const STATUT_STYLES: Record<string, string> = {
  BROUILLON: "bg-gray-100 text-gray-700 ring-gray-200",
  EN_ATTENTE_PAIEMENT: "bg-yellow-50 text-yellow-700 ring-yellow-200",
  EN_ATTENTE_VALIDATION: "bg-orange-50 text-orange-700 ring-orange-200",
  VALIDE: "bg-green-50 text-green-700 ring-green-200",
  REFUSE: "bg-red-50 text-red-700 ring-red-200",
  ANNULE: "bg-gray-100 text-gray-500 ring-gray-200",
};

const STATUT_LABELS: Record<string, string> = {
  BROUILLON: "Brouillon",
  EN_ATTENTE_PAIEMENT: "En attente de paiement",
  EN_ATTENTE_VALIDATION: "En attente de validation",
  VALIDE: "Inscription validée",
  REFUSE: "Inscription refusée",
  ANNULE: "Annulée",
};

const PAIEMENT_STATUT_STYLES: Record<string, string> = {
  DECLARE: "bg-orange-50 text-orange-700 ring-orange-200",
  EN_ATTENTE_VALIDATION: "bg-orange-50 text-orange-700 ring-orange-200",
  VALIDE: "bg-green-50 text-green-700 ring-green-200",
  REFUSE: "bg-red-50 text-red-700 ring-red-200",
};

const PAIEMENT_STATUT_LABELS: Record<string, string> = {
  DECLARE: "Déclaré",
  EN_ATTENTE_VALIDATION: "En attente",
  VALIDE: "Validé",
  REFUSE: "Refusé",
};

function getInitiales(nom: string, prenoms: string): string {
  const iniNom = nom?.trim().charAt(0) ?? "";
  const iniPrenom = prenoms?.trim().charAt(0) ?? "";
  return iniNom || iniPrenom ? (iniNom + iniPrenom).toUpperCase() : "??";
}

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function EleveDetailPage({ params }: PageProps) {
  // Extraction asynchrone des paramètres conforme à Next.js 15
  const { id } = await params;

  const eleve = await prisma.eleve.findUnique({
    where: { id },
    include: {
      campagne: true,
      paiements: { orderBy: { createdAt: "desc" } },
      audits: { orderBy: { createdAt: "desc" }, take: 20 },
    },
  });

  if (!eleve) {
    notFound();
  }

  const statutClasse =
    STATUT_STYLES[eleve.statut] ?? "bg-gray-100 text-gray-700 ring-gray-200";
  const statutLabel = STATUT_LABELS[eleve.statut] ?? eleve.statut;

  return (
    <div className="space-y-6 pb-12">
      <Link
        href="/admin/eleves"
        className="print:hidden inline-flex items-center gap-1.5 text-sm text-gray-500 transition hover:text-blue-600"
      >
        <ArrowLeft className="h-4 w-4" />
        Retour à la liste
      </Link>

      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
        <div className="h-2 bg-gradient-to-r from-blue-600 to-blue-400" />
        <div className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-full bg-blue-600 text-xl font-bold text-white">
              {getInitiales(eleve.nom, eleve.prenoms)}
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">
                {eleve.nom} {eleve.prenoms}
              </h1>
              <p className="mt-0.5 font-mono text-sm text-gray-500">
                {eleve.numeroMdp}
              </p>
              <p className="text-xs text-gray-400">
                Matricule scolaire : {eleve.matricule}
              </p>
            </div>
          </div>

          <span
            className={
              "inline-flex w-fit items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-semibold ring-1 ring-inset " +
              statutClasse
            }
          >
            <ShieldCheck className="h-3.5 w-3.5" />
            {statutLabel}
          </span>
        </div>
      </div>
      
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {/* Identité */}
        <section className="rounded-xl border border-gray-200 bg-white p-5">
          <h2 className="mb-4 flex items-center gap-2 text-sm font-semibold text-gray-900">
            <User className="h-4 w-4 text-blue-600" />
            Identité
          </h2>
          <div className="space-y-4">
            <InfoField
              icon={Calendar}
              label="Date de naissance"
              value={new Date(eleve.dateNaissance).toLocaleDateString("fr-FR", {
                day: "2-digit",
                month: "long",
                year: "numeric",
              })}
            />
            <InfoField
              icon={eleve.sexe === "M" ? Mars : Venus}
              label="Sexe"
              value={eleve.sexe === "M" ? "Masculin" : "Féminin"}
            />
          </div>
        </section>

        {/* Scolarité */}
        <section className="rounded-xl border border-gray-200 bg-white p-5">
          <h2 className="mb-4 flex items-center gap-2 text-sm font-semibold text-gray-990">
            <School className="h-4 w-4 text-blue-600" />
            Scolarité
          </h2>
          <div className="space-y-4">
            <InfoField icon={School} label="Établissement" value={eleve.etablissement} />
            <InfoField icon={BookOpen} label="Série" value={eleve.serie} />
            <InfoField icon={MapPin} label="Ville / Commune" value={eleve.ville} />
            <InfoField
              icon={Flag}
              label="Campagne"
              value={`${eleve.campagne.nom} (${eleve.campagne.anneeScolaire})`}
            />
          </div>
        </section>

        {/* Contact */}
        <section className="rounded-xl border border-gray-200 bg-white p-5">
          <h2 className="mb-4 flex items-center gap-2 text-sm font-semibold text-gray-900">
            <Phone className="h-4 w-4 text-blue-600" />
            Contact
          </h2>
          <div className="space-y-4">
            <InfoField icon={Flag} label="Pays" value={eleve.pays} />
            <InfoField icon={Phone} label="Téléphone" value={eleve.telephone} />
            <InfoField icon={Mail} label="Email" value={eleve.email ?? "—"} />
          </div>
        </section>

        {/* Tuteur */}
        <section className="rounded-xl border border-gray-200 bg-white p-5">
          <h2 className="mb-4 flex items-center gap-2 text-sm font-semibold text-gray-900">
            <UserRound className="h-4 w-4 text-blue-600" />
            Tuteur / Parent
          </h2>
          <div className="space-y-4">
            <InfoField icon={UserRound} label="Nom complet" value={eleve.tuteurNom} />
            <InfoField icon={Phone} label="Téléphone" value={eleve.tuteurTelephone} />
          </div>
        </section>
      </div>

      {/* Historique des paiements */}
      <section className="rounded-xl border border-gray-200 bg-white p-5">
        <h2 className="mb-4 flex items-center gap-2 text-sm font-semibold text-gray-900">
          <Wallet className="h-4 w-4 text-blue-600" />
          Historique des paiements
          <span className="ml-1 rounded-full bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-500">
            {eleve.paiements.length}
          </span>
        </h2>

        {eleve.paiements.length === 0 ? (
          <p className="rounded-lg bg-gray-50 p-4 text-center text-sm text-gray-500">
            Aucun paiement déclaré pour le moment.
          </p>
        ) : (
          <div className="space-y-3">
            {eleve.paiements.map((paiement) => {
              const paiementClasse =
                PAIEMENT_STATUT_STYLES[paiement.statut] ??
                "bg-gray-100 text-gray-700 ring-gray-200";
              const paiementLabel =
                PAIEMENT_STATUT_LABELS[paiement.statut] ?? paiement.statut;
              return (
                <div
                  key={paiement.id}
                  className="rounded-lg border border-gray-100 bg-gray-50/50 p-4"
                >
                  <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                    <div className="grid grid-cols-1 gap-x-6 gap-y-1.5 text-sm sm:grid-cols-2">
                      <p className="text-gray-500">
                        Opérateur{" "}
                        <span className="font-medium text-gray-900">
                          {paiement.operateur}
                        </span>
                      </p>
                      <p className="text-gray-500">
                        Montant{" "}
                        <span className="font-medium text-gray-900">
                          {Number(paiement.montant).toLocaleString("fr-FR")} FCFA
                        </span>
                      </p>
                      <p className="text-gray-500">
                        Référence{" "}
                        <span className="font-medium text-gray-900">
                          {paiement.referenceDeclaree}
                        </span>
                      </p>
                      <p className="text-gray-500">
                        Numéro envoyeur{" "}
                        <span className="font-medium text-gray-900">
                          {paiement.numeroEnvoyeur}
                        </span>
                      </p>
                      <p className="text-gray-500">
                        Date{" "}
                        <span className="font-medium text-gray-900">
                          {new Date(paiement.createdAt).toLocaleString("fr-FR")}
                        </span>
                      </p>
                      {paiement.commentaire && (
                        <p className="text-gray-500">
                          Commentaire{" "}
                          <span className="font-medium text-gray-900">
                            {paiement.commentaire}
                          </span>
                        </p>
                      )}
                    </div>

                    <span
                      className={
                        "inline-flex w-fit items-center rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset " +
                        paiementClasse
                      }
                    >
                      {paiementLabel}
                    </span>
                  </div>

                  {paiement.preuveUrl && (
                    <a
                      href={paiement.preuveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-blue-600 hover:underline"
                    >
                      <FileImage className="h-4 w-4" />
                      Voir la capture d&apos;écran
                    </a>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Historique des actions */}
      <section className="rounded-xl border border-gray-200 bg-white p-5">
        <h2 className="mb-4 flex items-center gap-2 text-sm font-semibold text-gray-900">
          <Clock className="h-4 w-4 text-blue-600" />
          Historique des actions
        </h2>

        {eleve.audits.length === 0 ? (
          <p className="rounded-lg bg-gray-50 p-4 text-center text-sm text-gray-500">
            Aucune action enregistrée.
          </p>
        ) : (
          <ol className="relative ml-2 space-y-5 border-l-2 border-gray-100 pl-5">
            {eleve.audits.map((audit) => (
              <li key={audit.id} className="relative">
                <span className="absolute -left-[26px] top-1 h-2.5 w-2.5 rounded-full border-2 border-white bg-blue-500 ring-2 ring-blue-100" />
                <p className="text-sm text-gray-900">{audit.details}</p>
                <p className="mt-0.5 text-xs text-gray-400">
                  {new Date(audit.createdAt).toLocaleString("fr-FR", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </p>
              </li>
            ))}
          </ol>
        )}
    </section>

      <PrintButton />
    </div>
  );
}