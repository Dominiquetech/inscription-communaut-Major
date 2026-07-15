import { PrismaClient } from "@prisma/client";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import bcrypt from "bcryptjs";
import "dotenv/config";

async function main() {
  const adapter = new PrismaMariaDb(process.env.DATABASE_URL!);
  const prisma = new PrismaClient({ adapter });

  const email = "admin@mdpgroupe.com"; // 👉 change si besoin
  const motDePasseClair = "MotDePasseTemporaire123!"; // 👉 change avant de lancer

  const motDePasseHash = await bcrypt.hash(motDePasseClair, 10);

  const admin = await prisma.administrateur.upsert({
    where: { email },
    update: {},
    create: {
      nom: "Super Admin",
      email,
      motDePasse: motDePasseHash,
      role: "SUPER_ADMIN",
      actif: true,
    },
  });

  console.log("✅ Admin créé :", admin.email);
  console.log("🔑 Mot de passe temporaire :", motDePasseClair);
  console.log("⚠️  Changez ce mot de passe après la première connexion !");

  await prisma.$disconnect();
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});