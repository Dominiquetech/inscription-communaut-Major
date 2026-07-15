"use client";

import { FileDown } from "lucide-react";
import { useSearchParams } from "next/navigation";

export function ExportPdfButton() {
  const searchParams = useSearchParams();

  const params = new URLSearchParams();
  const q = searchParams.get("q");
  const statut = searchParams.get("statut");
  const campagneId = searchParams.get("campagneId");
  
  if (q) params.set("q", q);
  if (statut) params.set("statut", statut);
  if (campagneId) params.set("campagneId", campagneId);

  const href = `/api/admin/eleves/export-pdf?${params.toString()}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 shadow-sm transition hover:bg-gray-50"
    >
      <FileDown className="h-4 w-4 text-[#E5B22A]" />
      Télécharger le PDF
    </a>
  );
}