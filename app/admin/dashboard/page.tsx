import {
  Users,
  Clock,
  CheckCircle2,
  XCircle,
} from "lucide-react";
import { prisma } from "@/lib/prisma";
import { StatCard } from "@/components/admin/StatCard";
import { PaiementRow } from "@/components/admin/PaiementRow";
import { StatutDonutChart } from "@/components/admin/StatutDonutChart";
import { InscriptionsAreaChart } from "@/components/admin/InscriptionsAreaChart";

export const dynamic = "force-dynamic";

function formaterDateCourte(date: Date): string {
  return date.toLocaleDateString("fr-FR", { day: "2-digit", month: "2-digit" });
}

export default async function DashboardPage() {
  const [
    totalEleves,
    brouillon,
    enAttentePaiement,
    enAttenteValidation,
    valides,
    refuses,
    paiementsAValider,
    elevesRecents,
  ] = await Promise.all([
    prisma.eleve.count(),
    prisma.eleve.count({ where: { statut: "BROUILLON" } }),
    prisma.eleve.count({ where: { statut: "EN_ATTENTE_PAIEMENT" } }),
    prisma.eleve.count({ where: { statut: "EN_ATTENTE_VALIDATION" } }),
    prisma.eleve.count({ where: { statut: "VALIDE" } }),
    prisma.eleve.count({ where: { statut: "REFUSE" } }),
    prisma.paiement.findMany({
      where: { statut: "DECLARE" },
      include: { eleve: true },
      orderBy: { createdAt: "asc" },
    }),
    prisma.eleve.findMany({
      select: { createdAt: true },
      orderBy: { createdAt: "asc" },
      take: 500,
    }),
  ]);

  // Répartition pour le donut
  const donutData = [
    { name: "En attente paiement", value: enAttentePaiement, color: "#facc15" },
    { name: "En attente validation", value: enAttenteValidation, color: "#fb923c" },
    { name: "Validés", value: valides, color: "#22c55e" },
    { name: "Refusés", value: refuses, color: "#ef4444" },
    { name: "Brouillons", value: brouillon, color: "#9ca3af" },
  ].filter((d) => d.value > 0);

  // Regroupement des inscriptions par jour pour la courbe (7 derniers jours avec données)
  const parJour = new Map<string, number>();
  for (const eleve of elevesRecents) {
    const cle = formaterDateCourte(eleve.createdAt);
    parJour.set(cle, (parJour.get(cle) ?? 0) + 1);
  }
  const areaData = Array.from(parJour.entries())
    .map(([date, inscriptions]) => ({ date, inscriptions }))
    .slice(-14);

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
        <StatCard label="Total inscrits" value={totalEleves} icon={Users} accent="gold" />
        <StatCard
          label="En attente"
          value={enAttentePaiement + enAttenteValidation}
          icon={Clock}
          accent="blue"
        />
        <StatCard label="Validés" value={valides} icon={CheckCircle2} accent="green" />
        <StatCard label="Refusés" value={refuses} icon={XCircle} accent="red" />
      </div>

      {/* Graphiques */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-5">
        <div className="rounded-2xl border border-gray-200 bg-white p-5 lg:col-span-3">
          <h2 className="mb-2 text-sm font-semibold text-gray-900">
            Évolution des inscriptions
          </h2>
          <InscriptionsAreaChart data={areaData} />
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-5 lg:col-span-2">
          <h2 className="mb-2 text-sm font-semibold text-gray-900">
            Répartition par statut
          </h2>
          <StatutDonutChart data={donutData} />
        </div>
      </div>

      {/* Liste des paiements à valider */}
      <div>
        <h2 className="mb-3 text-lg font-semibold text-gray-900">
          Paiements en attente de validation ({paiementsAValider.length})
        </h2>

        {paiementsAValider.length === 0 ? (
          <div className="rounded-2xl border border-gray-200 bg-white p-8 text-center text-sm text-gray-500">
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