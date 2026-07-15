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
import type { Eleve, Campagne, Paiement } from "@prisma/client";

const COULEUR_ACCENT = "#E5B22A";

const styles = StyleSheet.create({
  page: {
    padding: 40,
    fontSize: 11,
    fontFamily: "Helvetica",
    color: "#1f2937",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderBottom: `2px solid ${COULEUR_ACCENT}`,
    paddingBottom: 18,
    marginBottom: 26,
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
  },
  logo: {
    width: 72,
    height: 72,
    objectFit: "contain",
  },
  headerTitle: {
    fontSize: 20,
    fontFamily: "Helvetica-Bold",
    color: COULEUR_ACCENT,
  },
  headerSubtitle: {
    fontSize: 10,
    color: "#6b7280",
    marginTop: 3,
  },
  numeroMdpBox: {
    border: `1px solid ${COULEUR_ACCENT}`,
    borderRadius: 4,
    paddingVertical: 8,
    paddingHorizontal: 14,
    textAlign: "center",
  },
  numeroMdpLabel: {
    fontSize: 8,
    color: "#6b7280",
    textTransform: "uppercase",
  },
  numeroMdpValue: {
    fontSize: 14,
    fontFamily: "Helvetica-Bold",
    color: COULEUR_ACCENT,
  },
  banner: {
    backgroundColor: "#dcfce7",
    borderRadius: 4,
    padding: 14,
    marginBottom: 22,
    textAlign: "center",
  },
  bannerText: {
    color: "#15803d",
    fontFamily: "Helvetica-Bold",
    fontSize: 12,
  },
  section: {
    marginBottom: 18,
  },
  sectionTitle: {
    fontSize: 11,
    fontFamily: "Helvetica-Bold",
    color: "#374151",
    textTransform: "uppercase",
    marginBottom: 9,
    borderBottom: "1px solid #e5e7eb",
    paddingBottom: 5,
  },
  row: {
    flexDirection: "row",
    marginBottom: 7,
  },
  col: {
    width: "50%",
  },
  fieldLabel: {
    fontSize: 9,
    color: "#6b7280",
  },
  fieldValue: {
    fontSize: 11,
    fontFamily: "Helvetica-Bold",
    color: "#1f2937",
    marginTop: 2,
  },
  footer: {
    position: "absolute",
    bottom: 30,
    left: 40,
    right: 40,
    borderTop: "1px solid #e5e7eb",
    paddingTop: 10,
    fontSize: 8,
    color: "#9ca3af",
    textAlign: "center",
  },
});

// Le chemin seul ne suffit pas de façon fiable avec @react-pdf/renderer —
// on charge le fichier en mémoire (Buffer) une seule fois au démarrage du module.
const LOGO_PATH = path.join(process.cwd(), "public", "logos", "logo-mdp.png");
const logoExiste = fs.existsSync(LOGO_PATH);
const logoBuffer = logoExiste ? fs.readFileSync(LOGO_PATH) : null;

if (!logoExiste) {
  console.warn("⚠️ Logo PDF introuvable au chemin :", LOGO_PATH);
}

interface ConfirmationProps {
  eleve: Eleve;
  campagne: Campagne;
  paiement: Paiement | null;
  dateGeneration: Date;
}

