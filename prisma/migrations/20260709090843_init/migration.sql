-- CreateTable
CREATE TABLE `campagnes` (
    `id` VARCHAR(191) NOT NULL,
    `nom` VARCHAR(191) NOT NULL,
    `anneeScolaire` VARCHAR(191) NOT NULL,
    `active` BOOLEAN NOT NULL DEFAULT true,
    `dateDebut` DATETIME(3) NOT NULL,
    `dateFin` DATETIME(3) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,
    `dernierNumero` INTEGER NOT NULL DEFAULT 0,

    UNIQUE INDEX `campagnes_anneeScolaire_key`(`anneeScolaire`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `eleves` (
    `id` VARCHAR(191) NOT NULL,
    `numeroMdp` VARCHAR(191) NOT NULL,
    `matricule` VARCHAR(191) NOT NULL,
    `nom` VARCHAR(191) NOT NULL,
    `prenoms` VARCHAR(191) NOT NULL,
    `dateNaissance` DATETIME(3) NOT NULL,
    `sexe` ENUM('M', 'F') NOT NULL,
    `etablissement` VARCHAR(191) NOT NULL,
    `ville` VARCHAR(191) NOT NULL,
    `serie` VARCHAR(191) NOT NULL,
    `pays` VARCHAR(191) NOT NULL,
    `telephone` VARCHAR(191) NOT NULL,
    `email` VARCHAR(191) NULL,
    `tuteurNom` VARCHAR(191) NOT NULL,
    `tuteurTelephone` VARCHAR(191) NOT NULL,
    `statut` ENUM('BROUILLON', 'EN_ATTENTE_PAIEMENT', 'EN_ATTENTE_VALIDATION', 'VALIDE', 'REFUSE', 'ANNULE') NOT NULL DEFAULT 'BROUILLON',
    `campagneId` VARCHAR(191) NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `eleves_numeroMdp_key`(`numeroMdp`),
    INDEX `eleves_statut_idx`(`statut`),
    INDEX `eleves_numeroMdp_idx`(`numeroMdp`),
    UNIQUE INDEX `eleves_matricule_campagneId_key`(`matricule`, `campagneId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `paiements` (
    `id` VARCHAR(191) NOT NULL,
    `eleveId` VARCHAR(191) NOT NULL,
    `operateur` ENUM('ORANGE_MONEY', 'MTN_MONEY', 'MOOV_MONEY', 'WAVE') NOT NULL,
    `montant` DECIMAL(10, 2) NOT NULL,
    `referenceDeclaree` VARCHAR(191) NOT NULL,
    `numeroEnvoyeur` VARCHAR(191) NOT NULL,
    `preuveUrl` VARCHAR(191) NULL,
    `statut` ENUM('DECLARE', 'EN_ATTENTE_VALIDATION', 'VALIDE', 'REFUSE') NOT NULL DEFAULT 'DECLARE',
    `validePar` VARCHAR(191) NULL,
    `dateValidation` DATETIME(3) NULL,
    `commentaire` VARCHAR(191) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `paiements_statut_idx`(`statut`),
    INDEX `paiements_eleveId_idx`(`eleveId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `administrateurs` (
    `id` VARCHAR(191) NOT NULL,
    `nom` VARCHAR(191) NOT NULL,
    `email` VARCHAR(191) NOT NULL,
    `motDePasse` VARCHAR(191) NOT NULL,
    `role` ENUM('SUPER_ADMIN', 'OPERATEUR') NOT NULL DEFAULT 'OPERATEUR',
    `actif` BOOLEAN NOT NULL DEFAULT true,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `administrateurs_email_key`(`email`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `journal_audit` (
    `id` VARCHAR(191) NOT NULL,
    `action` VARCHAR(191) NOT NULL,
    `details` TEXT NULL,
    `adminId` VARCHAR(191) NULL,
    `eleveId` VARCHAR(191) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    INDEX `journal_audit_createdAt_idx`(`createdAt`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `eleves` ADD CONSTRAINT `eleves_campagneId_fkey` FOREIGN KEY (`campagneId`) REFERENCES `campagnes`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `paiements` ADD CONSTRAINT `paiements_eleveId_fkey` FOREIGN KEY (`eleveId`) REFERENCES `eleves`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `journal_audit` ADD CONSTRAINT `journal_audit_adminId_fkey` FOREIGN KEY (`adminId`) REFERENCES `administrateurs`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `journal_audit` ADD CONSTRAINT `journal_audit_eleveId_fkey` FOREIGN KEY (`eleveId`) REFERENCES `eleves`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;
