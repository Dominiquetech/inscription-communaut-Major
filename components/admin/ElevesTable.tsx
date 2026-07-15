import Link from "next/link";
import { ChevronRight, Inbox } from "lucide-react";
import type { Eleve, Campagne } from "@prisma/client";

type EleveAvecCampagne = Eleve & { campagne: Campagne };

const STATUT_STYLES: Record<string, string> = {
  BROUILLON: "bg-gray-100 text-gray-600 ring-gray-200",
  EN_ATTENTE_PAIEMENT: "bg-yellow-50 text-yellow-700 ring-yellow-200",
  EN_ATTENTE_VALIDATION: "bg-orange-50 text-orange-700 ring-orange-200",
  VALIDE: "bg-green-50 text-green-700 ring-green-200",
  REFUSE: "bg-red-50 text-red-700 ring-red-200",
  ANNULE: "bg-gray-100 text-gray-500 ring-gray-200",
};

const STATUT_LABELS: Record<string, string> = {
  BROUILLON: "Brouillon",
  EN_ATTENTE_PAIEMENT: "En attente paiement",
  EN_ATTENTE_VALIDATION: "En attente validation",
  VALIDE: "Validé",
  REFUSE: "Refusé",
  ANNULE: "Annulé",
};

function getInitiales(nom: string, prenoms: string): string {
  return (nom.charAt(0) + prenoms.charAt(0)).toUpperCase();
}

export function ElevesTable({ eleves }: { eleves: EleveAvecCampagne[] }) {
  if (eleves.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-gray-200 bg-white p-12 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gray-100">
          <Inbox className="h-5 w-5 text-gray-400" />
        </div>
        <p className="mt-3 text-sm font-medium text-gray-700">
          Aucun élève ne correspond à ces critères
        </p>
        <p className="mt-1 text-xs text-gray-400">
          Essayez d&apos;ajuster vos filtres de recherche.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-100 bg-gray-50/70 text-left text-xs font-medium uppercase tracking-wide text-gray-400">
              <th className="px-5 py-3.5">Élève</th>
              <th className="px-5 py-3.5">Matricule</th>
              <th className="px-5 py-3.5">Établissement</th>
              <th className="px-5 py-3.5">Campagne</th>
              <th className="px-5 py-3.5">Statut</th>
              <th className="px-5 py-3.5"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {eleves.map((eleve) => (
              <tr
                key={eleve.id}
                className="group transition-colors hover:bg-[#E5B22A]/5"
              >
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-[#E5B22A]/15 text-xs font-bold text-[#8a6a10]">
                      {getInitiales(eleve.nom, eleve.prenoms)}
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">
                        {eleve.nom} {eleve.prenoms}
                      </p>
                      <p className="font-mono text-xs text-gray-400">
                        {eleve.numeroMdp}
                      </p>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-3.5 text-gray-600">{eleve.matricule}</td>
                <td className="px-5 py-3.5 text-gray-600">
                  {eleve.etablissement}
                </td>
                <td className="px-5 py-3.5 text-gray-600">
                  {eleve.campagne.anneeScolaire}
                </td>
                <td className="px-5 py-3.5">
                  <span
                    className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${
                      STATUT_STYLES[eleve.statut] ?? "bg-gray-100 text-gray-700 ring-gray-200"
                    }`}
                  >
                    {STATUT_LABELS[eleve.statut] ?? eleve.statut}
                  </span>
                </td>
                <td className="px-5 py-3.5 text-right">
                  <Link
                    href={`/admin/eleves/${eleve.id}`}
                    className="inline-flex items-center gap-1 text-sm font-medium text-gray-500 transition group-hover:text-[#E5B22A]"
                  >
                    Détails
                    <ChevronRight className="h-4 w-4" />
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}