import { redirect } from "next/navigation";
import Link from "next/link";
import { getSession } from "@/lib/auth/session";
import { LogoutButton } from "@/components/admin/LogoutButton";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getSession();

  if (!session) {
    redirect("/login");
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-6">
            <div>
              <p className="text-sm font-semibold text-gray-900">
                MDP Inscription — Administration
              </p>
              <p className="text-xs text-gray-500">
                {session.email} · {session.role === "SUPER_ADMIN" ? "Super Administrateur" : "Opérateur"}
              </p>
            </div>
            <nav className="flex gap-4 text-sm">
              <Link href="/admin/dashboard" className="text-gray-600 hover:text-blue-600">
                Dashboard
              </Link>
              <Link href="/admin/eleves" className="text-gray-600 hover:text-blue-600">
                Élèves
              </Link>
            </nav>
          </div>
          <LogoutButton />
        </div>
      </header>
      <div className="mx-auto max-w-6xl px-4 py-8">{children}</div>
    </div>
  );
}