import { LoginForm } from "@/components/auth/LoginForm";

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-sm">
        <div className="mb-6 text-center">
          <h1 className="text-2xl font-bold text-gray-900">
            Administration MDP Groupe
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Connectez-vous pour accéder au tableau de bord
          </p>
        </div>
        <div className="rounded-lg border border-gray-200 bg-white p-6">
          <LoginForm />
        </div>
      </div>
    </main>
  );
}