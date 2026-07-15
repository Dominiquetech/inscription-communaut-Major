"use client";

import { Navbar } from "@/components/home/Navbar";
import { ImageCarousel } from "@/components/home/ImageCarousel";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  FileEdit,
  Search,
  Sparkles,
  GraduationCap,
  Users,
  Target,
  TrendingUp,
  BookOpen,
  Award,
  HeartHandshake,
  Network,
  Eye,
} from "lucide-react";
import { AnimatedBackground } from "@/components/home/AnimatedBackground";
import { ActionCard } from "@/components/home/ActionCard";
import { CompteurAnime } from "@/components/home/CompteurAnime";

const ETAPES = [
  {
    numero: "01",
    titre: "Inscrivez-vous en ligne",
    description: "Remplissez le formulaire en quelques minutes.",
  },
  {
    numero: "02",
    titre: "Payez et déclarez",
    description: "Réglez via Mobile Money et déclarez votre paiement.",
  },
  {
    numero: "03",
    titre: "Recevez votre confirmation",
    description: "Une fois validée, téléchargez votre PDF officiel.",
  },
];

const OBJECTIFS = [
  {
    icon: Target,
    titre: "Excellence académique",
    description:
      "Accompagner chaque élève vers les meilleurs résultats au Baccalauréat grâce à un encadrement rigoureux.",
  },
  {
    icon: Users,
    titre: "Accompagnement personnalisé",
    description:
      "Un suivi individuel adapté au rythme et aux besoins de chaque élève de Terminale.",
  },
  {
    icon: HeartHandshake,
    titre: "Esprit de communauté",
    description:
      "Fédérer élèves, familles et encadreurs autour de valeurs communes de solidarité et d'entraide.",
  },
  {
    icon: TrendingUp,
    titre: "Réussite post-bac",
    description:
      "Préparer les élèves aux études supérieures et à leur orientation avec confiance.",
  },
];

const AVANTAGES = [
  {
    icon: BookOpen,
    titre: "Ressources pédagogiques",
    description: "Accès à des supports de cours et fiches de révision exclusifs.",
  },
  {
    icon: GraduationCap,
    titre: "Préparation aux examens",
    description: "Sessions de révision intensives et examens blancs réguliers.",
  },
  {
    icon: Award,
    titre: "Bourses et partenariats",
    description: "Opportunités de bourses pour les élèves les plus méritants.",
  },
  {
    icon: Network,
    titre: "Réseau Alumni",
    description: "Rejoignez une communauté d'anciens élèves prêts à vous conseiller.",
  },
];

export function HomePageClient({ totalVisites }: { totalVisites: number }) {
  return (
    <main className="relative min-h-screen overflow-hidden bg-gray-50">
        <Navbar />
      <AnimatedBackground />

      {/* Lucarne compteur de visites */}
      <motion.div
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="fixed bottom-5 right-5 z-40 flex items-center gap-2.5 rounded-full border border-gray-200 bg-white/90 px-4 py-2.5 shadow-lg backdrop-blur-sm"
      >
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#E5B22A] opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-[#E5B22A]" />
        </span>
        <Eye className="h-4 w-4 text-gray-400" />
        <span className="text-sm font-semibold text-gray-900">
          <CompteurAnime valeurFinale={totalVisites} />
        </span>
        <span className="text-xs text-gray-400">visites</span>
      </motion.div>

      <div className="relative mx-auto max-w-5xl px-4 py-20">
        {/* Logo */}

        {/* Titre */}
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-center text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl"
        >
          Rejoignez la Communauté Major en un clic 
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mx-auto mt-4 max-w-xl text-center text-gray-500"
        >
          La plateforme officielle de la Communauté Major pour inscrire les
          élèves de Terminale, suivre leur dossier et valider les paiements
          en toute simplicité.
        </motion.p>

          {/* Carrousel */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="mt-10"
        >
          <ImageCarousel />
        </motion.div>
        {/* Cartes d'action */}
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <ActionCard
            icon={FileEdit}
            titre="S'inscrire"
            description="Créez votre dossier d'inscription en ligne."
            href="/inscription"
            accent
            delay={0.1}
          />
          <ActionCard
            icon={Search}
            titre="Suivre mon dossier"
            description="Consultez le statut de votre inscription."
            href="/suivi"
            delay={0.2}
          />
        </div>

        {/* Étapes */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mt-20"
        >
          <h2 className="text-center text-sm font-semibold uppercase tracking-wide text-gray-400">
            Comment ça marche
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {ETAPES.map((etape, i) => (
              <motion.div
                key={etape.numero}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="text-center"
              >
                <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-white text-sm font-bold text-[#E5B22A] shadow-sm ring-1 ring-[#E5B22A]/30">
                  {etape.numero}
                </div>
                <p className="text-sm font-semibold text-gray-900">
                  {etape.titre}
                </p>
                <p className="mt-1 text-xs text-gray-500">
                  {etape.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Objectifs de la communauté */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mt-24"
        >
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-900">
              Nos objectifs
            </h2>
            <p className="mx-auto mt-2 max-w-lg text-sm text-gray-500">
              La Communauté Major s&apos;engage chaque année auprès des
              élèves de Terminale autour de quatre piliers fondamentaux.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {OBJECTIFS.map((objectif, i) => (
              <motion.div
                key={objectif.titre}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -4 }}
                className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#E5B22A]/10 text-[#E5B22A]">
                  <objectif.icon className="h-5 w-5" />
                </div>
                <h3 className="text-sm font-semibold text-gray-900">
                  {objectif.titre}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-gray-500">
                  {objectif.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Avantages scolaires */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mt-24 overflow-hidden rounded-3xl bg-gradient-to-br from-gray-900 to-gray-800 p-8 sm:p-12"
        >
          <div className="text-center">
            <h2 className="text-2xl font-bold text-white">
              Avantages pour nos élèves
            </h2>
            <p className="mx-auto mt-2 max-w-lg text-sm text-gray-400">
              Rejoindre la Communauté Major, c&apos;est bénéficier d&apos;un
              accompagnement scolaire complet, pensé pour la réussite.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {AVANTAGES.map((avantage, i) => (
              <motion.div
                key={avantage.titre}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -4 }}
                className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#E5B22A] text-white">
                  <avantage.icon className="h-5 w-5" />
                </div>
                <h3 className="text-sm font-semibold text-white">
                  {avantage.titre}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-gray-400">
                  {avantage.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Footer */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-20 text-center text-xs text-gray-400"
        >
          Communauté Major © {new Date().getFullYear()} — Tous droits réservés
        </motion.p>
      </div>
    </main>
  );
}