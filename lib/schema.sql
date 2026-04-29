-- CWS Database Schema
-- This is the MySQL schema for the CWS (Community Water System) database

-- CreateTable
CREATE TABLE `account` (
    `id` BIGINT NOT NULL AUTO_INCREMENT,
    `number` VARCHAR(8) NOT NULL,
    `address_id` INTEGER NOT NULL,
    `purok` INTEGER NOT NULL,
    `status` VARCHAR(45) NOT NULL,
    `customer_id` BIGINT NOT NULL,
    `account_type` VARCHAR(45) NULL,
    `account_standing_balance` DECIMAL(9, 2) NOT NULL DEFAULT 0.00,
    `status_updated` BIT(1) NOT NULL,

    UNIQUE INDEX `number UNIQUE`(`number`),
    INDEX `accountAddress_idx`(`address_id`),
    INDEX `customer_idx`(`customer_id`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `address` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `brgy` VARCHAR(45) NOT NULL,
    `location_code` INTEGER NOT NULL,
    `account_prefix` VARCHAR(2) NOT NULL,
    `accounts_count` INTEGER NOT NULL,
    `due_day` INTEGER NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `customer` (
    `id` BIGINT NOT NULL AUTO_INCREMENT,
    `first_name` VARCHAR(45) NOT NULL,
    `lastname` VARCHAR(100) NOT NULL,
    `middle_name` VARCHAR(45) NOT NULL,
    `gender` CHAR(1) NOT NULL,
    `contact_number` VARCHAR(50) NULL,
    `family_members_count` INTEGER NOT NULL,
    `occupation` VARCHAR(45) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `device` (
    `id` BIGINT NOT NULL AUTO_INCREMENT,
    `owner_id` BIGINT NOT NULL,
    `meter_code` VARCHAR(45) NOT NULL,
    `brand` VARCHAR(45) NOT NULL,
    `active` BIT(1) NOT NULL,
    `last_reading` INTEGER NOT NULL,
    `start_date` DATE NULL,
    `end_date` DATE NULL,

    INDEX `owner_idx`(`owner_id`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `expense` (
    `id` BIGINT NOT NULL AUTO_INCREMENT,
    `type` INTEGER NOT NULL,
    `schedule_id` BIGINT NOT NULL,
    `amount` DECIMAL(9, 2) NOT NULL,
    `creation_time` DATETIME(0) NOT NULL,
    `created_by_user` VARCHAR(45) NOT NULL,
    `modified_by_user` VARCHAR(45) NOT NULL,
    `modification_time` DATETIME(0) NOT NULL,
    `version` BIGINT NOT NULL,

    INDEX `schedule_id`(`schedule_id`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `invoice` (
    `id` BIGINT NOT NULL AUTO_INCREMENT,
    `account_id` BIGINT NOT NULL,
    `reading_id` BIGINT NOT NULL,
    `gross_charge` DECIMAL(9, 2) NULL,
    `net_charge` DECIMAL(9, 2) NOT NULL,
    `remaining_total` DECIMAL(9, 2) NOT NULL,
    `status` VARCHAR(16) NOT NULL,
    `schedule_id` BIGINT NOT NULL,
    `basic` DECIMAL(9, 2) NOT NULL,
    `discount` DECIMAL(9, 2) NOT NULL,
    `dep_fund` DECIMAL(9, 2) NOT NULL,
    `sys_loss` DECIMAL(9, 2) NOT NULL,
    `arrears` DECIMAL(9, 2) NOT NULL,
    `penalty` DECIMAL(9, 2) NOT NULL,
    `others` DECIMAL(9, 2) NOT NULL,
    `due_date` DATE NOT NULL,

    INDEX `account_idx`(`account_id`),
    INDEX `invoice_schedule_idx`(`schedule_id`),
    INDEX `reading_idx`(`reading_id`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `meter_reading` (
    `id` BIGINT NOT NULL AUTO_INCREMENT,
    `account_id` BIGINT NOT NULL,
    `reading_value` INTEGER NOT NULL,
    `consumption` INTEGER NOT NULL,
    `schedule_id` BIGINT NOT NULL,
    `creation_time` DATETIME(0) NOT NULL,
    `created_by_user` VARCHAR(45) NOT NULL,
    `modification_time` DATETIME(0) NOT NULL,
    `modified_by_user` VARCHAR(45) NOT NULL,
    `version` BIGINT NOT NULL,

    INDEX `account_idx`(`account_id`),
    INDEX `reading_schedule_idx`(`schedule_id`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `modified_expense` (
    `id` BIGINT NOT NULL AUTO_INCREMENT,
    `expense_id` BIGINT NOT NULL,
    `schedule_id` BIGINT NOT NULL,
    `type` INTEGER NOT NULL,
    `amount` DECIMAL(9, 2) NOT NULL,
    `creation_time` DATETIME(0) NOT NULL,
    `created_by_user` VARCHAR(45) NOT NULL,

    INDEX `expense_id`(`expense_id`),
    INDEX `schedule_id`(`schedule_id`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `modified_reading` (
    `id` BIGINT NOT NULL AUTO_INCREMENT,
    `reading_id` BIGINT NOT NULL,
    `schedule_id` BIGINT NOT NULL,
    `consumption` INTEGER NOT NULL,
    `reading_value` INTEGER NOT NULL,
    `creation_time` DATETIME(0) NOT NULL,
    `created_by_user` VARCHAR(45) NOT NULL,

    INDEX `reading_orig_idx`(`reading_id`),
    INDEX `reading_orig_schedule_idx`(`schedule_id`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `payment` (
    `id` BIGINT NOT NULL AUTO_INCREMENT,
    `account_id` BIGINT NOT NULL,
    `invoice_id` BIGINT NOT NULL,
    `schedule_id` BIGINT NOT NULL,
    `date` DATE NOT NULL,
    `amount_paid` DECIMAL(9, 2) NOT NULL,
    `invoice_total` DECIMAL(9, 2) NOT NULL,
    `or_number` VARCHAR(20) NOT NULL,
    `creation_time` DATETIME(0) NOT NULL,
    `created_by_user` VARCHAR(45) NOT NULL,
    `modified_by_user` VARCHAR(45) NOT NULL,
    `version` BIGINT NOT NULL,
    `modification_time` DATETIME(0) NOT NULL,

    INDEX `account_payment`(`account_id`),
    INDEX `invoice_payment`(`invoice_id`),
    INDEX `payment_schedule`(`schedule_id`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `role` (
    `id` BIGINT NOT NULL AUTO_INCREMENT,
    `role_name` VARCHAR(255) NOT NULL,
    `description` VARCHAR(45) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `schedule` (
    `id` BIGINT NOT NULL AUTO_INCREMENT,
    `month` INTEGER NOT NULL,
    `year` INTEGER NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `settings` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `system_loss_rate` DOUBLE NOT NULL,
    `depreciation_fund_rate` DOUBLE NOT NULL,
    `pes` DOUBLE NOT NULL,
    `basic_rate` DOUBLE NOT NULL,
    `min_system_loss` DOUBLE NOT NULL,
    `min_depreciation_fund` DOUBLE NOT NULL,
    `min_basic` DOUBLE NOT NULL,
    `penalty` DOUBLE NOT NULL,
    `debts_allowed` INTEGER NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `tax` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `code` VARCHAR(45) NOT NULL,
    `description` VARCHAR(255) NOT NULL,
    `value` DECIMAL(9, 2) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `user` (
    `id` BIGINT NOT NULL AUTO_INCREMENT,
    `full_name` VARCHAR(45) NOT NULL,
    `username` VARCHAR(16) NOT NULL,
    `password` VARCHAR(100) NOT NULL,
    `type` VARCHAR(45) NOT NULL,
    `status` VARCHAR(45) NOT NULL,
    `creation_time` DATETIME(0) NOT NULL,
    `modification_time` DATETIME(0) NOT NULL,
    `created_by_user` VARCHAR(45) NOT NULL,
    `modified_by_user` VARCHAR(45) NOT NULL,
    `version` BIGINT NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `usersandroles` (
    `user_id` BIGINT NOT NULL,
    `role_id` BIGINT NOT NULL,

    INDEX `role_idx`(`role_id`),
    INDEX `user_idx`(`user_id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `account` ADD CONSTRAINT `accountAddress` FOREIGN KEY (`address_id`) REFERENCES `address`(`id`) ON DELETE NO ACTION ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `account` ADD CONSTRAINT `customer` FOREIGN KEY (`customer_id`) REFERENCES `customer`(`id`) ON DELETE NO ACTION ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `device` ADD CONSTRAINT `owner` FOREIGN KEY (`owner_id`) REFERENCES `account`(`id`) ON DELETE NO ACTION ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `expense` ADD CONSTRAINT `expense_schedule` FOREIGN KEY (`schedule_id`) REFERENCES `schedule`(`id`) ON DELETE NO ACTION ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `invoice` ADD CONSTRAINT `account_invoice` FOREIGN KEY (`account_id`) REFERENCES `account`(`id`) ON DELETE NO ACTION ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `invoice` ADD CONSTRAINT `invoice_schedule` FOREIGN KEY (`schedule_id`) REFERENCES `schedule`(`id`) ON DELETE NO ACTION ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `invoice` ADD CONSTRAINT `reading_invoice` FOREIGN KEY (`reading_id`) REFERENCES `meter_reading`(`id`) ON DELETE NO ACTION ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `meter_reading` ADD CONSTRAINT `account_meter_reading` FOREIGN KEY (`account_id`) REFERENCES `account`(`id`) ON DELETE NO ACTION ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `meter_reading` ADD CONSTRAINT `reading_schedule` FOREIGN KEY (`schedule_id`) REFERENCES `schedule`(`id`) ON DELETE NO ACTION ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `modified_expense` ADD CONSTRAINT `modifiedExpenseSched` FOREIGN KEY (`schedule_id`) REFERENCES `schedule`(`id`) ON DELETE NO ACTION ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `modified_expense` ADD CONSTRAINT `originalExpense` FOREIGN KEY (`expense_id`) REFERENCES `expense`(`id`) ON DELETE NO ACTION ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `modified_reading` ADD CONSTRAINT `reading_original` FOREIGN KEY (`reading_id`) REFERENCES `meter_reading`(`id`) ON DELETE NO ACTION ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `modified_reading` ADD CONSTRAINT `reading_original_shcedule` FOREIGN KEY (`schedule_id`) REFERENCES `schedule`(`id`) ON DELETE NO ACTION ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `payment` ADD CONSTRAINT `account_payment` FOREIGN KEY (`account_id`) REFERENCES `account`(`id`) ON DELETE NO ACTION ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `payment` ADD CONSTRAINT `invoice_payment` FOREIGN KEY (`invoice_id`) REFERENCES `invoice`(`id`) ON DELETE NO ACTION ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `payment` ADD CONSTRAINT `payment_schedule` FOREIGN KEY (`schedule_id`) REFERENCES `schedule`(`id`) ON DELETE NO ACTION ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `usersandroles` ADD CONSTRAINT `role` FOREIGN KEY (`role_id`) REFERENCES `role`(`id`) ON DELETE NO ACTION ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `usersandroles` ADD CONSTRAINT `user` FOREIGN KEY (`user_id`) REFERENCES `user`(`id`) ON DELETE NO ACTION ON UPDATE CASCADE;
