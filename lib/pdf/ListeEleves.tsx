import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  Image,
} from "@react-pdf/renderer";
import path from "path";
import fs from "fs";
import type { Eleve, Campagne } from "@prisma/client";

const COULEUR_ACCENT = "#E5B22A";

const styles = StyleSheet.create({
  page: {
    padding: 32,
    fontSize: 9,
    fontFamily: "Helvetica",
    color: "#1f2937",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    borderBottom: `2px solid ${COULEUR_ACCENT}`,
    paddingBottom: 14,
    marginBottom: 16,
  },
  logo: {
    width: 40,
    height: 40,
    objectFit: "contain",
  },
  headerTitle: {
    fontSize: 15,
    fontFamily: "Helvetica-Bold",
    color: COULEUR_ACCENT,
  },
  headerSubtitle: {
    fontSize: 9,
    color: "#6b7280",
    marginTop: 2,
  },
  metaRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  metaText: {
    fontSize: 8,
    color: "#6b7280",
  },
  table: {
    borderTop: "1px solid #e5e7eb",
    borderLeft: "1px solid #e5e7eb",
  },
  tableHeaderRow: {
    flexDirection: "row",
    backgroundColor: "#f9fafb",
  },
  tableRow: {
    flexDirection: "row",
  },
  th: {
    fontSize: 7.5,
    fontFamily: "Helvetica-Bold",
    color: "#374151",
    textTransform: "uppercase",
    padding: 6,
    borderRight: "1px solid #e5e7eb",
    borderBottom: "1px solid #e5e7eb",
  },
  td: {
    fontSize: 8,
    color: "#1f2937",
    padding: 6,
    borderRight: "1px solid #e5e7eb",
    borderBottom: "1px solid #e5e7eb",
  },
  colMdp: { width: "14%" },
  colNom: { width: "20%" },
  colMatricule: { width: "13%" },
  colEtablissement: { width: "23%" },
  colSerie: { width: "10%" },
  colCampagne: { width: "8%" },
  colStatut: { width: "12%" },
  footer: {
    position: "absolute",
    bottom: 20,
    left: 32,
    right: 32,
    fontSize: 7,
    color: "#9ca3af",
    textAlign: "center",
    borderTop: "1px solid #e5e7eb",
    paddingTop: 8,
  },
});

const LOGO_PATH = path.join(process.cwd(), "public", "logos", "logo-mdp.png");
const logoBuffer = fs.existsSync(LOGO_PATH) ? fs.readFileSync(LOGO_PATH) : null;

const STATUT_LABELS: Record<string, string> = {
  BROUILLON: "Brouillon",
  EN_ATTENTE_PAIEMENT: "Att. paiement",
  EN_ATTENTE_VALIDATION: "Att. validation",
  VALIDE: "Validé",
  REFUSE: "Refusé",
  ANNULE: "Annulé",
};

type EleveAvecCampagne = Eleve & { campagne: Campagne };

interface ListeElevesProps {
  eleves: EleveAvecCampagne[];
  filtresActifs: string;
  dateGeneration: Date;
}

export function ListeEleves({
  eleves,
  filtresActifs,
  dateGeneration,
}: ListeElevesProps) {
  return (
    <Document title="Liste des élèves inscrits" author="Communauté Major">
      <Page size="A4" orientation="landscape" style={styles.page}>
        <View style={styles.header}>
          {logoBuffer && <Image style={styles.logo} src={logoBuffer} />}
          <View>
            <Text style={styles.headerTitle}>Communauté Major</Text>
            <Text style={styles.headerSubtitle}>
              Liste des élèves inscrits
            </Text>
          </View>
        </View>

        <View style={styles.metaRow}>
          <Text style={styles.metaText}>
            {filtresActifs || "Aucun filtre appliqué"}
          </Text>
          <Text style={styles.metaText}>
            {eleves.length} élève{eleves.length > 1 ? "s" : ""} — Généré le{" "}
            {dateGeneration.toLocaleDateString("fr-FR")} à{" "}
            {dateGeneration.toLocaleTimeString("fr-FR")}
          </Text>
        </View>

        <View style={styles.table}>
          <View style={styles.tableHeaderRow} fixed>
            <Text style={[styles.th, styles.colMdp]}>N° MDP</Text>
            <Text style={[styles.th, styles.colNom]}>Nom & Prénoms</Text>
            <Text style={[styles.th, styles.colMatricule]}>Matricule</Text>
            <Text style={[styles.th, styles.colEtablissement]}>
              Établissement
            </Text>
            <Text style={[styles.th, styles.colSerie]}>Série</Text>
            <Text style={[styles.th, styles.colCampagne]}>Campagne</Text>
            <Text style={[styles.th, styles.colStatut]}>Statut</Text>
          </View>

          {eleves.map((eleve) => (
            <View style={styles.tableRow} key={eleve.id} wrap={false}>
              <Text style={[styles.td, styles.colMdp]}>{eleve.numeroMdp}</Text>
              <Text style={[styles.td, styles.colNom]}>
                {eleve.nom} {eleve.prenoms}
              </Text>
              <Text style={[styles.td, styles.colMatricule]}>
                {eleve.matricule}
              </Text>
              <Text style={[styles.td, styles.colEtablissement]}>
                {eleve.etablissement}
              </Text>
              <Text style={[styles.td, styles.colSerie]}>{eleve.serie}</Text>
              <Text style={[styles.td, styles.colCampagne]}>
                {eleve.campagne.anneeScolaire}
              </Text>
              <Text style={[styles.td, styles.colStatut]}>
                {STATUT_LABELS[eleve.statut] ?? eleve.statut}
              </Text>
            </View>
          ))}
        </View>

        <Text
          style={styles.footer}
          render={({ pageNumber, totalPages }) =>
            `Communauté Major © ${new Date().getFullYear()} — Page ${pageNumber} / ${totalPages}`
          }
          fixed
        />
      </Page>
    </Document>
  );
}