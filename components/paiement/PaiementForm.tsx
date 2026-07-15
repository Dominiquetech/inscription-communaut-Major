"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  paiementSchema,
  PaiementFormValues,
} from "@/lib/schemas/paiement.schema";
import { OPERATEURS_MOBILE_MONEY } from "@/lib/data/mobile-money";
import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/Label";
import { Select } from "@/components/ui/Select";
import { Button } from "@/components/ui/Button";
import { FieldError } from "@/components/ui/FieldError";

export function PaiementForm({ numeroMdp }: { numeroMdp: string }) {
  const [fichier, setFichier] = useState<File | null>(null);
  const [fichierErreur, setFichierErreur] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<PaiementFormValues>({
    resolver: zodResolver(paiementSchema),
    mode: "onBlur",
  });

  function handleFichierChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    setFichierErreur(null);

    if (!file) {
      setFichier(null);
      return;
    }

    const typesAutorises = ["image/jpeg", "image/png", "image/webp"];
    if (!typesAutorises.includes(file.type)) {
      setFichierErreur("Format non supporté. Utilisez JPG, PNG ou WEBP.");
      setFichier(null);
      return;
    }

    const tailleMaxMo = 5;
    if (file.size > tailleMaxMo * 1024 * 1024) {
      setFichierErreur(`Le fichier ne doit pas dépasser ${tailleMaxMo} Mo.`);
      setFichier(null);
      return;
    }

    setFichier(file);
  }

  async function onSubmit(data: PaiementFormValues) {
    setSubmitError(null);

    if (!fichier) {
      setFichierErreur("La capture d'écran du paiement est obligatoire.");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("numeroMdp", numeroMdp);
      formData.append("operateur", data.operateur);
      formData.append("referenceDeclaree", data.referenceDeclaree);
      formData.append("numeroEnvoyeur", data.numeroEnvoyeur);
      formData.append("preuve", fichier);

      const res = await fetch("/api/paiements", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) {
        const body = await res.json().catch(() => null);
        throw new Error(body?.message ?? "Erreur lors de la déclaration");
      }

      setSuccess(true);
    } catch (err) {
      setSubmitError(
        err instanceof Error ? err.message : "Une erreur est survenue"
      );
    }
  }

  if (success) {
    return (
      <div className="rounded-md bg-green-50 p-4 text-center">
        <p className="font-medium text-green-800">
          Votre déclaration de paiement a bien été enregistrée.
        </p>
        <p className="mt-1 text-sm text-green-700">
          Elle sera vérifiée par notre équipe. Vous serez notifié dès validation.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <Label required>Opérateur utilisé</Label>
        <Select {...register("operateur")} error={errors.operateur?.message}>
          <option value="">Sélectionner</option>
          {OPERATEURS_MOBILE_MONEY.map((op) => (
            <option key={op.code} value={op.code}>
              {op.nom}
            </option>
          ))}
        </Select>
        <FieldError message={errors.operateur?.message} />
      </div>

      <div>
        <Label required>Numéro depuis lequel vous avez envoyé</Label>
        <Input
          {...register("numeroEnvoyeur")}
          error={errors.numeroEnvoyeur?.message}
          placeholder="Ex: 0708123456"
        />
        <FieldError message={errors.numeroEnvoyeur?.message} />
      </div>

      <div>
        <Label required>Référence / numéro de transaction</Label>
        <Input
          {...register("referenceDeclaree")}
          error={errors.referenceDeclaree?.message}
          placeholder="Ex: MP240709.1234.A56789"
        />
        <FieldError message={errors.referenceDeclaree?.message} />
      </div>

      <div>
        <Label required>Capture d&apos;écran du paiement</Label>
        <input
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={handleFichierChange}
          className="block w-full text-sm text-gray-600 file:mr-4 file:rounded-md file:border-0 file:bg-blue-50 file:px-4 file:py-2 file:text-sm file:font-medium file:text-blue-700 hover:file:bg-blue-100"
        />
        <FieldError message={fichierErreur ?? undefined} />
        {fichier && (
          <p className="mt-1 text-xs text-gray-500">
            Fichier sélectionné : {fichier.name}
          </p>
        )}
      </div>

      {submitError && (
        <p className="rounded-md bg-red-50 p-3 text-sm text-red-600">
          {submitError}
        </p>
      )}

      <Button type="submit" disabled={isSubmitting} className="w-full">
        {isSubmitting ? "Envoi en cours..." : "Déclarer mon paiement"}
      </Button>
    </form>
  );
}