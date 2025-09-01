-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Sep 01, 2025 at 02:33 PM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.0.30

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `schooldb`
--

-- --------------------------------------------------------

--
-- Table structure for table `schools`
--

CREATE TABLE `schools` (
  `id` int(11) NOT NULL,
  `name` text NOT NULL,
  `address` text NOT NULL,
  `city` text NOT NULL,
  `state` text NOT NULL,
  `contact` varchar(20) NOT NULL,
  `image` varchar(255) DEFAULT NULL,
  `email_id` varchar(100) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `schools`
--

INSERT INTO `schools` (`id`, `name`, `address`, `city`, `state`, `contact`, `image`, `email_id`, `created_at`) VALUES
(4, 'Swami Vivekanand International School ', 'Kandivali (west)', 'Mumbai', 'Maharashtra ', '9321588712', '/schoolImages/mxl6mtfdwvilh9b5il49tnze1.jpg', 'Vivekanand@gmail.com', '2025-08-31 17:22:55'),
(5, 'St.Xavier International School', 'Kalyan', 'Mumbai', 'Maharashtra ', '8104165141', '/schoolImages/k1tw8ojv1zuo2hi4vhs5btj9z.jpg', 'xavier@gmail.com', '2025-08-31 17:24:54'),
(6, 'Sunshine Public School', '12 MG Road, Near Central Park', 'Bengaluru', 'Karnataka', '5555555555', '/schoolImages/wm55o902ux9run0zhukvzxfg3.jpg', 'sunshine@gmail.com', '2025-08-31 17:41:05'),
(7, 'Blue Hills Academy', '45 Anna Nagar, Opposite City Library', 'Chennai', 'Tamil Nadu', '1234567899', '/schoolImages/p1pt3069uhnaboi7lduqupjld.jpg', 'blue@gmail.com', '2025-08-31 17:43:14'),
(8, 'Maple Leaf School', '56 Rajendra Marg, Near Gandhi Park', 'Lucknow', 'Uttar Pradesh', '9987654923', '/schoolImages/mhn94f4focg192v3jeb91srt2.jpg', 'maple@gmail.com', '2025-08-31 17:44:51');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `schools`
--
ALTER TABLE `schools`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `schools`
--
ALTER TABLE `schools`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=9;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
