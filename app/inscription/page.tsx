import { InscriptionForm } from "@/components/inscription/InscriptionForm";

export default function InscriptionPage() {
  return (
    <main className="min-h-screen bg-gray-50 px-4 py-10">
      <div className="mx-auto mb-8 max-w-2xl text-center">
        <h1 className="text-2xl font-bold text-gray-900">
          Inscription Communauté Majors 2026-2027
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Renseignez vos informations pour générer votre numéro matricule MDP.
        </p>
      </div>
      <InscriptionForm />
    </main>
  );
}