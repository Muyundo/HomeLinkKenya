-- CreateTable
CREATE TABLE `cleaner_profiles` (
    `id` CHAR(36) NOT NULL,
    `user_id` CHAR(36) NOT NULL,
    `bio` TEXT NULL,
    `years_experience` SMALLINT NULL,
    `photo_url` VARCHAR(500) NULL,
    `verification_status` ENUM('PENDING', 'APPROVED', 'REJECTED', 'SUSPENDED') NOT NULL DEFAULT 'PENDING',
    `is_available_now` BOOLEAN NOT NULL DEFAULT false,
    `available_now_until` DATETIME(3) NULL,
    `rating_average` DECIMAL(3, 2) NULL,
    `rating_count` INTEGER NOT NULL DEFAULT 0,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,

    UNIQUE INDEX `cleaner_profiles_user_id_key`(`user_id`),
    INDEX `cleaner_profiles_verification_available_idx`(`verification_status`, `is_available_now`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `cleaner_profiles` ADD CONSTRAINT `cleaner_profiles_user_id_fkey` FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE RESTRICT ON UPDATE RESTRICT;


-- ─── Hand-written constraints (not expressible in the Prisma schema) ─────────
-- MySQL CHECK constraints cannot call NOW(), so "available_now_until is in the
-- future" is enforced in application code; the database guarantees it is set.

ALTER TABLE `cleaner_profiles`
    ADD CONSTRAINT `cleaner_profiles_years_experience_chk`
        CHECK (`years_experience` IS NULL OR `years_experience` BETWEEN 0 AND 80),
    ADD CONSTRAINT `cleaner_profiles_rating_average_chk`
        CHECK (`rating_average` IS NULL OR `rating_average` BETWEEN 0 AND 5),
    ADD CONSTRAINT `cleaner_profiles_rating_count_chk`
        CHECK (`rating_count` >= 0),
    -- No average without reviews, and no reviews without an average.
    ADD CONSTRAINT `cleaner_profiles_rating_consistency_chk`
        CHECK ((`rating_count` = 0) = (`rating_average` IS NULL)),
    -- An active "available now" switch must carry an expiry time.
    ADD CONSTRAINT `cleaner_profiles_available_now_chk`
        CHECK (`is_available_now` = FALSE OR `available_now_until` IS NOT NULL);
