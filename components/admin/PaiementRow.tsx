"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import type { Eleve, Paiement } from "@prisma/client";

type PaiementAvecEleve = Paiement & { eleve: Eleve };

export function PaiementRow({ paiement }: { paiement: PaiementAvecEleve }) {
  const router = useRouter();
  const [loading, setLoading] = useState<"valider" | "refuser" | null>(null);
  const [erreur, setErreur] = useState<string | null>(null);
  const [afficherRefus, setAfficherRefus] = useState(false);
  const [commentaire, setCommentaire] = useState("");
  const [confirmationOuverte, setConfirmationOuverte] = useState(false);

  async function valider() {
    setLoading("valider");
    setErreur(null);
    try {
      const res = await fetch(`/api/admin/paiements/${paiement.id}/valider`, {
        method: "POST",
      });
      if (!res.ok) throw new Error("Erreur lors de la validation");
      router.refresh();
    } catch (err) {
      setErreur(err instanceof Error ? err.message : "Erreur inconnue");
    } finally {
      setLoading(null);
    }
  }

  function demanderConfirmationRefus() {
    if (!commentaire.trim()) {
      setErreur("Merci d'indiquer un motif avant de confirmer le refus.");
      return;
    }
    setErreur(null);
    setConfirmationOuverte(true);
  }

  async function confirmerRefus() {
    setLoading("refuser");
    setErreur(null);
    try {
      const res = await fetch(`/api/admin/paiements/${paiement.id}/refuser`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ commentaire }),
      });
      if (!res.ok) throw new Error("Erreur lors du refus");
      setConfirmationOuverte(false);
      router.refresh();
    } catch (err) {
      setErreur(err instanceof Error ? err.message : "Erreur inconnue");
    } finally {
      setLoading(null);
    }
  }

  return (
    <div className="rounded-lg border border-gray-200 bg-white p-4">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
        <div>
          <p className="font-semibold text-gray-900">
            {paiement.eleve.nom} {paiement.eleve.prenoms}
          </p>
          <p className="font-mono text-sm text-gray-500">
            {paiement.eleve.numeroMdp}
          </p>
          <div className="mt-2 space-y-0.5 text-sm text-gray-600">
            <p>
              <span className="font-medium">Opérateur :</span>{" "}
              {paiement.operateur}
            </p>
            <p>
              <span className="font-medium">Montant :</span>{" "}
              {Number(paiement.montant).toLocaleString("fr-FR")} FCFA
            </p>
            <p>
              <span className="font-medium">Référence :</span>{" "}
              {paiement.referenceDeclaree}
            </p>
            <p>
              <span className="font-medium">Numéro envoyeur :</span>{" "}
              {paiement.numeroEnvoyeur}
            </p>
          </div>
          
          {/* Correction de la balise ouvrante <a> ici */}
          {paiement.preuveUrl && (
            <a
              href={paiement.preuveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-block text-sm text-blue-600 underline transition hover:text-blue-800"
            >
              Voir la capture d&apos;écran
            </a>
          )}
        </div>

        <div className="flex flex-shrink-0 gap-2">
          <Button
            size="sm"
            variant="primary"
            onClick={valider}
            disabled={loading !== null}
          >
            {loading === "valider" ? "..." : "Valider"}
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => setAfficherRefus(!afficherRefus)}
            disabled={loading !== null}
          >
            Refuser
          </Button>
        </div>
      </div>

      {afficherRefus && (
        <div className="mt-3 border-t border-gray-100 pt-3">
          <textarea
            value={commentaire}
            onChange={(e) => setCommentaire(e.target.value)}
            placeholder="Motif du refus (obligatoire)"
            className="w-full rounded-md border border-gray-300 p-2 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
            rows={2}
          />
          <Button
            size="sm"
            variant="outline"
            className="mt-2 border-red-300 text-red-600 hover:bg-red-50"
            onClick={demanderConfirmationRefus}
            disabled={loading !== null}
          >
            Confirmer le refus
          </Button>
        </div>
      )}

      {erreur && <p className="mt-2 text-sm text-red-600">{erreur}</p>}

      <ConfirmDialog
        open={confirmationOuverte}
        titre="Confirmer le refus du paiement"
        message={`Vous êtes sur le point de refuser le paiement de ${paiement.eleve.nom} ${paiement.eleve.prenoms} (${paiement.eleve.numeroMdp}) avec le motif : "${commentaire}". Cette action changera le statut de l'élève en "Refusé". Voulez-vous continuer ?`}
        labelConfirmer="Oui, refuser"
        labelAnnuler="Annuler"
        variantDanger
        loading={loading === "refuser"}
        onConfirm={confirmerRefus}
        onCancel={() => setConfirmationOuverte(false)}
      />
    </div>
  );
}