export function ConfirmationInscription({
  eleve,
  campagne,
  paiement,
  dateGeneration,
}: ConfirmationProps) {
  return (
    <Document
      title={`Confirmation d'inscription - ${eleve.numeroMdp}`}
      author="Communauté Major"
    >
      <Page size="A4" style={styles.page}>
        {/* En-tête avec logo */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            {logoBuffer && <Image style={styles.logo} src={logoBuffer} />}
            <View>
              <Text style={styles.headerTitle}>Communauté Major</Text>
              <Text style={styles.headerSubtitle}>
                Confirmation d&apos;inscription — {campagne.nom}
              </Text>
            </View>
          </View>
          <View style={styles.numeroMdpBox}>
            <Text style={styles.numeroMdpLabel}>Numéro Communauté</Text>
            <Text style={styles.numeroMdpValue}>{eleve.numeroMdp}</Text>
          </View>
        </View>

        {/* Bandeau de validation */}
        <View style={styles.banner}>
          <Text style={styles.bannerText}>
            Fiche d&apos;inscription communauté Major
          </Text>
        </View>

        {/* Identité */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Identité de l&apos;élève</Text>
          <View style={styles.row}>
            <View style={styles.col}>
              <Text style={styles.fieldLabel}>Nom et prénoms</Text>
              <Text style={styles.fieldValue}>
                {eleve.nom} {eleve.prenoms}
              </Text>
            </View>
            <View style={styles.col}>
              <Text style={styles.fieldLabel}>Matricule scolaire</Text>
              <Text style={styles.fieldValue}>{eleve.matricule}</Text>
            </View>
          </View>
          <View style={styles.row}>
            <View style={styles.col}>
              <Text style={styles.fieldLabel}>Date de naissance</Text>
              <Text style={styles.fieldValue}>
                {new Date(eleve.dateNaissance).toLocaleDateString("fr-FR")}
              </Text>
            </View>
            <View style={styles.col}>
              <Text style={styles.fieldLabel}>Sexe</Text>
              <Text style={styles.fieldValue}>
                {eleve.sexe === "M" ? "Masculin" : "Féminin"}
              </Text>
            </View>
          </View>
        </View>

        {/* Scolarité */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Scolarité</Text>
          <View style={styles.row}>
            <View style={styles.col}>
              <Text style={styles.fieldLabel}>Établissement</Text>
              <Text style={styles.fieldValue}>{eleve.etablissement}</Text>
            </View>
            <View style={styles.col}>
              <Text style={styles.fieldLabel}>Série</Text>
              <Text style={styles.fieldValue}>{eleve.serie}</Text>
            </View>
          </View>
          <View style={styles.row}>
            <View style={styles.col}>
              <Text style={styles.fieldLabel}>Ville / Commune</Text>
              <Text style={styles.fieldValue}>{eleve.ville}</Text>
            </View>
            <View style={styles.col}>
              <Text style={styles.fieldLabel}>Campagne</Text>
              <Text style={styles.fieldValue}>
                {campagne.nom} ({campagne.anneeScolaire})
              </Text>
            </View>
          </View>
        </View>

        {/* Contact */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Contact</Text>
          <View style={styles.row}>
            <View style={styles.col}>
              <Text style={styles.fieldLabel}>Téléphone</Text>
              <Text style={styles.fieldValue}>{eleve.telephone}</Text>
            </View>
            <View style={styles.col}>
              <Text style={styles.fieldLabel}>Email</Text>
              <Text style={styles.fieldValue}>{eleve.email || "—"}</Text>
            </View>
          </View>
          <View style={styles.row}>
            <View style={styles.col}>
              <Text style={styles.fieldLabel}>Tuteur / Parent</Text>
              <Text style={styles.fieldValue}>{eleve.tuteurNom}</Text>
            </View>
            <View style={styles.col}>
              <Text style={styles.fieldLabel}>Téléphone tuteur</Text>
              <Text style={styles.fieldValue}>{eleve.tuteurTelephone}</Text>
            </View>
          </View>
        </View>

        {/* Paiement */}
        {paiement && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Paiement</Text>
            <View style={styles.row}>
              <View style={styles.col}>
                <Text style={styles.fieldLabel}>Montant réglé</Text>
                <Text style={styles.fieldValue}>
                  {Number(paiement.montant).toLocaleString("fr-FR")} FCFA
                </Text>
              </View>
              <View style={styles.col}>
                <Text style={styles.fieldLabel}>Opérateur</Text>
                <Text style={styles.fieldValue}>{paiement.operateur}</Text>
              </View>
            </View>
            <View style={styles.row}>
              <View style={styles.col}>
                <Text style={styles.fieldLabel}>Référence de transaction</Text>
                <Text style={styles.fieldValue}>
                  {paiement.referenceDeclaree}
                </Text>
              </View>
              <View style={styles.col}>
                <Text style={styles.fieldLabel}>Date de validation</Text>
                <Text style={styles.fieldValue}>
                  {paiement.dateValidation
                    ? new Date(paiement.dateValidation).toLocaleDateString("fr-FR")
                    : "—"}
                </Text>
              </View>
            </View>
          </View>
        )}

        {/* Pied de page */}
        <View style={styles.footer} fixed>
          <Text>
            Document généré automatiquement le{" "}
            {dateGeneration.toLocaleDateString("fr-FR")} à{" "}
            {dateGeneration.toLocaleTimeString("fr-FR")} — Communauté Major © {new Date().getFullYear()}
          </Text>
          <Text>
            Ce document fait foi de l&apos;inscription validée sous le numéro {eleve.numeroMdp}
          </Text>
        </View>
      </Page>
    </Document>
  );
}