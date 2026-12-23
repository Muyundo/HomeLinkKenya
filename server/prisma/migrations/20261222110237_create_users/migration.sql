-- CreateTable
CREATE TABLE `users` (
    `id` CHAR(36) NOT NULL,
    `phone` VARCHAR(16) NOT NULL,
    `email` VARCHAR(254) NULL,
    `password_hash` VARCHAR(255) NOT NULL,
    `first_name` VARCHAR(80) NOT NULL,
    `last_name` VARCHAR(80) NOT NULL,
    `primary_role` ENUM('CUSTOMER', 'CLEANER', 'ADMIN') NOT NULL DEFAULT 'CUSTOMER',
    `status` ENUM('ACTIVE', 'SUSPENDED', 'DEACTIVATED') NOT NULL DEFAULT 'ACTIVE',
    `phone_verified_at` DATETIME(3) NULL,
    `email_verified_at` DATETIME(3) NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,

    UNIQUE INDEX `users_phone_key`(`phone`),
    UNIQUE INDEX `users_email_key`(`email`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;


-- ─── Hand-written constraints (not expressible in the Prisma schema) ─────────
-- Safety net behind application validation. Kenya-specific phone rules stay
-- in application code (src/utils/phone.ts); the database only enforces the
-- general E.164 shape.

ALTER TABLE `users`
    ADD CONSTRAINT `users_phone_e164_chk`
        CHECK (`phone` REGEXP '^[+][1-9][0-9]{7,14}$'),
    ADD CONSTRAINT `users_email_not_blank_chk`
        CHECK (`email` IS NULL OR CHAR_LENGTH(TRIM(`email`)) > 0),
    ADD CONSTRAINT `users_first_name_not_blank_chk`
        CHECK (CHAR_LENGTH(TRIM(`first_name`)) > 0),
    ADD CONSTRAINT `users_last_name_not_blank_chk`
        CHECK (CHAR_LENGTH(TRIM(`last_name`)) > 0),
    -- bcrypt ($2b$..., 60 chars) and Argon2id ($argon2id$..., ~97 chars) hashes
    -- both start with '$'; a plaintext password stored by mistake almost never would.
    ADD CONSTRAINT `users_password_hash_format_chk`
        CHECK (`password_hash` LIKE '$%' AND CHAR_LENGTH(`password_hash`) >= 60);
