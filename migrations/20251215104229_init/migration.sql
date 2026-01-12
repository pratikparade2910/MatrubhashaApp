/*
  Warnings:

  - The primary key for the `marksheet` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The primary key for the `paymentproof` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The primary key for the `test` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The primary key for the `testapplication` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The primary key for the `topstudent` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The primary key for the `user` table will be changed. If it partially fails, the table could be left without primary key constraint.

*/
-- DropForeignKey
ALTER TABLE `marksheet` DROP FOREIGN KEY `MarkSheet_testId_fkey`;

-- DropForeignKey
ALTER TABLE `marksheet` DROP FOREIGN KEY `MarkSheet_userId_fkey`;

-- DropForeignKey
ALTER TABLE `marksheet` DROP FOREIGN KEY `MarkSheet_verifiedByAdmin_fkey`;

-- DropForeignKey
ALTER TABLE `paymentproof` DROP FOREIGN KEY `PaymentProof_reviewedByAdmin_fkey`;

-- DropForeignKey
ALTER TABLE `paymentproof` DROP FOREIGN KEY `PaymentProof_testId_fkey`;

-- DropForeignKey
ALTER TABLE `paymentproof` DROP FOREIGN KEY `PaymentProof_userId_fkey`;

-- DropForeignKey
ALTER TABLE `test` DROP FOREIGN KEY `Test_createdBy_fkey`;

-- DropForeignKey
ALTER TABLE `testapplication` DROP FOREIGN KEY `TestApplication_testId_fkey`;

-- DropForeignKey
ALTER TABLE `testapplication` DROP FOREIGN KEY `TestApplication_userId_fkey`;

-- DropForeignKey
ALTER TABLE `topstudent` DROP FOREIGN KEY `TopStudent_testId_fkey`;

-- DropForeignKey
ALTER TABLE `topstudent` DROP FOREIGN KEY `TopStudent_userId_fkey`;

-- DropIndex
DROP INDEX `MarkSheet_testId_fkey` ON `marksheet`;

-- DropIndex
DROP INDEX `MarkSheet_userId_fkey` ON `marksheet`;

-- DropIndex
DROP INDEX `MarkSheet_verifiedByAdmin_fkey` ON `marksheet`;

-- DropIndex
DROP INDEX `PaymentProof_reviewedByAdmin_fkey` ON `paymentproof`;

-- DropIndex
DROP INDEX `PaymentProof_testId_fkey` ON `paymentproof`;

-- DropIndex
DROP INDEX `PaymentProof_userId_fkey` ON `paymentproof`;

-- DropIndex
DROP INDEX `Test_createdBy_fkey` ON `test`;

-- DropIndex
DROP INDEX `TestApplication_testId_fkey` ON `testapplication`;

-- DropIndex
DROP INDEX `TopStudent_userId_fkey` ON `topstudent`;

-- AlterTable
ALTER TABLE `marksheet` DROP PRIMARY KEY,
    MODIFY `id` VARCHAR(191) NOT NULL,
    MODIFY `userId` VARCHAR(191) NOT NULL,
    MODIFY `testId` VARCHAR(191) NOT NULL,
    MODIFY `verifiedByAdmin` VARCHAR(191) NULL,
    ADD PRIMARY KEY (`id`);

-- AlterTable
ALTER TABLE `paymentproof` DROP PRIMARY KEY,
    MODIFY `id` VARCHAR(191) NOT NULL,
    MODIFY `userId` VARCHAR(191) NOT NULL,
    MODIFY `testId` VARCHAR(191) NOT NULL,
    MODIFY `reviewedByAdmin` VARCHAR(191) NULL,
    ADD PRIMARY KEY (`id`);

-- AlterTable
ALTER TABLE `test` DROP PRIMARY KEY,
    ADD COLUMN `link` VARCHAR(191) NULL,
    MODIFY `id` VARCHAR(191) NOT NULL,
    MODIFY `createdBy` VARCHAR(191) NOT NULL,
    ADD PRIMARY KEY (`id`);

-- AlterTable
ALTER TABLE `testapplication` DROP PRIMARY KEY,
    MODIFY `id` VARCHAR(191) NOT NULL,
    MODIFY `userId` VARCHAR(191) NOT NULL,
    MODIFY `testId` VARCHAR(191) NOT NULL,
    ADD PRIMARY KEY (`id`);

-- AlterTable
ALTER TABLE `topstudent` DROP PRIMARY KEY,
    MODIFY `id` VARCHAR(191) NOT NULL,
    MODIFY `testId` VARCHAR(191) NOT NULL,
    MODIFY `userId` VARCHAR(191) NOT NULL,
    ADD PRIMARY KEY (`id`);

-- AlterTable
ALTER TABLE `user` DROP PRIMARY KEY,
    MODIFY `id` VARCHAR(191) NOT NULL,
    ADD PRIMARY KEY (`id`);

-- AddForeignKey
ALTER TABLE `Test` ADD CONSTRAINT `Test_createdBy_fkey` FOREIGN KEY (`createdBy`) REFERENCES `User`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `TestApplication` ADD CONSTRAINT `TestApplication_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `User`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `TestApplication` ADD CONSTRAINT `TestApplication_testId_fkey` FOREIGN KEY (`testId`) REFERENCES `Test`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `PaymentProof` ADD CONSTRAINT `PaymentProof_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `User`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `PaymentProof` ADD CONSTRAINT `PaymentProof_reviewedByAdmin_fkey` FOREIGN KEY (`reviewedByAdmin`) REFERENCES `User`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `PaymentProof` ADD CONSTRAINT `PaymentProof_testId_fkey` FOREIGN KEY (`testId`) REFERENCES `Test`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `MarkSheet` ADD CONSTRAINT `MarkSheet_verifiedByAdmin_fkey` FOREIGN KEY (`verifiedByAdmin`) REFERENCES `User`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `MarkSheet` ADD CONSTRAINT `MarkSheet_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `User`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `MarkSheet` ADD CONSTRAINT `MarkSheet_testId_fkey` FOREIGN KEY (`testId`) REFERENCES `Test`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `TopStudent` ADD CONSTRAINT `TopStudent_testId_fkey` FOREIGN KEY (`testId`) REFERENCES `Test`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `TopStudent` ADD CONSTRAINT `TopStudent_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `User`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
