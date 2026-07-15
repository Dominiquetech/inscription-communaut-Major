import Image from "next/image";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { OPERATEURS_MOBILE_MONEY, MONTANT_INSCRIPTION } from "@/lib/data/mobile-money";
import { PaiementForm } from "@/components/paiement/PaiementForm";

export default async function PaiementPage({
  params,
}: {
  params: Promise<{ numeroMdp: string }>;
}) {
  const { numeroMdp } = await params;

  const eleve = await prisma.eleve.findUnique({
    where: { numeroMdp },
  });

  if (!eleve) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-10">
      <div className="mx-auto max-w-2xl">
        <div className="mb-6 text-center">
          <h1 className="text-2xl font-bold text-gray-900">
            Paiement des frais d&apos;inscription
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Voici votre matricule Communauté Majors :{" "}
            <span className="font-mono font-semibold">{eleve.numeroMdp}</span>
          </p>
        </div>

        {/* Récapitulatif élève */}
        <div className="mb-6 rounded-lg border border-gray-200 bg-white p-4">
          <p className="text-sm text-gray-600">
            <span className="font-medium text-gray-900">
              {eleve.nom} {eleve.prenoms}
            </span>
            {" — "}
            {eleve.etablissement}
          </p>
          <p className="mt-1 text-lg font-bold text-blue-600">
            Montant à payer : {MONTANT_INSCRIPTION.toLocaleString("fr-FR")} FCFA
          </p>
        </div>

        {/* Numéros Mobile Money */}
        <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {OPERATEURS_MOBILE_MONEY.map((op) => (
            <div
              key={op.code}
              className="flex items-start gap-3 rounded-lg border border-gray-200 bg-white p-4"
              style={{ borderLeftWidth: "4px", borderLeftColor: op.couleur }}
            >
              <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center overflow-hidden rounded-md bg-gray-50">
                <Image
                  src={op.logo}
                  alt={op.nom}
                  width={48}
                  height={48}
                  className="object-contain"
                />
              </div>
              <div>
                <p className="font-semibold text-gray-900">{op.nom}</p>
                <p className="mt-1 font-mono text-lg text-gray-800">
                  {op.numero}
                </p>
                <p className="mt-1 text-xs text-gray-500">{op.instructions}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Formulaire de déclaration */}
        <div className="rounded-lg border border-gray-200 bg-white p-6">
          <h2 className="mb-4 text-lg font-semibold text-gray-900">
            Déclarer mon paiement
          </h2>
          <PaiementForm numeroMdp={eleve.numeroMdp} />
        </div>
      </div>
    </main>
  );
}