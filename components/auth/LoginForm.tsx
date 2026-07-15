"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, LoginFormValues } from "@/lib/schemas/auth.schema";
import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/Label";
import { Button } from "@/components/ui/Button";
import { FieldError } from "@/components/ui/FieldError";

export function LoginForm() {
  const router = useRouter();
  const [erreur, setErreur] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });

  async function onSubmit(data: LoginFormValues) {
    setErreur(null);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const body = await res.json().catch(() => null);
        throw new Error(body?.message ?? "Erreur de connexion");
      }

      router.push("/admin/dashboard");
      router.refresh();
    } catch (err) {
      setErreur(err instanceof Error ? err.message : "Une erreur est survenue");
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <Label required>Email</Label>
        <Input
          type="email"
          {...register("email")}
          error={errors.email?.message}
          placeholder="admin@mdpgroupe.com"
        />
        <FieldError message={errors.email?.message} />
      </div>

      <div>
        <Label required>Mot de passe</Label>
        <Input
          type="password"
          {...register("motDePasse")}
          error={errors.motDePasse?.message}
        />
        <FieldError message={errors.motDePasse?.message} />
      </div>

      {erreur && (
        <p className="rounded-md bg-red-50 p-3 text-sm text-red-600">
          {erreur}
        </p>
      )}

      <Button type="submit" disabled={isSubmitting} className="w-full">
        {isSubmitting ? "Connexion..." : "Se connecter"}
      </Button>
    </form>
  );
}