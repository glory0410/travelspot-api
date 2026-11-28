CREATE DATABASE IF NOT EXISTS travelspot_db;
USE travelspot_db;

CREATE TABLE `users` (
  `user_id` int(11) NOT NULL AUTO_INCREMENT,
  `full_name` varchar(100) NOT NULL,
  `email` varchar(150) NOT NULL,
  `password` varchar(255) NOT NULL,
  `user_role` enum('Tourist','Admin') NOT NULL DEFAULT 'Tourist',
  `created_at` datetime(6) NOT NULL DEFAULT current_timestamp(6),
  `updated_at` datetime(6) NOT NULL DEFAULT current_timestamp(6) ON UPDATE current_timestamp(6),
  PRIMARY KEY (`user_id`),
  UNIQUE KEY `IDX_97672ac88f789774dd47f7c8be` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
CREATE TABLE `categories` (
  `category_id` int(11) NOT NULL AUTO_INCREMENT,
  `category_name` varchar(100) NOT NULL,
  `category_description` text DEFAULT NULL,
  PRIMARY KEY (`category_id`),
  UNIQUE KEY `IDX_872bff57db2b6fe48c0913d8da` (`category_name`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
CREATE TABLE `destinations` (
  `destination_id` int(11) NOT NULL AUTO_INCREMENT,
  `destination_name` varchar(150) NOT NULL,
  `description` text NOT NULL,
  `address` varchar(255) NOT NULL,
  `latitude` decimal(9,6) NOT NULL,
  `longitude` decimal(9,6) NOT NULL,
  `category_id` int(11) NOT NULL,
  `user_id` int(11) DEFAULT NULL,
  `created_at` datetime(6) NOT NULL DEFAULT current_timestamp(6),
  PRIMARY KEY (`destination_id`),
  KEY `IDX_2ce6e8dba511e1a4f2c40fc5d1` (`destination_name`),
  KEY `FK_f1ec48caaeffc065013d0306e04` (`category_id`),
  KEY `FK_e4d8691158644ff77447b1eb654` (`user_id`),
  CONSTRAINT `FK_e4d8691158644ff77447b1eb654` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`) ON DELETE SET NULL ON UPDATE NO ACTION,
  CONSTRAINT `FK_f1ec48caaeffc065013d0306e04` FOREIGN KEY (`category_id`) REFERENCES `categories` (`category_id`) ON UPDATE NO ACTION
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
CREATE TABLE `reviews` (
  `review_id` int(11) NOT NULL AUTO_INCREMENT,
  `user_id` int(11) NOT NULL,
  `destination_id` int(11) NOT NULL,
  `rating` tinyint(3) unsigned NOT NULL,
  `comment` text DEFAULT NULL,
  `review_date` datetime(6) NOT NULL DEFAULT current_timestamp(6),
  PRIMARY KEY (`review_id`),
  KEY `FK_728447781a30bc3fcfe5c2f1cdf` (`user_id`),
  KEY `FK_b562c932fa2dd45cb52bd0a2084` (`destination_id`),
  CONSTRAINT `FK_728447781a30bc3fcfe5c2f1cdf` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`) ON DELETE CASCADE ON UPDATE NO ACTION,
  CONSTRAINT `FK_b562c932fa2dd45cb52bd0a2084` FOREIGN KEY (`destination_id`) REFERENCES `destinations` (`destination_id`) ON DELETE CASCADE ON UPDATE NO ACTION
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
CREATE TABLE `favorites` (
  `favorite_id` int(11) NOT NULL AUTO_INCREMENT,
  `user_id` int(11) NOT NULL,
  `destination_id` int(11) NOT NULL,
  `date_added` datetime(6) NOT NULL DEFAULT current_timestamp(6),
  PRIMARY KEY (`favorite_id`),
  UNIQUE KEY `uq_favorites_user_destination` (`user_id`,`destination_id`),
  KEY `FK_4ffedaad5dbaaf1c5ebf11e35a2` (`destination_id`),
  CONSTRAINT `FK_35a6b05ee3b624d0de01ee50593` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`) ON DELETE CASCADE ON UPDATE NO ACTION,
  CONSTRAINT `FK_4ffedaad5dbaaf1c5ebf11e35a2` FOREIGN KEY (`destination_id`) REFERENCES `destinations` (`destination_id`) ON DELETE CASCADE ON UPDATE NO ACTION
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
