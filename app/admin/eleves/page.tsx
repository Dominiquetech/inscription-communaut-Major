import { Users } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { ElevesFilters } from "@/components/admin/ElevesFilters";
import { ElevesTable } from "@/components/admin/ElevesTable";
import type { Prisma, StatutInscription } from "@prisma/client";
import { ExportPdfButton } from "@/components/admin/ExportPdfButton";
import Link from "next/link"; 

export const dynamic = "force-dynamic";

const TAILLE_PAGE = 20;

const STATUTS_VALIDES: StatutInscription[] = [
  "BROUILLON",
  "EN_ATTENTE_PAIEMENT",
  "EN_ATTENTE_VALIDATION",
  "VALIDE",
  "REFUSE",
  "ANNULE",
];

export default async function ElevesPage({
  searchParams,
}: {
  searchParams: Promise<{
    q?: string;
    statut?: string;
    campagneId?: string;
    page?: string;
  }>;
}) {
  const params = await searchParams;

  const q = params.q?.trim() ?? "";
  const statut = params.statut ?? "";
  const campagneId = params.campagneId ?? "";
  const page = Math.max(1, parseInt(params.page ?? "1", 10) || 1);

  const where: Prisma.EleveWhereInput = {};

  if (q) {
    where.OR = [
      { nom: { contains: q, mode: "insensitive" } },
      { prenoms: { contains: q, mode: "insensitive" } },
      { matricule: { contains: q, mode: "insensitive" } },
      { numeroMdp: { contains: q, mode: "insensitive" } },
    ];
  }

  if (statut && STATUTS_VALIDES.includes(statut as StatutInscription)) {
    where.statut = statut as StatutInscription;
  }

  if (campagneId) {
    where.campagneId = campagneId;
  }

  const [eleves, total, campagnes] = await Promise.all([
    prisma.eleve.findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * TAILLE_PAGE,
      take: TAILLE_PAGE,
      include: { campagne: true },
    }),
    prisma.eleve.count({ where }),
    prisma.campagne.findMany({ orderBy: { anneeScolaire: "desc" } }),
  ]);

  const totalPages = Math.max(1, Math.ceil(total / TAILLE_PAGE));

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-gray-900">Élèves inscrits</h1>
          <p className="text-sm text-gray-500">
            {total} résultat{total > 1 ? "s" : ""} trouvé{total > 1 ? "s" : ""}
          </p>
        </div>
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E5B22A]/10">
          <Users className="h-5 w-5 text-[#E5B22A]" />
        </div>
      </div>

      <ElevesFilters
        campagnes={campagnes.map((c) => ({
          id: c.id,
          nom: c.nom,
          anneeScolaire: c.anneeScolaire,
        }))}
      />

      <ElevesTable eleves={eleves} />

      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => {
            const paramsUrl = new URLSearchParams();
            if (q) paramsUrl.set("q", q);
            if (statut) paramsUrl.set("statut", statut);
            if (campagneId) paramsUrl.set("campagneId", campagneId);
            paramsUrl.set("page", String(p));

            const isActive = p === page;

            return (
              <Link
                key={p}
                href={"/admin/eleves?" + paramsUrl.toString()}
                className={
                  "rounded-lg px-3 py-1.5 text-sm border transition " +
                  (isActive
                    ? "border-[#E5B22A] bg-[#E5B22A] text-white"
                    : "border-gray-200 bg-white text-gray-600 hover:bg-gray-50")
                }
              >
                {p}
              </Link>
            );
          })}
        </div>
      )}

      <div className="flex justify-start pt-2">
        <ExportPdfButton />
      </div>
    </div>
  );
}