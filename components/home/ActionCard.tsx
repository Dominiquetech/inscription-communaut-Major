"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { LucideIcon, ArrowRight } from "lucide-react";

export function ActionCard({
  icon: Icon,
  titre,
  description,
  href,
  accent = false,
  delay = 0,
}: {
  icon: LucideIcon;
  titre: string;
  description: string;
  href: string;
  accent?: boolean;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
      whileHover={{ y: -4 }}
    >
      <Link
        href={href}
        className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border p-6 shadow-sm transition-shadow hover:shadow-lg ${
          accent
            ? "border-[#E5B22A]/40 bg-gradient-to-br from-[#E5B22A]/10 to-white"
            : "border-gray-200 bg-white"
        }`}
      >
        <div>
          <div
            className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl ${
              accent ? "bg-[#E5B22A] text-white" : "bg-gray-100 text-gray-700"
            }`}
          >
            <Icon className="h-5 w-5" />
          </div>
          <h3 className="text-base font-semibold text-gray-900">{titre}</h3>
          <p className="mt-1.5 text-sm text-gray-500">{description}</p>
        </div>

        <div className="mt-5 flex items-center gap-1.5 text-sm font-medium text-gray-700 transition-transform group-hover:translate-x-1">
          Continuer
          <ArrowRight className="h-4 w-4" />
        </div>
      </Link>
    </motion.div>
  );
}