"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { suiviSchema, SuiviFormValues } from "@/lib/schemas/suivi.schema";
import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/Label";
import { Button } from "@/components/ui/Button";
import { FieldError } from "@/components/ui/FieldError";

export default function SuiviPage() {
  const router = useRouter();
  const [erreur, setErreur] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SuiviFormValues>({
    resolver: zodResolver(suiviSchema),
  });

  function onSubmit(data: SuiviFormValues) {
    setErreur(null);
    router.push(`/suivi/${data.numeroMdp}`);
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-sm">
        <div className="mb-6 text-center">
          <h1 className="text-2xl font-bold text-gray-900">
            Suivi de mon inscription
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Entrez votre numéro MDP pour consulter le statut de votre
            inscription
          </p>
        </div>

        <div className="rounded-lg border border-gray-200 bg-white p-6">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <Label required>Numéro MDP</Label>
              <Input
                {...register("numeroMdp")}
                error={errors.numeroMdp?.message}
                placeholder="Ex: MDP-2026-000001"
                className="uppercase"
              />
              <FieldError message={errors.numeroMdp?.message} />
            </div>

            {erreur && (
              <p className="rounded-md bg-red-50 p-3 text-sm text-red-600">
                {erreur}
              </p>
            )}

            <Button type="submit" disabled={isSubmitting} className="w-full">
              {isSubmitting ? "Recherche..." : "Consulter mon statut"}
            </Button>
          </form>
        </div>
      </div>
    </main>
  );
}