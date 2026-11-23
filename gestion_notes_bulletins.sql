-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Hôte : 127.0.0.1
-- Généré le : lun. 23 nov. 2026 à 21:52
-- Version du serveur : 10.4.32-MariaDB
-- Version de PHP : 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de données : `gestion_notes_bulletins`
--

-- --------------------------------------------------------

--
-- Structure de la table `cache`
--

CREATE TABLE `cache` (
  `key` varchar(255) NOT NULL,
  `value` mediumtext NOT NULL,
  `expiration` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Structure de la table `cache_locks`
--

CREATE TABLE `cache_locks` (
  `key` varchar(255) NOT NULL,
  `owner` varchar(255) NOT NULL,
  `expiration` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Structure de la table `etudiants`
--

CREATE TABLE `etudiants` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `nom` varchar(255) NOT NULL,
  `prenom` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `code_apogee` varchar(255) NOT NULL,
  `date_naissance` date DEFAULT NULL,
  `telephone` varchar(255) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  `filiere` varchar(255) DEFAULT NULL,
  `user_id` bigint(20) UNSIGNED DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `etudiants`
--

INSERT INTO `etudiants` (`id`, `nom`, `prenom`, `email`, `code_apogee`, `date_naissance`, `telephone`, `created_at`, `updated_at`, `filiere`, `user_id`) VALUES
(1, 'Alani', 'Sara', 'sara.test@gmail.com', 'AP001', '2009-11-04', '0600000011', NULL, '2026-11-21 11:04:01', 'ILTI', NULL),
(3, 'Bnani', 'Amal', 'amal.test@gmail.com', 'AP002', '2009-11-02', '0789000000', '2026-11-21 11:17:20', '2026-11-21 11:17:20', 'IL', NULL),
(6, 'HALAMI', 'Amina', 'amina@gmail.com', 'AP005', '2009-06-01', '078899972', '2026-11-21 14:38:57', '2026-11-21 14:38:57', 'IL', NULL),
(7, 'Radi', 'Amine', 'amine@gmail.com', 'AP023', '2007-02-02', '0622901345', '2026-11-21 17:03:41', '2026-11-21 21:39:49', 'IL', 8);

-- --------------------------------------------------------

--
-- Structure de la table `failed_jobs`
--

CREATE TABLE `failed_jobs` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `uuid` varchar(255) NOT NULL,
  `connection` text NOT NULL,
  `queue` text NOT NULL,
  `payload` longtext NOT NULL,
  `exception` longtext NOT NULL,
  `failed_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Structure de la table `jobs`
--

CREATE TABLE `jobs` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `queue` varchar(255) NOT NULL,
  `payload` longtext NOT NULL,
  `attempts` tinyint(3) UNSIGNED NOT NULL,
  `reserved_at` int(10) UNSIGNED DEFAULT NULL,
  `available_at` int(10) UNSIGNED NOT NULL,
  `created_at` int(10) UNSIGNED NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Structure de la table `job_batches`
--

CREATE TABLE `job_batches` (
  `id` varchar(255) NOT NULL,
  `name` varchar(255) NOT NULL,
  `total_jobs` int(11) NOT NULL,
  `pending_jobs` int(11) NOT NULL,
  `failed_jobs` int(11) NOT NULL,
  `failed_job_ids` longtext NOT NULL,
  `options` mediumtext DEFAULT NULL,
  `cancelled_at` int(11) DEFAULT NULL,
  `created_at` int(11) NOT NULL,
  `finished_at` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Structure de la table `migrations`
--

CREATE TABLE `migrations` (
  `id` int(10) UNSIGNED NOT NULL,
  `migration` varchar(255) NOT NULL,
  `batch` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `migrations`
--

INSERT INTO `migrations` (`id`, `migration`, `batch`) VALUES
(1, '0001_01_01_000000_create_users_table', 1),
(2, '0001_01_01_000001_create_cache_table', 1),
(3, '0001_01_01_000002_create_jobs_table', 1),
(4, '2026_11_13_213246_create_etudiants_table', 2),
(5, '2026_11_13_213830_create_modules_table', 3),
(6, '2026_11_13_214301_create_semestres_table', 4),
(7, '2026_11_13_214816_create_note_table', 5),
(8, '2026_11_19_200304_create_personal_access_tokens_table', 6),
(9, '2026_11_20_191140_add_role_to_users_table', 7),
(10, '2026_11_20_222352_add_filiere_to_etudiants_table', 8),
(11, '2026_11_21_115723_add_semestre_id_to_modules_table', 9),
(12, '2026_11_21_124525_ajouter_informations_a_semestres_table', 10),
(13, '2026_11_21_131454_ajouter_user_id_a_etudiants_table', 11),
(14, '2026_11_21_141620_create_notifications_table', 12),
(15, '2026_11_21_143330_ajouter_champs_a_notifications_table', 13),
(16, '2026_11_22_162711_add_user_id_to_notifications_table', 14);

-- --------------------------------------------------------

--
-- Structure de la table `modules`
--

CREATE TABLE `modules` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `nom` varchar(255) NOT NULL,
  `code` varchar(255) NOT NULL,
  `coefficient` int(11) NOT NULL DEFAULT 1,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  `semestre_id` bigint(20) UNSIGNED DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `modules`
--

INSERT INTO `modules` (`id`, `nom`, `code`, `coefficient`, `created_at`, `updated_at`, `semestre_id`) VALUES
(1, 'Programmation web dynamique', 'PWD', 1, NULL, '2026-11-22 13:46:03', 6),
(2, 'Java', 'JAVA', 1, NULL, '2026-11-22 13:52:30', 6),
(6, 'Compilation', 'CMPL', 1, '2026-11-22 13:55:43', '2026-11-22 13:55:55', 6),
(7, 'Englais', 'ENG', 1, '2026-11-22 13:56:42', '2026-11-22 13:56:42', 6);

-- --------------------------------------------------------

--
-- Structure de la table `notes`
--

CREATE TABLE `notes` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `etudiant_id` bigint(20) UNSIGNED NOT NULL,
  `module_id` bigint(20) UNSIGNED NOT NULL,
  `semestre_id` bigint(20) UNSIGNED NOT NULL,
  `note` decimal(4,2) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `notes`
--

INSERT INTO `notes` (`id`, `etudiant_id`, `module_id`, `semestre_id`, `note`, `created_at`, `updated_at`) VALUES
(3, 7, 1, 6, 15.00, '2026-11-21 23:38:40', '2026-11-22 17:26:43'),
(4, 7, 2, 6, 19.00, '2026-11-22 15:00:22', '2026-11-22 15:37:20'),
(5, 7, 6, 6, 16.00, '2026-11-22 15:01:07', '2026-11-22 15:37:27'),
(6, 7, 7, 6, 20.00, '2026-11-22 15:01:21', '2026-11-22 15:37:33');

-- --------------------------------------------------------

--
-- Structure de la table `notifications`
--

CREATE TABLE `notifications` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `user_id` bigint(20) UNSIGNED DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  `titre` varchar(255) NOT NULL,
  `message` text NOT NULL,
  `type` varchar(255) NOT NULL,
  `lu` tinyint(1) NOT NULL DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `notifications`
--

INSERT INTO `notifications` (`id`, `user_id`, `created_at`, `updated_at`, `titre`, `message`, `type`, `lu`) VALUES
(1, NULL, '2026-11-21 14:34:58', '2026-11-21 14:36:14', 'Nouvel étudiant ajouté', 'Un nouvel étudiant a été ajouté au système.', 'Étudiant', 1),
(2, NULL, '2026-11-21 14:38:57', '2026-11-21 23:12:04', 'Nouvel étudiant ajouté', 'L’étudiant Amina HALAMI a été ajouté.', 'Étudiant', 1),
(3, NULL, '2026-11-21 14:39:05', '2026-11-21 23:12:06', 'Étudiant supprimé', 'L’étudiant Amine mihmad a été supprimé.', 'Étudiant', 1),
(4, NULL, '2026-11-21 21:39:05', '2026-11-21 23:12:09', 'Nouvel étudiant ajouté', 'L’étudiant Etudiant Test a été ajouté.', 'Étudiant', 1),
(5, NULL, '2026-11-21 21:39:49', '2026-11-21 23:12:12', 'Étudiant modifié', 'Les informations de l’étudiant Amine Radi ont été modifiées.', 'Étudiant', 1),
(6, NULL, '2026-11-21 21:42:43', '2026-11-21 23:12:14', 'Étudiant supprimé', 'L’étudiant Etudiant Test a été supprimé.', 'Étudiant', 1),
(7, NULL, '2026-11-22 14:07:06', '2026-11-22 14:07:06', 'Étudiant supprimé', 'L’étudiant Ahmed Salmi a été supprimé.', 'Étudiant', 0),
(8, 8, '2026-11-22 17:26:43', '2026-11-22 17:26:43', 'Note modifiée', 'Une note a été modifiée dans votre espace étudiant.', 'note', 0),
(9, 8, '2026-11-22 17:26:43', '2026-11-22 17:26:43', 'Moyenne mise à jour', 'Votre moyenne du semestre a été actualisée.', 'moyenne', 0);

-- --------------------------------------------------------

--
-- Structure de la table `password_reset_tokens`
--

CREATE TABLE `password_reset_tokens` (
  `email` varchar(255) NOT NULL,
  `token` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Structure de la table `personal_access_tokens`
--

CREATE TABLE `personal_access_tokens` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `tokenable_type` varchar(255) NOT NULL,
  `tokenable_id` bigint(20) UNSIGNED NOT NULL,
  `name` text NOT NULL,
  `token` varchar(64) NOT NULL,
  `abilities` text DEFAULT NULL,
  `last_used_at` timestamp NULL DEFAULT NULL,
  `expires_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `personal_access_tokens`
--

INSERT INTO `personal_access_tokens` (`id`, `tokenable_type`, `tokenable_id`, `name`, `token`, `abilities`, `last_used_at`, `expires_at`, `created_at`, `updated_at`) VALUES
(1, 'App\\Models\\User', 1, 'auth_token', 'b24717adb36729187b3a8db99813e2465e3cdad6dfbfb70fdcacdb00445b9f9a', '[\"*\"]', NULL, NULL, '2026-11-20 20:58:29', '2026-11-20 20:58:29'),
(2, 'App\\Models\\User', 1, 'auth_token', 'b8db1cf8fad45df2cef159bd85b2dd9d0b4eb0fabfa000837473298c505a265a', '[\"*\"]', NULL, NULL, '2026-11-20 20:59:11', '2026-11-20 20:59:11'),
(4, 'App\\Models\\User', 1, 'auth_token', '784157257aebc7dae4b446ecf00884d519d08fb3a013fabd4b0c8a3b3ff99dac', '[\"*\"]', '2026-11-20 21:12:37', NULL, '2026-11-20 21:12:20', '2026-11-20 21:12:37'),
(5, 'App\\Models\\User', 3, 'auth_token', 'e37bace1a554a462c1f7afc5630eff5df9f5bb26536697cbbccba5abd4940b25', '[\"*\"]', NULL, NULL, '2026-11-20 21:14:05', '2026-11-20 21:14:05'),
(6, 'App\\Models\\User', 1, 'auth_token', '127ae9cbe26d3f80f83b73213126d5432092fb4bb99044b28f8c9fb85af8a0d3', '[\"*\"]', NULL, NULL, '2026-11-20 21:34:52', '2026-11-20 21:34:52'),
(13, 'App\\Models\\User', 1, 'auth_token', 'c0f93ddbb15909b95dd2f37493df3b79dbcbb2f82d9b5c8bbaa0d496e9c33490', '[\"*\"]', NULL, NULL, '2026-11-20 22:10:40', '2026-11-20 22:10:40'),
(14, 'App\\Models\\User', 1, 'auth_token', '7b36e669e248851bb6eb1deffd1a1374fc853975adefe287e2e104bff31bc547', '[\"*\"]', NULL, NULL, '2026-11-20 22:12:52', '2026-11-20 22:12:52'),
(15, 'App\\Models\\User', 1, 'auth_token', '25a6a568a51147012fe768d413c1bb894b3790448b5fe0dff1129ca2ac81787d', '[\"*\"]', NULL, NULL, '2026-11-20 22:18:22', '2026-11-20 22:18:22'),
(16, 'App\\Models\\User', 1, 'auth_token', '7692ab3ce913d7136b75a9e51821010f5b7c67d8b5ec1d34d63ca536d5007572', '[\"*\"]', NULL, NULL, '2026-11-20 22:19:42', '2026-11-20 22:19:42'),
(17, 'App\\Models\\User', 1, 'auth_token', '4b3f48ab052a520c9f999e4acf01c9c8771a026440b47dacf8ea365267a6edfd', '[\"*\"]', NULL, NULL, '2026-11-20 22:29:34', '2026-11-20 22:29:34'),
(18, 'App\\Models\\User', 1, 'auth_token', 'f0882d8370ebd498ebc73383221a3897426445bd26c336bfd1139f74d14dbedc', '[\"*\"]', NULL, NULL, '2026-11-20 22:41:31', '2026-11-20 22:41:31'),
(19, 'App\\Models\\User', 1, 'auth_token', '1e76bff46a965c47a6e953f5c53fc2fd697e6204dcdc8487bf27f8640e4d4ecd', '[\"*\"]', NULL, NULL, '2026-11-21 09:43:46', '2026-11-21 09:43:46'),
(20, 'App\\Models\\User', 1, 'auth_token', '98ce825db4e9fa8ed98d87adde9354f27fd1ce49e49a70416c61fd55ab97e5a4', '[\"*\"]', NULL, NULL, '2026-11-21 09:44:30', '2026-11-21 09:44:30'),
(21, 'App\\Models\\User', 1, 'auth_token', '78efbed626d71537244d4977820bc8cff0a98082a6f6d2385e0eedc7869c58f9', '[\"*\"]', NULL, NULL, '2026-11-21 10:05:45', '2026-11-21 10:05:45'),
(22, 'App\\Models\\User', 1, 'auth_token', '629eeab63e2a458f76a7b5ef3bcb5caf74af66ac937c9b2ab9227b5ae581f4c2', '[\"*\"]', NULL, NULL, '2026-11-21 10:05:46', '2026-11-21 10:05:46'),
(23, 'App\\Models\\User', 1, 'auth_token', 'b76b76fb264e8fcfe6548529a4e6fb90e015cf0fd113bc13bed0bc1c602185d5', '[\"*\"]', NULL, NULL, '2026-11-21 10:05:47', '2026-11-21 10:05:47'),
(24, 'App\\Models\\User', 1, 'auth_token', '0703b7b1cbea554f3b4734e40e52b6c82933cdc3809cb1ed207afdb64fb85247', '[\"*\"]', NULL, NULL, '2026-11-21 10:05:47', '2026-11-21 10:05:47'),
(25, 'App\\Models\\User', 1, 'auth_token', 'c2ac01e03f0dda35093410544eecc41993098b8fd3d105e006403b27f2d4929b', '[\"*\"]', NULL, NULL, '2026-11-21 10:05:48', '2026-11-21 10:05:48'),
(26, 'App\\Models\\User', 1, 'auth_token', '57971705f27b13822800dc68d71217a0bd77570d042d9f1b20bf5d5ae74df2aa', '[\"*\"]', NULL, NULL, '2026-11-21 10:05:49', '2026-11-21 10:05:49'),
(27, 'App\\Models\\User', 1, 'auth_token', '33cd75e1f88a1ba261e3925987405aaae2581bf13c1d19aa5294abd172ef209f', '[\"*\"]', NULL, NULL, '2026-11-21 10:05:49', '2026-11-21 10:05:49'),
(28, 'App\\Models\\User', 1, 'auth_token', 'fa65e9cd11b5d2e7495b503fe6eb274c73984d43ce3da5b93eda20f16e8cd0e1', '[\"*\"]', NULL, NULL, '2026-11-21 10:05:51', '2026-11-21 10:05:51'),
(29, 'App\\Models\\User', 1, 'auth_token', '03e253cb392db67fd2076c6409102dcf7e584e4e18bac4e0b3c24bcc16093185', '[\"*\"]', NULL, NULL, '2026-11-21 10:05:51', '2026-11-21 10:05:51'),
(30, 'App\\Models\\User', 1, 'auth_token', '7c01a0049014c525cde6375c8d273feb70bf6845eb1e48cdfea5e1adc3b48f1a', '[\"*\"]', NULL, NULL, '2026-11-21 10:05:52', '2026-11-21 10:05:52'),
(31, 'App\\Models\\User', 1, 'auth_token', '35653598c0ad517654f995e88ae102e6af0b29bc50811436fd5182ebb62d808a', '[\"*\"]', NULL, NULL, '2026-11-21 10:05:52', '2026-11-21 10:05:52'),
(32, 'App\\Models\\User', 1, 'auth_token', 'da3c91a12de4fbb896bef87f28bc47e00c21a56615ee2b8d1947afe2a009aaaa', '[\"*\"]', NULL, NULL, '2026-11-21 10:05:53', '2026-11-21 10:05:53'),
(36, 'App\\Models\\User', 3, 'auth_token', 'd2c2f04ba6a2263b0cb8754f7bf312e64dd2b9318a1f09d03332e11dec098602', '[\"*\"]', NULL, NULL, '2026-11-21 10:29:15', '2026-11-21 10:29:15'),
(50, 'App\\Models\\User', 8, 'auth_token', 'da5d53df93d8b7ec663065a82d9e255224462b08cfde6f03fb1cfd7ee2e36e50', '[\"*\"]', '2026-11-21 19:58:35', NULL, '2026-11-21 19:58:28', '2026-11-21 19:58:35');

-- --------------------------------------------------------

--
-- Structure de la table `semestres`
--

CREATE TABLE `semestres` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `nom` varchar(255) NOT NULL,
  `code` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  `annee_universitaire` varchar(255) DEFAULT NULL,
  `date_debut` date DEFAULT NULL,
  `date_fin` date DEFAULT NULL,
  `statut` varchar(255) NOT NULL DEFAULT 'Actif'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `semestres`
--

INSERT INTO `semestres` (`id`, `nom`, `code`, `created_at`, `updated_at`, `annee_universitaire`, `date_debut`, `date_fin`, `statut`) VALUES
(2, 'Troisieme semestre', 'S3', '2026-11-21 12:48:46', '2026-11-21 12:48:46', '2026-2027', '2026-09-01', '2027-01-01', 'Actif'),
(6, 'Cinquième Semestre', 'S5', '2026-11-22 13:41:46', '2026-11-22 13:41:46', '2026-2027', '2026-10-05', '2027-01-07', 'Actif'),
(7, 'Sizième Semestre', 'S6', '2026-11-22 14:08:26', '2026-11-22 14:08:26', '2027-2028', '2027-03-02', '2027-05-12', 'Actif');

-- --------------------------------------------------------

--
-- Structure de la table `sessions`
--

CREATE TABLE `sessions` (
  `id` varchar(255) NOT NULL,
  `user_id` bigint(20) UNSIGNED DEFAULT NULL,
  `ip_address` varchar(45) DEFAULT NULL,
  `user_agent` text DEFAULT NULL,
  `payload` longtext NOT NULL,
  `last_activity` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `sessions`
--

INSERT INTO `sessions` (`id`, `user_id`, `ip_address`, `user_agent`, `payload`, `last_activity`) VALUES
('9XVlZSVtzoGMI9wMQZTIt2r0CQ0rZ2qqYH8oOhOY', NULL, '127.0.0.1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:160.0) Gecko/20100101 Firefox/160.0', 'YTozOntzOjY6Il90b2tlbiI7czo0MDoiRDVyUkJldWpyUzM3OVYxMmFSSFNMUzhic0kzZTNEMTJCemVoZzlNTSI7czo5OiJfcHJldmlvdXMiO2E6Mjp7czozOiJ1cmwiO3M6MjE6Imh0dHA6Ly8xMjcuMC4wLjE6ODAwMCI7czo1OiJyb3V0ZSI7Tjt9czo2OiJfZmxhc2giO2E6Mjp7czozOiJvbGQiO2E6MDp7fXM6MzoibmV3IjthOjA6e319fQ==', 1795122127),
('ARKfV6l4FL7jtpt6pQCQwD5PHGOcv0wpXJ3kfI19', NULL, '127.0.0.1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:160.0) Gecko/20100101 Firefox/160.0', 'YTozOntzOjY6Il90b2tlbiI7czo0MDoibjZISm1PcHB6WjlxaHFNUVNZSGtqZTVwTEY4dkFTWTZFTUF3Nk45OCI7czo5OiJfcHJldmlvdXMiO2E6Mjp7czozOiJ1cmwiO3M6MjE6Imh0dHA6Ly8xMjcuMC4wLjE6ODAwMCI7czo1OiJyb3V0ZSI7Tjt9czo2OiJfZmxhc2giO2E6Mjp7czozOiJvbGQiO2E6MDp7fXM6MzoibmV3IjthOjA6e319fQ==', 1795039420),
('fpXP1DkXbA6jO3qYcwKEqihJhGwX0yAs6fsg7QOS', NULL, '127.0.0.1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:160.0) Gecko/20100101 Firefox/160.0', 'YTozOntzOjY6Il90b2tlbiI7czo0MDoiRjJ4NDQwRThScHJNd0lQMVhwWXVrcXFMUWFyMVpRVkp0b2txRHdWMSI7czo5OiJfcHJldmlvdXMiO2E6Mjp7czozOiJ1cmwiO3M6MjE6Imh0dHA6Ly8xMjcuMC4wLjE6ODAwMCI7czo1OiJyb3V0ZSI7Tjt9czo2OiJfZmxhc2giO2E6Mjp7czozOiJvbGQiO2E6MDp7fXM6MzoibmV3IjthOjA6e319fQ==', 1795208832),
('qENBqBwoVE3LVpgPEgKg4RURHmPJjEj2cykLbOCi', NULL, '127.0.0.1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:160.0) Gecko/20100101 Firefox/160.0', 'YTozOntzOjY6Il90b2tlbiI7czo0MDoiMTNLbkVIVk1YQmlKSG5NRm0wOTZZTlBVVnVjREg5ZENTckY2eXdMeiI7czo5OiJfcHJldmlvdXMiO2E6Mjp7czozOiJ1cmwiO3M6MjE6Imh0dHA6Ly8xMjcuMC4wLjE6ODAwMCI7czo1OiJyb3V0ZSI7Tjt9czo2OiJfZmxhc2giO2E6Mjp7czozOiJvbGQiO2E6MDp7fXM6MzoibmV3IjthOjA6e319fQ==', 1795288385),
('SF7kZiyWRhBiRQImCsSRDlRBvhkPqauN9d3DebZ6', NULL, '127.0.0.1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:160.0) Gecko/20100101 Firefox/160.0', 'YTozOntzOjY6Il90b2tlbiI7czo0MDoibndlWmYxNVM0NEl0STVZWGFyUWp3b0RkT01qS056RjdwS0FXdkdNciI7czo5OiJfcHJldmlvdXMiO2E6Mjp7czozOiJ1cmwiO3M6MjE6Imh0dHA6Ly8xMjcuMC4wLjE6ODAwMCI7czo1OiJyb3V0ZSI7Tjt9czo2OiJfZmxhc2giO2E6Mjp7czozOiJvbGQiO2E6MDp7fXM6MzoibmV3IjthOjA6e319fQ==', 1795271492);

-- --------------------------------------------------------

--
-- Structure de la table `users`
--

CREATE TABLE `users` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `email_verified_at` timestamp NULL DEFAULT NULL,
  `password` varchar(255) NOT NULL,
  `remember_token` varchar(100) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  `role` varchar(255) NOT NULL DEFAULT 'etudiant'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `users`
--

INSERT INTO `users` (`id`, `name`, `email`, `email_verified_at`, `password`, `remember_token`, `created_at`, `updated_at`, `role`) VALUES
(1, 'Administrateur', 'admin@example.com', NULL, '$2y$12$5xLZXrCFeDtYKeVk1t9ho.ThnnayK6SB9ok1HQIoIJtFWZJjY2hYi', NULL, '2026-11-20 20:53:07', '2026-11-20 20:53:07', 'administrateur'),
(8, 'Amine Radi', 'amine@gmail.com', NULL, '$2y$12$wzFZghZs8wAFSGWeQF6bL.VS0YQzgCo/kKxM7sJF.beFT8YsoRPeC', NULL, '2026-11-21 17:03:41', '2026-11-21 17:03:41', 'etudiant'),
(9, 'prof Amine', 'prof@gmail.com', NULL, '$2y$12$gjWAvuzVuVJ/d06z/sSsr.JceJb6M4cS.6f4oDg8aFn2JkSmfJ33O', NULL, '2026-11-21 20:44:35', '2026-11-21 20:44:35', 'enseignant');

--
-- Index pour les tables déchargées
--

--
-- Index pour la table `cache`
--
ALTER TABLE `cache`
  ADD PRIMARY KEY (`key`),
  ADD KEY `cache_expiration_index` (`expiration`);

--
-- Index pour la table `cache_locks`
--
ALTER TABLE `cache_locks`
  ADD PRIMARY KEY (`key`),
  ADD KEY `cache_locks_expiration_index` (`expiration`);

--
-- Index pour la table `etudiants`
--
ALTER TABLE `etudiants`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `etudiants_email_unique` (`email`),
  ADD UNIQUE KEY `etudiants_code_apogee_unique` (`code_apogee`),
  ADD UNIQUE KEY `etudiants_user_id_unique` (`user_id`);

--
-- Index pour la table `failed_jobs`
--
ALTER TABLE `failed_jobs`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `failed_jobs_uuid_unique` (`uuid`);

--
-- Index pour la table `jobs`
--
ALTER TABLE `jobs`
  ADD PRIMARY KEY (`id`),
  ADD KEY `jobs_queue_index` (`queue`);

--
-- Index pour la table `job_batches`
--
ALTER TABLE `job_batches`
  ADD PRIMARY KEY (`id`);

--
-- Index pour la table `migrations`
--
ALTER TABLE `migrations`
  ADD PRIMARY KEY (`id`);

--
-- Index pour la table `modules`
--
ALTER TABLE `modules`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `modules_code_unique` (`code`),
  ADD KEY `modules_semestre_id_foreign` (`semestre_id`);

--
-- Index pour la table `notes`
--
ALTER TABLE `notes`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `notes_etudiant_id_module_id_semestre_id_unique` (`etudiant_id`,`module_id`,`semestre_id`),
  ADD KEY `notes_module_id_foreign` (`module_id`),
  ADD KEY `notes_semestre_id_foreign` (`semestre_id`);

--
-- Index pour la table `notifications`
--
ALTER TABLE `notifications`
  ADD PRIMARY KEY (`id`),
  ADD KEY `notifications_user_id_foreign` (`user_id`);

--
-- Index pour la table `password_reset_tokens`
--
ALTER TABLE `password_reset_tokens`
  ADD PRIMARY KEY (`email`);

--
-- Index pour la table `personal_access_tokens`
--
ALTER TABLE `personal_access_tokens`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `personal_access_tokens_token_unique` (`token`),
  ADD KEY `personal_access_tokens_tokenable_type_tokenable_id_index` (`tokenable_type`,`tokenable_id`),
  ADD KEY `personal_access_tokens_expires_at_index` (`expires_at`);

--
-- Index pour la table `semestres`
--
ALTER TABLE `semestres`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `semestres_code_unique` (`code`);

--
-- Index pour la table `sessions`
--
ALTER TABLE `sessions`
  ADD PRIMARY KEY (`id`),
  ADD KEY `sessions_user_id_index` (`user_id`),
  ADD KEY `sessions_last_activity_index` (`last_activity`);

--
-- Index pour la table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `users_email_unique` (`email`);

--
-- AUTO_INCREMENT pour les tables déchargées
--

--
-- AUTO_INCREMENT pour la table `etudiants`
--
ALTER TABLE `etudiants`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=9;

--
-- AUTO_INCREMENT pour la table `failed_jobs`
--
ALTER TABLE `failed_jobs`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT pour la table `jobs`
--
ALTER TABLE `jobs`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT pour la table `migrations`
--
ALTER TABLE `migrations`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=17;

--
-- AUTO_INCREMENT pour la table `modules`
--
ALTER TABLE `modules`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=10;

--
-- AUTO_INCREMENT pour la table `notes`
--
ALTER TABLE `notes`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=9;

--
-- AUTO_INCREMENT pour la table `notifications`
--
ALTER TABLE `notifications`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=10;

--
-- AUTO_INCREMENT pour la table `personal_access_tokens`
--
ALTER TABLE `personal_access_tokens`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=76;

--
-- AUTO_INCREMENT pour la table `semestres`
--
ALTER TABLE `semestres`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT pour la table `users`
--
ALTER TABLE `users`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=11;

--
-- Contraintes pour les tables déchargées
--

--
-- Contraintes pour la table `etudiants`
--
ALTER TABLE `etudiants`
  ADD CONSTRAINT `etudiants_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE SET NULL;

--
-- Contraintes pour la table `modules`
--
ALTER TABLE `modules`
  ADD CONSTRAINT `modules_semestre_id_foreign` FOREIGN KEY (`semestre_id`) REFERENCES `semestres` (`id`) ON DELETE SET NULL;

--
-- Contraintes pour la table `notes`
--
ALTER TABLE `notes`
  ADD CONSTRAINT `notes_etudiant_id_foreign` FOREIGN KEY (`etudiant_id`) REFERENCES `etudiants` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `notes_module_id_foreign` FOREIGN KEY (`module_id`) REFERENCES `modules` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `notes_semestre_id_foreign` FOREIGN KEY (`semestre_id`) REFERENCES `semestres` (`id`) ON DELETE CASCADE;

--
-- Contraintes pour la table `notifications`
--
ALTER TABLE `notifications`
  ADD CONSTRAINT `notifications_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE SET NULL;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
