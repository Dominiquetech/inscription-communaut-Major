import { prisma } from "@/lib/prisma";
import { StatCard } from "@/components/admin/StatCard";
import { PaiementRow } from "@/components/admin/PaiementRow";

export default async function DashboardPage() {
  const [
    totalEleves,
    enAttenteValidation,
    valides,
    refuses,
    paiementsAValider,
  ] = await Promise.all([
    prisma.eleve.count(),
    prisma.eleve.count({ where: { statut: "EN_ATTENTE_VALIDATION" } }),
    prisma.eleve.count({ where: { statut: "VALIDE" } }),
    prisma.eleve.count({ where: { statut: "REFUSE" } }),
    prisma.paiement.findMany({
      where: { statut: "DECLARE" },
      include: { eleve: true },
      orderBy: { createdAt: "asc" },
    }),
  ]);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-xl font-bold text-gray-900">Tableau de bord</h1>
        <p className="text-sm text-gray-500">
          Vue d&apos;ensemble des inscriptions et paiements
        </p>
      </div>

      {/* Statistiques */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <StatCard label="Total inscrits" value={totalEleves} accent="blue" />
        <StatCard
          label="En attente de validation"
          value={enAttenteValidation}
          accent="orange"
        />
        <StatCard label="Validés" value={valides} accent="green" />
        <StatCard label="Refusés" value={refuses} accent="red" />
      </div>

      {/* Liste des paiements à valider */}
      <div>
        <h2 className="mb-3 text-lg font-semibold text-gray-900">
          Paiements en attente de validation ({paiementsAValider.length})
        </h2>

        {paiementsAValider.length === 0 ? (
          <div className="rounded-lg border border-gray-200 bg-white p-8 text-center text-sm text-gray-500">
            Aucun paiement en attente pour le moment.
          </div>
        ) : (
          <div className="space-y-3">
            {paiementsAValider.map((paiement) => (
              <PaiementRow key={paiement.id} paiement={paiement} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}