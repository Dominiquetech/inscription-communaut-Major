"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Search, Filter, Calendar } from "lucide-react";

const STATUTS = [
  { value: "", label: "Tous les statuts" },
  { value: "BROUILLON", label: "Brouillon" },
  { value: "EN_ATTENTE_PAIEMENT", label: "En attente de paiement" },
  { value: "EN_ATTENTE_VALIDATION", label: "En attente de validation" },
  { value: "VALIDE", label: "Validé" },
  { value: "REFUSE", label: "Refusé" },
  { value: "ANNULE", label: "Annulé" },
];

export function ElevesFilters({
  campagnes,
}: {
  campagnes: { id: string; nom: string; anneeScolaire: string }[];
}) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [q, setQ] = useState(searchParams.get("q") ?? "");
  const [statut, setStatut] = useState(searchParams.get("statut") ?? "");
  const [campagneId, setCampagneId] = useState(
    searchParams.get("campagneId") ?? ""
  );

  useEffect(() => {
    const timeout = setTimeout(() => {
      appliquerFiltres({ q, statut, campagneId });
    }, 400);
    return () => clearTimeout(timeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q]);

  function appliquerFiltres(valeurs: {
    q: string;
    statut: string;
    campagneId: string;
  }) {
    const params = new URLSearchParams();
    if (valeurs.q) params.set("q", valeurs.q);
    if (valeurs.statut) params.set("statut", valeurs.statut);
    if (valeurs.campagneId) params.set("campagneId", valeurs.campagneId);
    params.set("page", "1");

    router.push(`/admin/eleves?${params.toString()}`);
    router.refresh();
  }

  function handleStatutChange(value: string) {
    setStatut(value);
    appliquerFiltres({ q, statut: value, campagneId });
  }

  function handleCampagneChange(value: string) {
    setCampagneId(value);
    appliquerFiltres({ q, statut, campagneId: value });
  }

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Nom, matricule, n° MDP..."
            className="w-full rounded-xl border border-gray-200 bg-gray-50 py-2.5 pl-10 pr-3 text-sm text-gray-900 placeholder:text-gray-400 focus:border-[#E5B22A] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#E5B22A]/20"
          />
        </div>

        <div className="relative">
          <Filter className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <select
            value={statut}
            onChange={(e) => handleStatutChange(e.target.value)}
            className="w-full appearance-none rounded-xl border border-gray-200 bg-gray-50 py-2.5 pl-10 pr-3 text-sm text-gray-900 focus:border-[#E5B22A] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#E5B22A]/20"
          >
            {STATUTS.map((s) => (
              <option key={s.value} value={s.value}>
                {s.label}
              </option>
            ))}
          </select>
        </div>

        <div className="relative">
          <Calendar className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <select
            value={campagneId}
            onChange={(e) => handleCampagneChange(e.target.value)}
            className="w-full appearance-none rounded-xl border border-gray-200 bg-gray-50 py-2.5 pl-10 pr-3 text-sm text-gray-900 focus:border-[#E5B22A] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#E5B22A]/20"
          >
            <option value="">Toutes les campagnes</option>
            {campagnes.map((c) => (
              <option key={c.id} value={c.id}>
                {c.nom} ({c.anneeScolaire})
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}