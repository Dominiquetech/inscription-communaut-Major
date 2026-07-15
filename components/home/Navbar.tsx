"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";

const LIENS = [
  { href: "/inscription", label: "S'inscrire" },
  { href: "/suivi", label: "Suivre mon dossier" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOuvert, setMenuOuvert] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 12);
    }
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={`sticky top-0 z-50 transition-all ${
        scrolled
          ? "bg-white/90 shadow-sm backdrop-blur-sm"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white shadow-sm ring-1 ring-gray-100">
            <Image
              src="/logos/logo-mdp.png"
              alt="Logo MDP Groupe"
              width={28}
              height={28}
              className="object-contain"
            />
          </div>
          <span className="text-sm font-bold text-gray-900">
            Communauté Major
          </span>
        </Link>

        {/* Menu desktop */}
        <div className="hidden items-center gap-6 sm:flex">
          {LIENS.map((lien) => (
            <Link
              key={lien.href}
              href={lien.href}
              className="text-sm font-medium text-gray-600 transition hover:text-[#E5B22A]"
            >
              {lien.label}
            </Link>
          ))}
          <Link
            href="/inscription"
            className="rounded-full bg-[#E5B22A] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#c99a1f]"
          >
            Commencer
          </Link>
        </div>

        {/* Bouton menu mobile */}
        <button
          onClick={() => setMenuOuvert(!menuOuvert)}
          className="flex h-9 w-9 items-center justify-center rounded-md sm:hidden"
        >
          {menuOuvert ? (
            <X className="h-5 w-5 text-gray-700" />
          ) : (
            <Menu className="h-5 w-5 text-gray-700" />
          )}
        </button>
      </div>

      {/* Menu mobile déroulant */}
      {menuOuvert && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="border-t border-gray-100 bg-white sm:hidden"
        >
          <div className="flex flex-col gap-1 px-4 py-3">
            {LIENS.map((lien) => (
              <Link
                key={lien.href}
                href={lien.href}
                onClick={() => setMenuOuvert(false)}
                className="rounded-md px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50"
              >
                {lien.label}
              </Link>
            ))}
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
}