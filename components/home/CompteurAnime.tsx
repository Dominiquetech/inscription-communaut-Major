"use client";

import { useEffect, useState } from "react";

export function CompteurAnime({ valeurFinale }: { valeurFinale: number }) {
  const [valeur, setValeur] = useState(0);

  useEffect(() => {
    const duree = 1400;
    const debut = performance.now();

    function tick(maintenant: number) {
      const progres = Math.min((maintenant - debut) / duree, 1);
      const progresLisse = 1 - Math.pow(1 - progres, 3);
      setValeur(Math.round(progresLisse * valeurFinale));

      if (progres < 1) requestAnimationFrame(tick);
    }

    const frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [valeurFinale]);

  return <span>{valeur.toLocaleString("fr-FR")}</span>;
}