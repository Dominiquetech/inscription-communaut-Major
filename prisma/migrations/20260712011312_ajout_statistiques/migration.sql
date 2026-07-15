-- CreateTable
CREATE TABLE `statistiques` (
    `id` VARCHAR(191) NOT NULL,
    `compteurVisites` INTEGER NOT NULL DEFAULT 0,
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
