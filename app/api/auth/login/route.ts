import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { prisma } from "@/lib/prisma";
import { loginSchema } from "@/lib/schemas/auth.schema";
import { verifierMotDePasse } from "@/lib/auth/password";
import { creerToken } from "@/lib/auth/jwt";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = loginSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { message: "Email ou mot de passe invalide" },
        { status: 400 }
      );
    }

    const { email, motDePasse } = parsed.data;

    const admin = await prisma.administrateur.findUnique({
      where: { email },
    });

    // Message volontairement générique : ne pas révéler si l'email existe ou non
    if (!admin || !admin.actif) {
      return NextResponse.json(
        { message: "Identifiants incorrects" },
        { status: 401 }
      );
    }

    const motDePasseValide = await verifierMotDePasse(
      motDePasse,
      admin.motDePasse
    );

    if (!motDePasseValide) {
      return NextResponse.json(
        { message: "Identifiants incorrects" },
        { status: 401 }
      );
    }

    const token = await creerToken({
      adminId: admin.id,
      email: admin.email,
      role: admin.role,
    });

    const cookieStore = await cookies();
    cookieStore.set("session_token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 8, // 8 heures
      path: "/",
    });

    await prisma.journalAudit.create({
      data: {
        action: "CONNEXION_ADMIN",
        details: `Connexion réussie: ${admin.email}`,
        adminId: admin.id,
      },
    });

    return NextResponse.json({
      message: "Connexion réussie",
      admin: { nom: admin.nom, email: admin.email, role: admin.role },
    });
  } catch (error) {
    console.error("Erreur connexion:", error);
    return NextResponse.json(
      { message: "Erreur interne du serveur" },
      { status: 500 }
    );
  }
}