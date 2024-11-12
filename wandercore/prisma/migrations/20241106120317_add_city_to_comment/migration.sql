/*
  Warnings:

  - Added the required column `cityId` to the `Comment` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `Comment` ADD COLUMN `cityId` VARCHAR(191) NOT NULL;

-- CreateIndex
CREATE INDEX `Comment_cityId_idx` ON `Comment`(`cityId`);

-- AddForeignKey
ALTER TABLE `Comment` ADD CONSTRAINT `Comment_cityId_fkey` FOREIGN KEY (`cityId`) REFERENCES `City`(`name`) ON DELETE CASCADE ON UPDATE CASCADE;
