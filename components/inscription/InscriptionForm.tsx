"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  inscriptionSchema,
  InscriptionFormValues,
} from "@/lib/schemas/inscription.schema";
import { PAYS } from "@/lib/data/pays";
import { VILLES_COMMUNES, AUTRE_VILLE } from "@/lib/data/villes";
import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/Label";
import { Select } from "@/components/ui/Select";
import { Button } from "@/components/ui/Button";
import { FieldError } from "@/components/ui/FieldError";

const STEPS = [
  { id: 1, title: "Identité élève" },
  { id: 2, title: "Scolarité & Contact" },
  { id: 3, title: "Tuteur & Validation" },
] as const;

const STEP_FIELDS: Record<number, (keyof InscriptionFormValues)[]> = {
  1: ["matricule", "nom", "prenoms", "dateNaissance", "sexe"],
  2: ["etablissement", "ville", "serie", "pays", "telephone", "email"],
  3: ["tuteurNom", "tuteurTelephone", "accepteConditions"],
};

const SERIES = ["Terminal A1", "Terminal A2", "Terminal C", "Terminal D"] as const;

export function InscriptionForm() {
  const [step, setStep] = useState(1);
  const [submitError, setSubmitError] = useState<string | null>(null);

  // Gestion de l'option "Autre ville/commune"
  const [villeSelectValue, setVilleSelectValue] = useState("");
  const [villeLibre, setVilleLibre] = useState("");
  const [communeLibre, setCommuneLibre] = useState("");

  const {
    register,
    handleSubmit,
    trigger,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<InscriptionFormValues>({
    resolver: zodResolver(inscriptionSchema),
    mode: "onBlur",
  });

  // Préremplissage automatique de l'indicatif téléphonique selon le pays choisi
  const paysSelectionne = watch("pays");
  const telephoneActuel = watch("telephone");

  useEffect(() => {
    if (!paysSelectionne) return;

    const pays = PAYS.find((p) => p.nom === paysSelectionne);
    if (!pays) return;

    const numeroSansIndicatif = (telephoneActuel ?? "")
      .replace(/^\+\d{1,4}\s?/, "")
      .trim();

    setValue(
      "telephone",
      numeroSansIndicatif
        ? `${pays.indicatif} ${numeroSansIndicatif}`
        : `${pays.indicatif} `,
      { shouldValidate: false }
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paysSelectionne]);

  function handleVilleChange(value: string) {
    setVilleSelectValue(value);
    if (value === AUTRE_VILLE) {
      setValue("ville", "", { shouldValidate: true });
      setVilleLibre("");
      setCommuneLibre("");
    } else {
      setValue("ville", value, { shouldValidate: true });
    }
  }

  function handleVilleLibreChange(ville: string, commune: string) {
    setVilleLibre(ville);
    setCommuneLibre(commune);
    const combinee = commune ? `${ville} - ${commune}` : ville;
    setValue("ville", combinee, { shouldValidate: true });
  }

  async function goNext() {
    const valid = await trigger(STEP_FIELDS[step]);
    if (valid) setStep((s) => Math.min(s + 1, STEPS.length));
  }

  function goBack() {
    setStep((s) => Math.max(s - 1, 1));
  }

  async function onSubmit(data: InscriptionFormValues) {
    setSubmitError(null);
    try {
      const res = await fetch("/api/inscriptions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const body = await res.json().catch(() => null);
        throw new Error(body?.message ?? "Erreur lors de l'inscription");
      }

      const result = await res.json();
      window.location.href = `/paiement/${result.numeroMdp}`;
    } catch (err) {
      setSubmitError(
        err instanceof Error ? err.message : "Une erreur est survenue"
      );
    }
  }

  return (
    <div className="mx-auto max-w-2xl">
      {/* Indicateur d'étapes */}
      <div className="mb-8 flex items-center justify-between">
        {STEPS.map((s, i) => (
          <div key={s.id} className="flex flex-1 items-center">
            <div className="flex flex-col items-center">
              <div
                className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-medium ${
                  step >= s.id
                    ? "bg-blue-600 text-white"
                    : "bg-gray-200 text-gray-500"
                }`}
              >
                {s.id}
              </div>
              <span className="mt-1 text-xs text-gray-500">{s.title}</span>
            </div>
            {i < STEPS.length - 1 && (
              <div
                className={`mx-2 h-0.5 flex-1 ${
                  step > s.id ? "bg-blue-600" : "bg-gray-200"
                }`}
              />
            )}
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Étape 1 : Identité */}
        {step === 1 && (
          <div className="space-y-4">
            <div>
              <Label required>Matricule scolaire</Label>
              <Input
                {...register("matricule")}
                error={errors.matricule?.message}
                placeholder="Ex: 13047289L, MDP-2026-045..."
                className="uppercase"
              />
              <FieldError message={errors.matricule?.message} />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label required>Nom</Label>
                <Input {...register("nom")} error={errors.nom?.message} />
                <FieldError message={errors.nom?.message} />
              </div>
              <div>
                <Label required>Prénoms</Label>
                <Input
                  {...register("prenoms")}
                  error={errors.prenoms?.message}
                />
                <FieldError message={errors.prenoms?.message} />
              </div>
            </div>

            <div>
              <Label required>Date de naissance</Label>
              <Input
                type="date"
                {...register("dateNaissance")}
                error={errors.dateNaissance?.message}
              />
              <FieldError message={errors.dateNaissance?.message} />
            </div>

            <div>
              <Label required>Sexe</Label>
              <Select {...register("sexe")} error={errors.sexe?.message}>
                <option value="">Sélectionner</option>
                <option value="M">Masculin</option>
                <option value="F">Féminin</option>
              </Select>
              <FieldError message={errors.sexe?.message} />
            </div>
          </div>
        )}

        {/* Étape 2 : Scolarité & Contact */}
        {step === 2 && (
          <div className="space-y-4">
            <div>
              <Label required>Établissement</Label>
              <Input
                {...register("etablissement")}
                error={errors.etablissement?.message}
              />
              <FieldError message={errors.etablissement?.message} />
            </div>

            <div>
              <Label required>Ville / Commune</Label>
              <Select
                value={villeSelectValue}
                onChange={(e) => handleVilleChange(e.target.value)}
                error={errors.ville?.message}
              >
                <option value="">Sélectionner</option>
                {VILLES_COMMUNES.map((vc, i) => (
                  <option key={i} value={`${vc.ville} - ${vc.commune}`}>
                    {vc.ville} - {vc.commune}
                  </option>
                ))}
                <option value={AUTRE_VILLE}>Autre (préciser)...</option>
              </Select>
              <FieldError message={errors.ville?.message} />

              {villeSelectValue === AUTRE_VILLE && (
                <div className="mt-3 grid grid-cols-2 gap-3 rounded-md bg-blue-50 p-3">
                  <div>
                    <Label required>Nouvelle ville</Label>
                    <Input
                      value={villeLibre}
                      onChange={(e) =>
                        handleVilleLibreChange(e.target.value, communeLibre)
                      }
                      placeholder="Ex: Bouaflé"
                    />
                  </div>
                  <div>
                    <Label required>Nouvelle commune</Label>
                    <Input
                      value={communeLibre}
                      onChange={(e) =>
                        handleVilleLibreChange(villeLibre, e.target.value)
                      }
                      placeholder="Ex: Bouaflé Centre"
                    />
                  </div>
                </div>
              )}
            </div>

            <div>
              <Label required>Série</Label>
              <Select {...register("serie")} error={errors.serie?.message}>
                <option value="">Sélectionner</option>
                {SERIES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </Select>
              <FieldError message={errors.serie?.message} />
            </div>

            <div>
              <Label required>Pays</Label>
              <Select {...register("pays")} error={errors.pays?.message}>
                <option value="">Sélectionner</option>
                {PAYS.map((p) => (
                  <option key={p.code} value={p.nom}>
                    {p.nom} ({p.indicatif})
                  </option>
                ))}
              </Select>
              <FieldError message={errors.pays?.message} />
            </div>

            <div>
              <Label required>Contact élève</Label>
              <Input
                {...register("telephone")}
                error={errors.telephone?.message}
                placeholder="Sélectionnez d'abord un pays"
              />
              <FieldError message={errors.telephone?.message} />
            </div>

            <div>
              <Label>Email (optionnel)</Label>
              <Input
                type="email"
                {...register("email")}
                error={errors.email?.message}
              />
              <FieldError message={errors.email?.message} />
            </div>
          </div>
        )}

        {/* Étape 3 : Tuteur & Validation */}
        {step === 3 && (
          <div className="space-y-4">
            <div>
              <Label required>Nom du tuteur / parent</Label>
              <Input
                {...register("tuteurNom")}
                error={errors.tuteurNom?.message}
              />
              <FieldError message={errors.tuteurNom?.message} />
            </div>

            <div>
              <Label required>Téléphone du tuteur/parent</Label>
              <Input
                {...register("tuteurTelephone")}
                error={errors.tuteurTelephone?.message}
                placeholder="Ex: +225 0708123456"
              />
              <FieldError message={errors.tuteurTelephone?.message} />
            </div>

            <div className="flex items-start gap-2 rounded-md bg-gray-50 p-3">
              <input
                type="checkbox"
                id="accepteConditions"
                className="mt-1"
                {...register("accepteConditions")}
              />
              <label htmlFor="accepteConditions" className="text-sm text-gray-600">
                Je certifie que les informations fournies sont exactes et
                j&apos;accepte les conditions d&apos;inscription.
              </label>
            </div>
            <FieldError message={errors.accepteConditions?.message} />

            {submitError && (
              <p className="rounded-md bg-red-50 p-3 text-sm text-red-600">
                {submitError}
              </p>
            )}
          </div>
        )}

        {/* Navigation */}
        <div className="flex justify-between pt-4">
          {step > 1 ? (
            <Button type="button" variant="outline" onClick={goBack}>
              Précédent
            </Button>
          ) : (
            <span />
          )}

          {step < STEPS.length ? (
            <Button type="button" onClick={goNext}>
              Suivant
            </Button>
          ) : (
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Envoi en cours..." : "Valider l'inscription"}
            </Button>
          )}
        </div>
      </form>
    </div>
  );
}