-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- ホスト: 127.0.0.1:3306
-- 生成日時: 2026-02-19 18:22:32
-- サーバのバージョン： 10.4.32-MariaDB
-- PHP のバージョン: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- データベース: `takoyaki`
--

-- --------------------------------------------------------

--
-- テーブルの構造 `progress`
--

CREATE TABLE `progress` (
  `user_id` varchar(255) NOT NULL,
  `solved` longtext NOT NULL,
  `machine_order` longtext NOT NULL,
  `picturebook_order` longtext NOT NULL,
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- テーブルのデータのダンプ `progress`
--

INSERT INTO `progress` (`user_id`, `solved`, `machine_order`, `picturebook_order`, `updated_at`) VALUES
('aaa', '[]', '[]', '[]', '2026-02-19 17:16:53'),
('test', '[]', '[\"sad\",\"blueegg\",\"valentine\",\"tired\",\"mummy\",\"altair\"]', '[\"sad\",\"ricecake\",\"blueegg\",\"mummy\",\"tired\",\"altair\"]', '2026-02-19 17:16:09');

-- --------------------------------------------------------

--
-- テーブルの構造 `users`
--

CREATE TABLE `users` (
  `user_id` varchar(255) NOT NULL,
  `password_hash` varchar(255) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- テーブルのデータのダンプ `users`
--

INSERT INTO `users` (`user_id`, `password_hash`, `created_at`) VALUES
('aaa', '$2y$10$1f8NYfFOc73QEF8trujWKOPyXq6Aos./DEIiYdDOsuQtUKQ9YWMkS', '2026-02-19 17:16:53'),
('test', '$2y$10$ee3dd0e8jhpl2/J5pa/r4uLsxtZWOgb6C.fMVOnUo8znVwdTgZDum', '2026-02-19 17:12:17');

--
-- ダンプしたテーブルのインデックス
--

--
-- テーブルのインデックス `progress`
--
ALTER TABLE `progress`
  ADD PRIMARY KEY (`user_id`);

--
-- テーブルのインデックス `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`user_id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
