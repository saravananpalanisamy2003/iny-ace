-- phpMyAdmin SQL Dump
-- version 5.2.2
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1:3306
-- Generation Time: Sep 05, 2025 at 06:43 AM
-- Server version: 10.11.10-MariaDB-log
-- PHP Version: 7.2.34

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `u508480125_inymartacademy`
--

-- --------------------------------------------------------

--
-- Table structure for table `contact_submissions`
--

CREATE TABLE `contact_submissions` (
  `id` int(11) NOT NULL,
  `name` varchar(255) NOT NULL,
  `reason` varchar(255) NOT NULL,
  `mobile` varchar(20) NOT NULL,
  `email` varchar(255) NOT NULL,
  `message` text NOT NULL,
  `submitted_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `country`
--

CREATE TABLE `country` (
  `id` int(11) UNSIGNED NOT NULL,
  `enabled` tinyint(1) UNSIGNED NOT NULL DEFAULT 1 COMMENT 'Use this country in applications',
  `code3l` varchar(3) NOT NULL COMMENT 'ISO 3166-1 alpha-3 three-letter code',
  `code2l` varchar(2) NOT NULL COMMENT 'ISO 3166-1 alpha-2 two-letter code',
  `name` varchar(64) NOT NULL COMMENT 'Name of the country in English',
  `name_official` varchar(128) DEFAULT NULL,
  `latitude` decimal(10,8) DEFAULT NULL,
  `longitude` decimal(11,8) DEFAULT NULL,
  `zoom` tinyint(1) DEFAULT NULL COMMENT 'Optimal zoom when showing country on map'
) ENGINE=InnoDB AVG_ROW_LENGTH=434 DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_general_ci COMMENT='Hold the list of countries. Each country is a row';

--
-- Dumping data for table `country`
--

INSERT INTO `country` (`id`, `enabled`, `code3l`, `code2l`, `name`, `name_official`, `latitude`, `longitude`, `zoom`) VALUES
(1, 1, 'AFG', 'AF', 'Afghanistan', 'Islamic Republic of Afghanistan', 33.98299275, 66.39159363, 6),
(2, 1, 'ALB', 'AL', 'Albania', 'Republic of Albania', 41.00017358, 19.87170014, 7),
(3, 1, 'DZA', 'DZ', 'Algeria', 'People\'s Democratic Republic of Algeria', 27.89861690, 3.19771194, 5),
(4, 1, 'AND', 'AD', 'Andorra', 'Principality of Andorra', 42.54057088, 1.55201340, 11),
(5, 1, 'AGO', 'AO', 'Angola', 'Republic of Angola', -12.16469683, 16.70933622, 6),
(6, 1, 'ATG', 'AG', 'Antigua and Barbuda', 'Antigua and Barbuda', 17.48060423, -61.42014426, 9),
(7, 1, 'ARG', 'AR', 'Argentina', 'Argentine Republic', -38.01529308, -64.97897469, 4),
(8, 1, 'ARM', 'AM', 'Armenia', 'Republic of Armenia', 40.13475528, 45.01072318, 7),
(9, 1, 'AUS', 'AU', 'Australia', 'Australia', -26.29594646, 133.55540944, 4),
(10, 1, 'AUT', 'AT', 'Austria', 'Republic of Austria', 47.63125476, 13.18776731, 7),
(11, 1, 'AZE', 'AZ', 'Azerbaijan', 'Republic of Azerbaijan', 40.35321757, 47.46706372, 7),
(12, 1, 'BHS', 'BS', 'Bahamas', 'Commonwealth of the Bahamas', 24.45991732, -77.68192453, 7),
(13, 1, 'BHR', 'BH', 'Bahrain', 'Kingdom of Bahrain', 25.90740996, 50.65932354, 9),
(14, 1, 'BGD', 'BD', 'Bangladesh', 'People\'s Republic of Bangladesh', 24.08273251, 90.49915527, 7),
(15, 1, 'BRB', 'BB', 'Barbados', 'Barbados', 13.19383077, -59.54319600, 11),
(16, 1, 'BLR', 'BY', 'Belarus', 'Republic of Belarus', 53.58628747, 27.95338900, 6),
(17, 1, 'BEL', 'BE', 'Belgium', 'Kingdom of Belgium', 50.49593874, 4.46993600, 8),
(18, 1, 'BLZ', 'BZ', 'Belize', 'Belize', 17.21153631, -88.01424956, 8),
(19, 1, 'BEN', 'BJ', 'Benin', 'Republic of Benin', 9.37180859, 2.29386134, 7),
(20, 1, 'BTN', 'BT', 'Bhutan', 'Kingdom of Bhutan', 27.50752756, 90.43360300, 8),
(21, 1, 'BIH', 'BA', 'Bosnia and Herzegovina', 'Bosnia and Herzegovina', 44.00040856, 17.81640910, 7),
(22, 1, 'BWA', 'BW', 'Botswana', 'Republic of Botswana', -22.18279485, 24.22344422, 6),
(23, 1, 'BRA', 'BR', 'Brazil', 'Federative Republic of Brazil', -11.80965046, -53.33152600, 4),
(24, 1, 'BRN', 'BN', 'Brunei Darussalam', 'Brunei Darussalam', 4.54189364, 114.60132823, 9),
(25, 1, 'BGR', 'BG', 'Bulgaria', 'Republic of Bulgaria', 42.70160678, 25.48583200, 7),
(26, 1, 'BFA', 'BF', 'Burkina Faso', 'Burkina Faso', 12.22492458, -1.56159100, 7),
(27, 1, 'BDI', 'BI', 'Burundi', 'Republic of Burundi', -3.40499707, 29.88592902, 8),
(28, 1, 'KHM', 'KH', 'Cambodia', 'Kingdom of Cambodia', 12.83288883, 104.84814273, 7),
(29, 1, 'CMR', 'CM', 'Cameroon', 'Republic of Cameroon', 7.38622543, 12.72825915, 6),
(30, 1, 'CAN', 'CA', 'Canada', 'Canada', 60.36196817, -106.69833150, 4),
(31, 1, 'CPV', 'CV', 'Cabo Verde', 'Republic of Cabo Verde', 15.11988711, -23.60517010, 10),
(32, 1, 'CAF', 'CF', 'Central African Republic', 'Central African Republic', 6.82541830, 20.64281514, 6),
(33, 1, 'TCD', 'TD', 'Chad', 'Republic of Chad', 14.80342407, 18.78714064, 5),
(34, 1, 'CHL', 'CL', 'Chile', 'Republic of Chile', -38.01760790, -71.40014474, 4),
(35, 1, 'CHN', 'CN', 'China', 'People\'s Republic of China', 36.71457440, 103.55819197, 4),
(36, 1, 'COL', 'CO', 'Colombia', 'Republic of Colombia', 3.68182320, -73.53927436, 5),
(37, 1, 'COM', 'KM', 'Comoros', 'Union of the Comoros', -11.64529989, 43.33330200, 10),
(38, 1, 'COG', 'CG', 'Congo', 'Republic of the Congo', -0.68967806, 15.69033190, 6),
(39, 1, 'CRI', 'CR', 'Costa Rica', 'Republic of Costa Rica', 9.98427463, -84.09949534, 8),
(40, 1, 'HRV', 'HR', 'Croatia', 'Republic of Croatia', 44.81372482, 16.29039507, 7),
(41, 1, 'CUB', 'CU', 'Cuba', 'Republic of Cuba', 21.54513189, -79.00064743, 6),
(42, 1, 'CYP', 'CY', 'Cyprus', 'Republic of Cyprus', 35.12450768, 33.42986100, 9),
(43, 1, 'CZE', 'CZ', 'Czechia', 'Czech Republic', 49.76026136, 15.53888197, 7),
(44, 1, 'CIV', 'CI', 'Côte d\'Ivoire', 'Republic of Côte d\'Ivoire', 7.59684148, -5.49214636, 7),
(45, 1, 'DNK', 'DK', 'Denmark', 'Kingdom of Denmark', 54.71794021, 9.41938953, 6),
(46, 1, 'DJI', 'DJ', 'Djibouti', 'Republic of Djibouti', 11.75959257, 42.65344839, 8),
(47, 1, 'DMA', 'DM', 'Dominica', 'Commonwealth of Dominica', 15.41473963, -61.37097400, 10),
(48, 1, 'DOM', 'DO', 'Dominican Republic', 'Dominican Republic', 18.73076761, -70.16264900, 8),
(49, 1, 'ECU', 'EC', 'Ecuador', 'Republic of Ecuador', -1.22919037, -78.55693916, 6),
(50, 1, 'EGY', 'EG', 'Egypt', 'Arab Republic of Egypt', 26.71650873, 30.80250000, 6),
(51, 1, 'SLV', 'SV', 'El Salvador', 'Republic of El Salvador', 13.79043561, -88.89652800, 8),
(52, 1, 'GNQ', 'GQ', 'Equatorial Guinea', 'Republic of Equatorial Guinea', 1.65068442, 10.26789700, 9),
(53, 1, 'ERI', 'ER', 'Eritrea', 'State of Eritrea', 15.21227764, 39.61204792, 7),
(54, 1, 'EST', 'EE', 'Estonia', 'Republic of Estonia', 58.74041141, 25.38165099, 7),
(55, 1, 'ETH', 'ET', 'Ethiopia', 'Federal Democratic Republic of Ethiopia', 9.10727589, 39.84148164, 6),
(56, 1, 'FJI', 'FJ', 'Fiji', 'Republic of Fiji', -17.71219757, 178.06503600, 9),
(57, 1, 'FIN', 'FI', 'Finland', 'Republic of Finland', 64.69610892, 26.36339137, 5),
(58, 1, 'FRA', 'FR', 'France', 'French Republic', 46.48372145, 2.60926281, 6),
(59, 1, 'GAB', 'GA', 'Gabon', 'Gabonese Republic', -0.43426435, 11.43916591, 7),
(60, 1, 'GMB', 'GM', 'Gambia', 'Islamic Republic of the Gambia', 13.15921146, -15.35956748, 8),
(61, 1, 'GEO', 'GE', 'Georgia', 'Georgia', 41.82754301, 44.17329916, 7),
(62, 1, 'DEU', 'DE', 'Germany', 'Federal Republic of Germany', 50.82871201, 10.97887975, 6),
(63, 1, 'GHA', 'GH', 'Ghana', 'Republic of Ghana', 7.69154199, -1.29234904, 7),
(64, 1, 'GRC', 'GR', 'Greece', 'Hellenic Republic', 38.52254746, 24.53794505, 6),
(65, 1, 'GRD', 'GD', 'Grenada', 'Grenada', 12.11644807, -61.67899400, 11),
(66, 1, 'GTM', 'GT', 'Guatemala', 'Republic of Guatemala', 15.72598421, -89.96707712, 7),
(67, 1, 'GIN', 'GN', 'Guinea', 'Republic of Guinea', 9.94301472, -11.31711839, 7),
(68, 1, 'GNB', 'GW', 'Guinea-Bissau', 'Republic of Guinea-Bissau', 11.80050682, -15.18040700, 8),
(69, 1, 'GUY', 'GY', 'Guyana', 'Republic of Guyana', 4.47957059, -58.72692293, 6),
(70, 1, 'HTI', 'HT', 'Haiti', 'Republic of Haiti', 19.07430861, -72.79607526, 8),
(71, 1, 'HND', 'HN', 'Honduras', 'Republic of Honduras', 14.64994423, -87.01643713, 7),
(72, 1, 'HUN', 'HU', 'Hungary', 'Hungary', 46.97670384, 19.35499657, 7),
(73, 1, 'ISL', 'IS', 'Iceland', 'Republic of Iceland', 64.99294495, -18.57038755, 6),
(74, 1, 'IND', 'IN', 'India', 'Republic of India', 20.46549519, 78.50146222, 4),
(75, 1, 'IDN', 'ID', 'Indonesia', 'Republic of Indonesia', -2.46229680, 121.18329789, 4),
(76, 1, 'IRQ', 'IQ', 'Iraq', 'Republic of Iraq', 32.90170182, 43.19590056, 6),
(77, 1, 'IRL', 'IE', 'Ireland', 'Ireland', 53.10101628, -8.21092302, 6),
(78, 1, 'ISR', 'IL', 'Israel', 'State of Israel', 30.85883075, 34.91753797, 7),
(79, 1, 'ITA', 'IT', 'Italy', 'Republic of Italy', 41.77810840, 12.67725128, 5),
(80, 1, 'JAM', 'JM', 'Jamaica', 'Jamaica', 18.10838487, -77.29750600, 9),
(81, 1, 'JPN', 'JP', 'Japan', 'Japan', 37.51848822, 137.67066061, 5),
(82, 1, 'JOR', 'JO', 'Jordan', 'Hashemite Kingdom of Jordan', 31.31616588, 36.37575510, 7),
(83, 1, 'KAZ', 'KZ', 'Kazakhstan', 'Republic of Kazakhstan', 45.38592596, 68.81334444, 4),
(84, 1, 'KEN', 'KE', 'Kenya', 'Republic of Kenya', 0.19582452, 37.97212297, 6),
(85, 1, 'KIR', 'KI', 'Kiribati', 'Republic of Kiribati', 1.87085244, -157.36259310, 10),
(86, 1, 'KWT', 'KW', 'Kuwait', 'State of Kuwait', 29.43253341, 47.71798405, 8),
(87, 1, 'KGZ', 'KG', 'Kyrgyzstan', 'Kyrgyz Republic', 41.11509878, 74.25524574, 6),
(88, 1, 'LAO', 'LA', 'Lao People\'s Democratic Republic', 'Lao People\'s Democratic Republic', 17.76075593, 103.61611347, 6),
(89, 1, 'LVA', 'LV', 'Latvia', 'Republic of Latvia', 56.86697515, 24.54826936, 7),
(90, 1, 'LBN', 'LB', 'Lebanon', 'Lebanese Republic', 34.08249284, 35.66454309, 8),
(91, 1, 'LSO', 'LS', 'Lesotho', 'Kingdom of Lesotho', -29.60303205, 28.23361200, 8),
(92, 1, 'LBR', 'LR', 'Liberia', 'Republic of Liberia', 6.44154681, -9.39103485, 7),
(93, 1, 'LBY', 'LY', 'Libya', 'Libya', 27.06902914, 18.19513987, 5),
(94, 1, 'LIE', 'LI', 'Liechtenstein', 'Principality of Liechtenstein', 47.16587383, 9.55537700, 11),
(95, 1, 'LTU', 'LT', 'Lithuania', 'Republic of Lithuania', 55.25095948, 23.80987587, 7),
(96, 1, 'LUX', 'LU', 'Luxembourg', 'Grand Duchy of Luxembourg', 49.81327712, 6.12958700, 9),
(97, 1, 'MDG', 'MG', 'Madagascar', 'Republic of Madagascar', -19.79858543, 46.97898228, 5),
(98, 1, 'MWI', 'MW', 'Malawi', 'Republic of Malawi', -12.48684092, 34.14223524, 6),
(99, 1, 'MYS', 'MY', 'Malaysia', 'Malaysia', 4.97345793, 106.54609050, 5),
(100, 1, 'MDV', 'MV', 'Maldives', 'Republic of Maldives', -0.64224221, 73.13373313, 12),
(101, 1, 'MLI', 'ML', 'Mali', 'Republic of Mali', 17.69385811, -1.96368730, 5),
(102, 1, 'MLT', 'MT', 'Malta', 'Republic of Malta', 35.89706403, 14.43687877, 11),
(103, 1, 'MHL', 'MH', 'Marshall Islands', 'Republic of the Marshall Islands', 7.30130732, 168.75512619, 10),
(104, 1, 'MRT', 'MR', 'Mauritania', 'Islamic Republic of Mauritania', 20.28331239, -10.21573334, 5),
(105, 1, 'MUS', 'MU', 'Mauritius', 'Republic of Mauritius', -20.28368188, 57.56588291, 10),
(106, 1, 'MEX', 'MX', 'Mexico', 'United Mexican States', 22.92036676, -102.33305344, 5),
(107, 1, 'MCO', 'MC', 'Monaco', 'Principality of Monaco', 43.70463620, 6.75444978, 9),
(108, 1, 'MNG', 'MN', 'Mongolia', 'Mongolia', 46.80556270, 104.30808978, 5),
(109, 1, 'MNE', 'ME', 'Montenegro', 'Montenegro', 42.71699590, 19.09699321, 8),
(110, 1, 'MAR', 'MA', 'Morocco', 'Kingdom of Morocco', 31.95441758, -7.26839325, 6),
(111, 1, 'MOZ', 'MZ', 'Mozambique', 'Republic of Mozambique', -19.07617816, 33.81570282, 5),
(112, 1, 'MMR', 'MM', 'Myanmar', 'Republic of Union of Myanmar', 19.20985380, 96.54949272, 5),
(113, 1, 'NAM', 'NA', 'Namibia', 'Republic of Namibia', -22.70965620, 16.72161918, 6),
(114, 1, 'NRU', 'NR', 'Nauru', 'Republic of Nauru', -0.52586763, 166.93270463, 13),
(115, 1, 'NPL', 'NP', 'Nepal', 'Federal Democratic Republic of Nepal', 28.28430770, 83.98119373, 7),
(116, 1, 'NLD', 'NL', 'Netherlands', 'Kingdom of Netherlands', 52.33939951, 4.98914998, 7),
(117, 1, 'NZL', 'NZ', 'New Zealand', 'New Zealand', -40.95025298, 171.76586181, 5),
(118, 1, 'NIC', 'NI', 'Nicaragua', 'Republic of Nicaragua', 12.91806226, -84.82270352, 7),
(119, 1, 'NER', 'NE', 'Niger', 'Republic of Niger', 17.23446679, 8.23547860, 6),
(120, 1, 'NGA', 'NG', 'Nigeria', 'Federal Republic of Nigeria', 9.02165273, 7.82933373, 6),
(121, 1, 'NOR', 'NO', 'Norway', 'Kingdom of Norway', 65.04680297, 13.50069228, 4),
(122, 1, 'OMN', 'OM', 'Oman', 'Sultanate of Oman', 20.69906846, 56.69230596, 6),
(123, 1, 'PAK', 'PK', 'Pakistan', 'Islamic Republic of Pakistan', 29.90335974, 70.34487986, 5),
(124, 1, 'PLW', 'PW', 'Palau', 'Republic of Palau', 7.49856307, 134.57291496, 10),
(125, 1, 'PAN', 'PA', 'Panama', 'Republic of Panama', 8.52135102, -80.04603702, 7),
(126, 1, 'PNG', 'PG', 'Papua New Guinea', 'Independent State of Papua New Guinea', -6.62414046, 144.44993477, 7),
(127, 1, 'PRY', 'PY', 'Paraguay', 'Republic of Paraguay', -23.38564782, -58.29551057, 6),
(128, 1, 'PER', 'PE', 'Peru', 'Republic of Peru', -8.50205247, -76.15772412, 5),
(129, 1, 'PHL', 'PH', 'Philippines', 'Republic of Philippines', 12.82361200, 121.77401700, 6),
(130, 1, 'POL', 'PL', 'Poland', 'Republic of Poland', 52.10117636, 19.33190957, 6),
(131, 1, 'PRT', 'PT', 'Portugal', 'Portuguese Republic', 39.44879136, -8.03768042, 6),
(132, 1, 'QAT', 'QA', 'Qatar', 'State of Qatar', 25.24551555, 51.24431480, 8),
(133, 1, 'ROU', 'RO', 'Romania', 'Romania', 45.56450023, 25.21945155, 6),
(134, 1, 'RUS', 'RU', 'Russian Federation', 'Russian Federation', 57.96812298, 102.41837137, 3),
(135, 1, 'RWA', 'RW', 'Rwanda', 'Republic of Rwanda', -1.98589079, 29.94255855, 8),
(136, 1, 'KNA', 'KN', 'Saint Kitts and Nevis', 'Saint Kitts and Nevis', 17.33453669, -62.76411725, 12),
(137, 1, 'LCA', 'LC', 'Saint Lucia', 'Saint Lucia', 13.90938495, -60.97889500, 11),
(138, 1, 'VCT', 'VC', 'Saint Vincent and the Grenadines', 'Saint Vincent and the Grenadines', 13.25276143, -61.19709800, 11),
(139, 1, 'WSM', 'WS', 'Samoa', 'Independent State of Samoa', -13.57998954, -172.45207363, 10),
(140, 1, 'SMR', 'SM', 'San Marino', 'Republic of San Marino', 43.94223356, 12.45777700, 11),
(141, 1, 'STP', 'ST', 'Sao Tome and Principe', 'Democratic Republic of Sao Tome and Principe', 0.23381910, 6.59935809, 10),
(142, 1, 'SAU', 'SA', 'Saudi Arabia', 'Kingdom of Saudi Arabia', 24.16687314, 42.88190638, 5),
(143, 1, 'SEN', 'SN', 'Senegal', 'Republic of Senegal', 14.43579003, -14.68306489, 7),
(144, 1, 'SRB', 'RS', 'Serbia', 'Republic of Serbia', 44.06736041, 20.29725084, 7),
(145, 1, 'SYC', 'SC', 'Seychelles', 'Republic of Seychelles', -4.68053204, 55.49061371, 11),
(146, 1, 'SLE', 'SL', 'Sierra Leone', 'Republic of Sierra Leone', 8.45575589, -11.93368759, 8),
(147, 1, 'SGP', 'SG', 'Singapore', 'Republic of Singapore', 1.33873261, 103.83323559, 11),
(148, 1, 'SVK', 'SK', 'Slovakia', 'Slovak Republic', 48.66923253, 19.75396564, 7),
(149, 1, 'SVN', 'SI', 'Slovenia', 'Republic of Slovenia', 46.14315048, 14.99546300, 8),
(150, 1, 'SLB', 'SB', 'Solomon Islands', 'Solomon Islands', -9.64554280, 160.15619400, 10),
(151, 1, 'SOM', 'SO', 'Somalia', 'Federal Republic of Somalia', 2.87224619, 45.27676444, 7),
(152, 1, 'ZAF', 'ZA', 'South Africa', 'Republic of South Africa', -27.17706863, 24.50856092, 5),
(153, 1, 'ESP', 'ES', 'Spain', 'Kingdom of Spain', 39.87299401, -3.67089492, 6),
(154, 1, 'LKA', 'LK', 'Sri Lanka', 'Democratic Socialist Republic of Sri Lanka', 7.61264985, 80.83772497, 7),
(155, 1, 'SDN', 'SD', 'Sudan', 'Republic of Sudan', 15.96646839, 30.37145459, 5),
(156, 1, 'SUR', 'SR', 'Suriname', 'Republic of Suriname', 4.26470865, -55.93988238, 7),
(157, 1, 'SWZ', 'SZ', 'Swaziland', 'Kingdom of Swaziland', -26.53892570, 31.47960891, 9),
(158, 1, 'SWE', 'SE', 'Sweden', 'Kingdom of Sweden', 61.42370427, 16.73188991, 4),
(159, 1, 'CHE', 'CH', 'Switzerland', 'Swiss Confederation', 46.81010721, 8.22751200, 8),
(160, 1, 'SYR', 'SY', 'Syrian Arab Republic', 'Syrian Arab Republic', 34.71097430, 38.66723516, 6),
(161, 1, 'TJK', 'TJ', 'Tajikistan', 'Republic of Tajikistan', 38.68075124, 71.23215769, 7),
(162, 1, 'THA', 'TH', 'Thailand', 'Kingdom of Thailand', 14.60009810, 101.38805881, 5),
(163, 1, 'TLS', 'TL', 'Timor-Leste', 'Democratic Republic of Timor-Leste', -8.88926365, 125.99671404, 9),
(164, 1, 'TGO', 'TG', 'Togo', 'Togolese Republic', 8.68089206, 0.86049757, 7),
(165, 1, 'TON', 'TO', 'Tonga', 'Kingdom of Tonga', -21.17890075, -175.19824200, 11),
(166, 1, 'TTO', 'TT', 'Trinidad and Tobago', 'Republic of Trinidad and Tobago', 10.43241863, -61.22250300, 10),
(167, 1, 'TUN', 'TN', 'Tunisia', 'Republic of Tunisia', 33.88431940, 9.71878341, 6),
(168, 1, 'TUR', 'TR', 'Turkey', 'Republic of Turkey', 38.27069555, 36.28703317, 5),
(169, 1, 'TKM', 'TM', 'Turkmenistan', 'Turkmenistan', 38.94915421, 59.06190323, 6),
(170, 1, 'TUV', 'TV', 'Tuvalu', 'Tuvalu', -8.45968122, 179.13310944, 12),
(171, 1, 'UGA', 'UG', 'Uganda', 'Republic of Uganda', 1.54760620, 32.44409759, 7),
(172, 1, 'UKR', 'UA', 'Ukraine', 'Ukraine', 48.89358596, 31.10516920, 6),
(173, 1, 'ARE', 'AE', 'United Arab Emirates', 'United Arab Emirates', 24.64324405, 53.62261227, 7),
(174, 1, 'URY', 'UY', 'Uruguay', 'Eastern Republic of Uruguay', -32.49342987, -55.76583300, 7),
(175, 1, 'UZB', 'UZ', 'Uzbekistan', 'Republic of Uzbekistan', 41.30829147, 62.62970960, 6),
(176, 1, 'VUT', 'VU', 'Vanuatu', 'Republic of Vanuatu', -15.37256614, 166.95916000, 8),
(177, 1, 'VNM', 'VN', 'Viet Nam', 'Socialist Republic of Viet Nam', 17.19931699, 107.14012804, 5),
(178, 1, 'YEM', 'YE', 'Yemen', 'Republic of Yemen', 15.60865453, 47.60453676, 6),
(179, 1, 'ZMB', 'ZM', 'Zambia', 'Republic of Zambia', -13.01812188, 28.33274444, 6),
(180, 1, 'ZWE', 'ZW', 'Zimbabwe', 'Republic of Zimbabwe', -19.00784952, 30.18758584, 6),
(181, 1, 'COK', 'CK', 'Cook Islands', 'Cook Islands', -21.23673066, -159.77766900, 13),
(182, 1, 'BOL', 'BO', 'Bolivia (Plurinational State of)', 'Plurinational State of Bolivia', -16.74518128, -65.19265691, 6),
(183, 1, 'COD', 'CD', 'Democratic Republic of the Congo', 'Democratic Republic of Congo', -4.05373938, 23.01110741, 5),
(184, 1, 'EUR', 'EU', 'European Union', 'European Union', 48.76380654, 14.26843140, 3),
(185, 1, 'FSM', 'FM', 'Micronesia (Federated States of)', 'Federated States of Micronesia', 6.88747377, 158.21507170, 12),
(186, 1, 'GBR', 'GB', 'United Kingdom', 'United Kingdom of Great Britain and Northern Ireland', 53.36540813, -2.72184767, 6),
(187, 1, 'IRN', 'IR', 'Iran (Islamic Republic of)', 'Islamic Republic of Iran', 31.40240324, 51.28204814, 5),
(188, 1, 'PRK', 'KP', 'Democratic People\'s Republic of Korea', 'Democratic People\'s Republic of Korea', 40.00785500, 127.48812834, 6),
(189, 1, 'KOR', 'KR', 'Republic of Korea', 'Republic of Korea', 36.56344139, 127.51424646, 7),
(190, 1, 'MDA', 'MD', 'Republic of Moldova', 'Republic of Moldova', 47.10710437, 28.54018109, 7),
(191, 1, 'MKD', 'MK', 'The former Yugoslav Republic of Macedonia', 'The former Yugoslav Republic of Macedonia', 41.60059479, 21.74527900, 8),
(192, 1, 'NIU', 'NU', 'Niue', 'Niue', -19.04976362, -169.86585571, 11),
(193, 1, 'TZA', 'TZ', 'United Republic of Tanzania', 'United Republic of Tanzania', -6.37551085, 34.85587302, 6),
(194, 1, 'VEN', 'VE', 'Venezuela (Bolivarian Republic of)', 'Bolivarian Republic of Venezuela', 5.98477766, -65.94152264, 6),
(195, 1, 'AIA', 'AI', 'Anguilla', 'Anguilla', 18.22053521, -63.06861300, 12),
(196, 1, 'ATA', 'AQ', 'Antarctica', 'Antarctica', -45.13806295, 10.48095703, 2),
(197, 1, 'ASM', 'AS', 'American Samoa', 'The United States Territory of American Samoa', -14.30634641, -170.69501750, 11),
(198, 1, 'ABW', 'AW', 'Aruba', 'Aruba of the Kingdom of the Netherlands', 12.52109661, -69.96833800, 12),
(199, 1, 'ALA', 'AX', 'Åland Islands', 'Åland Islands', 60.25403213, 20.35918350, 9),
(200, 1, 'BLM', 'BL', 'Saint Barthélemy', 'Territorial collectivity of Saint Barthélemy', 17.90042417, -62.83376215, 13),
(201, 1, 'BMU', 'BM', 'Bermuda', 'Bermudas', 32.31995785, -64.76182765, 12),
(202, 1, 'BES', 'BQ', 'Bonaire, Saint Eustatius And Saba', 'Bonaire, Saint Eustatius and Saba', 12.17229702, -68.28831170, 11),
(203, 1, 'BVT', 'BV', 'Bouvet Island', 'Bouvet Island', -54.42316906, 3.41319600, 12),
(204, 1, 'CCK', 'CC', 'Cocos (Keeling) Islands', 'Territory of Cocos (Keeling) Islands', -12.12890685, 96.84689104, 12),
(205, 1, 'CUW', 'CW', 'Curaçao', 'Curaçao', 12.20710309, -69.02160369, 11),
(206, 1, 'CXR', 'CX', 'Christmas Island', 'Territory of Christmas Island', -10.49170619, 105.68083796, 11),
(207, 1, 'ESH', 'EH', 'Western Sahara', 'Western Sahara', 24.79324356, -13.67683563, 6),
(208, 1, 'FLK', 'FK', 'Falkland Islands (Malvinas)', 'Falkland Islands', -51.78838251, -59.52361100, 8),
(209, 1, 'FRO', 'FO', 'Faroe Islands (Associate Member)', 'Faroe Islands', 61.88590482, -6.91180400, 8),
(210, 1, 'GUF', 'GF', 'French Guiana', 'French Guiana', 4.01114381, -52.97746057, 7),
(211, 1, 'GGY', 'GG', 'Guernsey', 'Bailiwick of Guernsey', 49.46565975, -2.58527200, 12),
(212, 1, 'GIB', 'GI', 'Gibraltar', 'Gibraltar', 36.14864641, -5.34404779, 12),
(213, 1, 'GRL', 'GL', 'Greenland', 'Greenland', 71.42932629, -34.38651956, 3),
(214, 1, 'GLP', 'GP', 'Guadeloupe', 'Department of Guadeloupe', 16.26472785, -61.55099400, 10),
(215, 1, 'SGS', 'GS', 'South Georgia and the South Sandwich Islands', 'South Georgia and the South Sandwich Islands', -54.38130284, -36.67305304, 9),
(216, 1, 'GUM', 'GU', 'Guam', 'Territory of Guam', 13.44410137, 144.80747791, 10),
(217, 1, 'HKG', 'HK', 'Hong Kong', 'Hong Kong Special Administrative Region of the People\'s Republic', 22.33728531, 114.14657786, 11),
(218, 1, 'HMD', 'HM', 'Heard Island And McDonald Islands', 'Heard and McDonald Islands', -53.08168847, 73.50415800, 11),
(219, 1, 'IMN', 'IM', 'Isle of Man', 'The Isle of Man', 54.23562697, -4.54805400, 10),
(220, 1, 'IOT', 'IO', 'British Indian Ocean Territory', 'The British Indian Ocean Territory', -7.33461519, 72.42425280, 12),
(221, 1, 'JEY', 'JE', 'Jersey', 'Bailiwick of Jersey', 49.21440771, -2.13124600, 12),
(222, 1, 'CYM', 'KY', 'Cayman Islands', 'The Cayman Islands', 19.31322102, -81.25459800, 11),
(223, 1, 'MAF', 'MF', 'Saint Martin', 'Saint Martin', 18.07637107, -63.05019106, 12),
(224, 1, 'MAC', 'MO', 'Macao', 'Macau Special Administrative Region', 22.19872287, 113.54387700, 12),
(225, 1, 'MNP', 'MP', 'Northern Mariana Islands', 'Commonwealth of the Northern Mariana Islands', 15.09783636, 145.67390000, 11),
(226, 1, 'MTQ', 'MQ', 'Martinique', 'Department of Martinique', 14.64128045, -61.02417600, 10),
(227, 1, 'MSR', 'MS', 'Montserrat', 'Montserrat', 16.74774077, -62.18736600, 12),
(228, 1, 'NCL', 'NC', 'New Caledonia', 'Territory of New Caledonia and Dependencies', -21.26104020, 165.58783760, 8),
(229, 1, 'NFK', 'NF', 'Norfolk Island', 'Norfolk Islands', -29.02801043, 167.94303023, 13),
(230, 1, 'PYF', 'PF', 'French Polynesia', 'Territory of French Polynesia', -17.66243898, -149.40683900, 10),
(231, 1, 'SPM', 'PM', 'Saint Pierre and Miquelon', 'Saint Pierre and Miquelon', 46.88469499, -56.31590200, 10),
(232, 1, 'PCN', 'PN', 'Pitcairn Islands', 'Pitcairn Group of Islands', -24.37673925, -128.32423730, 13),
(233, 1, 'PRI', 'PR', 'Puerto Rico', 'Commonwealth of Puerto Rico', 18.21963053, -66.59015100, 9),
(234, 1, 'PSE', 'PS', 'Palestinian Territory, Occupied', 'Occupied Palestinian Territory', 32.26367103, 35.21936714, 8),
(235, 1, 'REU', 'RE', 'Réunion', 'Department of Reunion', -21.11480084, 55.53638200, 10),
(236, 1, 'SHN', 'SH', 'Saint Helena, Ascension and Tristan da Cunha', 'Saint Helena, Ascension and Tristan da Cunha', -37.10521846, -12.27768580, 12),
(237, 1, 'SJM', 'SJ', 'Svalbard and Jan Mayen', 'Svalbard and Jan Mayen', 77.92215764, 18.99010622, 4),
(238, 1, 'SXM', 'SX', 'Sint Maarten', 'Sint Maarten', 18.04433885, -63.05616320, 12),
(239, 1, 'TCA', 'TC', 'Turks and Caicos Islands', 'Turks and Caicos Islands', 21.72816866, -71.79654471, 9),
(240, 1, 'ATF', 'TF', 'French Southern and Antarctic Lands', 'Territory of the French Southern and Antarctic Lands', -49.27235903, 69.34856300, 8),
(241, 1, 'TKL', 'TK', 'Tokelau (Associate Member)', 'Tokelau', -9.16682644, -171.83981693, 10),
(242, 1, 'TWN', 'TW', 'Taiwan', 'Republic of China', 23.71891402, 121.10884043, 7),
(243, 1, 'UMI', 'UM', 'United States Minor Outlying Islands', 'United States Minor Outlying Islands', 19.46305694, 177.98631092, 5),
(244, 1, 'USA', 'US', 'United States of America', 'United States of America', 37.66895362, -102.39256450, 4),
(245, 1, 'VAT', 'VA', 'Holy See', 'Holy see', 41.90377810, 12.45340142, 16),
(246, 1, 'VGB', 'VG', 'Virgin Islands', 'British Virgin Islands', 17.67004187, -64.77411010, 10),
(247, 1, 'VIR', 'VI', 'United States Virgin Islands', 'Virgin Islands of the United States', 18.01000938, -64.77411410, 9),
(248, 1, 'WLF', 'WF', 'Wallis and Futuna', 'Territory of the Wallis and Futuna Islands', -14.29378486, -178.11649800, 12),
(249, 1, 'MYT', 'YT', 'Mayotte', 'Overseas Department of Mayotte', -12.82744522, 45.16624200, 11),
(250, 1, 'SSD', 'SS', 'South Sudan', 'Republic of South Sudan', 7.91320803, 30.15342434, 6);

-- --------------------------------------------------------

--
-- Table structure for table `country_db`
--

CREATE TABLE `country_db` (
  `id` int(11) NOT NULL,
  `phone_code` varchar(200) NOT NULL,
  `country_code` varchar(200) NOT NULL,
  `country_name` varchar(200) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=latin1 COLLATE=latin1_swedish_ci;

--
-- Dumping data for table `country_db`
--

INSERT INTO `country_db` (`id`, `phone_code`, `country_code`, `country_name`) VALUES
(1, '93', 'AF', 'Afghanistan'),
(2, '358', 'AX', 'Aland Islands'),
(3, '355', 'AL', 'Albania'),
(4, '213', 'DZ', 'Algeria'),
(5, '1684', 'AS', 'American Samoa'),
(6, '376', 'AD', 'Andorra'),
(7, '244', 'AO', 'Angola'),
(8, '1264', 'AI', 'Anguilla'),
(9, '672', 'AQ', 'Antarctica'),
(10, '1268', 'AG', 'Antigua and Barbuda'),
(11, '54', 'AR', 'Argentina'),
(12, '374', 'AM', 'Armenia'),
(13, '297', 'AW', 'Aruba'),
(14, '61', 'AU', 'Australia'),
(15, '43', 'AT', 'Austria'),
(16, '994', 'AZ', 'Azerbaijan'),
(17, '1242', 'BS', 'Bahamas'),
(18, '973', 'BH', 'Bahrain'),
(19, '880', 'BD', 'Bangladesh'),
(20, '1246', 'BB', 'Barbados'),
(21, '375', 'BY', 'Belarus'),
(22, '32', 'BE', 'Belgium'),
(23, '501', 'BZ', 'Belize'),
(24, '229', 'BJ', 'Benin'),
(25, '1441', 'BM', 'Bermuda'),
(26, '975', 'BT', 'Bhutan'),
(27, '591', 'BO', 'Bolivia'),
(28, '599', 'BQ', 'Bonaire, Sint Eustatius and Saba'),
(29, '387', 'BA', 'Bosnia and Herzegovina'),
(30, '267', 'BW', 'Botswana'),
(31, '55', 'BV', 'Bouvet Island'),
(32, '55', 'BR', 'Brazil'),
(33, '246', 'IO', 'British Indian Ocean Territory'),
(34, '673', 'BN', 'Brunei Darussalam'),
(35, '359', 'BG', 'Bulgaria'),
(36, '226', 'BF', 'Burkina Faso'),
(37, '257', 'BI', 'Burundi'),
(38, '855', 'KH', 'Cambodia'),
(39, '237', 'CM', 'Cameroon'),
(40, '1', 'CA', 'Canada'),
(41, '238', 'CV', 'Cape Verde'),
(42, '1345', 'KY', 'Cayman Islands'),
(43, '236', 'CF', 'Central African Republic'),
(44, '235', 'TD', 'Chad'),
(45, '56', 'CL', 'Chile'),
(46, '86', 'CN', 'China'),
(47, '61', 'CX', 'Christmas Island'),
(48, '672', 'CC', 'Cocos (Keeling) Islands'),
(49, '57', 'CO', 'Colombia'),
(50, '269', 'KM', 'Comoros'),
(51, '242', 'CG', 'Congo'),
(52, '242', 'CD', 'Congo, Democratic Republic of the Congo'),
(53, '682', 'CK', 'Cook Islands'),
(54, '506', 'CR', 'Costa Rica'),
(55, '225', 'CI', 'Cote D\'Ivoire'),
(56, '385', 'HR', 'Croatia'),
(57, '53', 'CU', 'Cuba'),
(58, '599', 'CW', 'Curacao'),
(59, '357', 'CY', 'Cyprus'),
(60, '420', 'CZ', 'Czech Republic'),
(61, '45', 'DK', 'Denmark'),
(62, '253', 'DJ', 'Djibouti'),
(63, '1767', 'DM', 'Dominica'),
(64, '1809', 'DO', 'Dominican Republic'),
(65, '593', 'EC', 'Ecuador'),
(66, '20', 'EG', 'Egypt'),
(67, '503', 'SV', 'El Salvador'),
(68, '240', 'GQ', 'Equatorial Guinea'),
(69, '291', 'ER', 'Eritrea'),
(70, '372', 'EE', 'Estonia'),
(71, '251', 'ET', 'Ethiopia'),
(72, '500', 'FK', 'Falkland Islands (Malvinas)'),
(73, '298', 'FO', 'Faroe Islands'),
(74, '679', 'FJ', 'Fiji'),
(75, '358', 'FI', 'Finland'),
(76, '33', 'FR', 'France'),
(77, '594', 'GF', 'French Guiana'),
(78, '689', 'PF', 'French Polynesia'),
(79, '262', 'TF', 'French Southern Territories'),
(80, '241', 'GA', 'Gabon'),
(81, '220', 'GM', 'Gambia'),
(82, '995', 'GE', 'Georgia'),
(83, '49', 'DE', 'Germany'),
(84, '233', 'GH', 'Ghana'),
(85, '350', 'GI', 'Gibraltar'),
(86, '30', 'GR', 'Greece'),
(87, '299', 'GL', 'Greenland'),
(88, '1473', 'GD', 'Grenada'),
(89, '590', 'GP', 'Guadeloupe'),
(90, '1671', 'GU', 'Guam'),
(91, '502', 'GT', 'Guatemala'),
(92, '44', 'GG', 'Guernsey'),
(93, '224', 'GN', 'Guinea'),
(94, '245', 'GW', 'Guinea-Bissau'),
(95, '592', 'GY', 'Guyana'),
(96, '509', 'HT', 'Haiti'),
(97, '0', 'HM', 'Heard Island and Mcdonald Islands'),
(98, '39', 'VA', 'Holy See (Vatican City State)'),
(99, '504', 'HN', 'Honduras'),
(100, '852', 'HK', 'Hong Kong'),
(101, '36', 'HU', 'Hungary'),
(102, '354', 'IS', 'Iceland'),
(103, '91', 'IN', 'India'),
(104, '62', 'ID', 'Indonesia'),
(105, '98', 'IR', 'Iran, Islamic Republic of'),
(106, '964', 'IQ', 'Iraq'),
(107, '353', 'IE', 'Ireland'),
(108, '44', 'IM', 'Isle of Man'),
(109, '972', 'IL', 'Israel'),
(110, '39', 'IT', 'Italy'),
(111, '1876', 'JM', 'Jamaica'),
(112, '81', 'JP', 'Japan'),
(113, '44', 'JE', 'Jersey'),
(114, '962', 'JO', 'Jordan'),
(115, '7', 'KZ', 'Kazakhstan'),
(116, '254', 'KE', 'Kenya'),
(117, '686', 'KI', 'Kiribati'),
(118, '850', 'KP', 'Korea, Democratic People\'s Republic of'),
(119, '82', 'KR', 'Korea, Republic of'),
(120, '381', 'XK', 'Kosovo'),
(121, '965', 'KW', 'Kuwait'),
(122, '996', 'KG', 'Kyrgyzstan'),
(123, '856', 'LA', 'Lao People\'s Democratic Republic'),
(124, '371', 'LV', 'Latvia'),
(125, '961', 'LB', 'Lebanon'),
(126, '266', 'LS', 'Lesotho'),
(127, '231', 'LR', 'Liberia'),
(128, '218', 'LY', 'Libyan Arab Jamahiriya'),
(129, '423', 'LI', 'Liechtenstein'),
(130, '370', 'LT', 'Lithuania'),
(131, '352', 'LU', 'Luxembourg'),
(132, '853', 'MO', 'Macao'),
(133, '389', 'MK', 'Macedonia, the Former Yugoslav Republic of'),
(134, '261', 'MG', 'Madagascar'),
(135, '265', 'MW', 'Malawi'),
(136, '60', 'MY', 'Malaysia'),
(137, '960', 'MV', 'Maldives'),
(138, '223', 'ML', 'Mali'),
(139, '356', 'MT', 'Malta'),
(140, '692', 'MH', 'Marshall Islands'),
(141, '596', 'MQ', 'Martinique'),
(142, '222', 'MR', 'Mauritania'),
(143, '230', 'MU', 'Mauritius'),
(144, '269', 'YT', 'Mayotte'),
(145, '52', 'MX', 'Mexico'),
(146, '691', 'FM', 'Micronesia, Federated States of'),
(147, '373', 'MD', 'Moldova, Republic of'),
(148, '377', 'MC', 'Monaco'),
(149, '976', 'MN', 'Mongolia'),
(150, '382', 'ME', 'Montenegro'),
(151, '1664', 'MS', 'Montserrat'),
(152, '212', 'MA', 'Morocco'),
(153, '258', 'MZ', 'Mozambique'),
(154, '95', 'MM', 'Myanmar'),
(155, '264', 'NA', 'Namibia'),
(156, '674', 'NR', 'Nauru'),
(157, '977', 'NP', 'Nepal'),
(158, '31', 'NL', 'Netherlands'),
(159, '599', 'AN', 'Netherlands Antilles'),
(160, '687', 'NC', 'New Caledonia'),
(161, '64', 'NZ', 'New Zealand'),
(162, '505', 'NI', 'Nicaragua'),
(163, '227', 'NE', 'Niger'),
(164, '234', 'NG', 'Nigeria'),
(165, '683', 'NU', 'Niue'),
(166, '672', 'NF', 'Norfolk Island'),
(167, '1670', 'MP', 'Northern Mariana Islands'),
(168, '47', 'NO', 'Norway'),
(169, '968', 'OM', 'Oman'),
(170, '92', 'PK', 'Pakistan'),
(171, '680', 'PW', 'Palau'),
(172, '970', 'PS', 'Palestinian Territory, Occupied'),
(173, '507', 'PA', 'Panama'),
(174, '675', 'PG', 'Papua New Guinea'),
(175, '595', 'PY', 'Paraguay'),
(176, '51', 'PE', 'Peru'),
(177, '63', 'PH', 'Philippines'),
(178, '64', 'PN', 'Pitcairn'),
(179, '48', 'PL', 'Poland'),
(180, '351', 'PT', 'Portugal'),
(181, '1787', 'PR', 'Puerto Rico'),
(182, '974', 'QA', 'Qatar'),
(183, '262', 'RE', 'Reunion'),
(184, '40', 'RO', 'Romania'),
(185, '70', 'RU', 'Russian Federation'),
(186, '250', 'RW', 'Rwanda'),
(187, '590', 'BL', 'Saint Barthelemy'),
(188, '290', 'SH', 'Saint Helena'),
(189, '1869', 'KN', 'Saint Kitts and Nevis'),
(190, '1758', 'LC', 'Saint Lucia'),
(191, '590', 'MF', 'Saint Martin'),
(192, '508', 'PM', 'Saint Pierre and Miquelon'),
(193, '1784', 'VC', 'Saint Vincent and the Grenadines'),
(194, '684', 'WS', 'Samoa'),
(195, '378', 'SM', 'San Marino'),
(196, '239', 'ST', 'Sao Tome and Principe'),
(197, '966', 'SA', 'Saudi Arabia'),
(198, '221', 'SN', 'Senegal'),
(199, '381', 'RS', 'Serbia'),
(200, '381', 'CS', 'Serbia and Montenegro'),
(201, '248', 'SC', 'Seychelles'),
(202, '232', 'SL', 'Sierra Leone'),
(203, '65', 'SG', 'Singapore'),
(204, '1', 'SX', 'Sint Maarten'),
(205, '421', 'SK', 'Slovakia'),
(206, '386', 'SI', 'Slovenia'),
(207, '677', 'SB', 'Solomon Islands'),
(208, '252', 'SO', 'Somalia'),
(209, '27', 'ZA', 'South Africa'),
(210, '500', 'GS', 'South Georgia and the South Sandwich Islands'),
(211, '211', 'SS', 'South Sudan'),
(212, '34', 'ES', 'Spain'),
(213, '94', 'LK', 'Sri Lanka'),
(214, '249', 'SD', 'Sudan'),
(215, '597', 'SR', 'Suriname'),
(216, '47', 'SJ', 'Svalbard and Jan Mayen'),
(217, '268', 'SZ', 'Swaziland'),
(218, '46', 'SE', 'Sweden'),
(219, '41', 'CH', 'Switzerland'),
(220, '963', 'SY', 'Syrian Arab Republic'),
(221, '886', 'TW', 'Taiwan, Province of China'),
(222, '992', 'TJ', 'Tajikistan'),
(223, '255', 'TZ', 'Tanzania, United Republic of'),
(224, '66', 'TH', 'Thailand'),
(225, '670', 'TL', 'Timor-Leste'),
(226, '228', 'TG', 'Togo'),
(227, '690', 'TK', 'Tokelau'),
(228, '676', 'TO', 'Tonga'),
(229, '1868', 'TT', 'Trinidad and Tobago'),
(230, '216', 'TN', 'Tunisia'),
(231, '90', 'TR', 'Turkey'),
(232, '7370', 'TM', 'Turkmenistan'),
(233, '1649', 'TC', 'Turks and Caicos Islands'),
(234, '688', 'TV', 'Tuvalu'),
(235, '256', 'UG', 'Uganda'),
(236, '380', 'UA', 'Ukraine'),
(237, '971', 'AE', 'United Arab Emirates'),
(238, '44', 'GB', 'United Kingdom'),
(239, '1', 'US', 'United States'),
(240, '1', 'UM', 'United States Minor Outlying Islands'),
(241, '598', 'UY', 'Uruguay'),
(242, '998', 'UZ', 'Uzbekistan'),
(243, '678', 'VU', 'Vanuatu'),
(244, '58', 'VE', 'Venezuela'),
(245, '84', 'VN', 'Viet Nam'),
(246, '1284', 'VG', 'Virgin Islands, British'),
(247, '1340', 'VI', 'Virgin Islands, U.s.'),
(248, '681', 'WF', 'Wallis and Futuna'),
(249, '212', 'EH', 'Western Sahara'),
(250, '967', 'YE', 'Yemen'),
(251, '260', 'ZM', 'Zambia'),
(252, '263', 'ZW', 'Zimbabwe');

-- --------------------------------------------------------

--
-- Table structure for table `country_name`
--

CREATE TABLE `country_name` (
  `id` int(11) UNSIGNED NOT NULL,
  `country_id` int(11) UNSIGNED NOT NULL,
  `code2l` varchar(2) NOT NULL DEFAULT '' COMMENT 'ISO 2-letter code',
  `language` varchar(5) NOT NULL DEFAULT '' COMMENT 'Language code (ie. pt-pt)',
  `name` varchar(255) DEFAULT NULL,
  `name_official` varchar(255) DEFAULT NULL,
  `source` varchar(255) DEFAULT NULL COMMENT 'Data source'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_general_ci;

--
-- Dumping data for table `country_name`
--

INSERT INTO `country_name` (`id`, `country_id`, `code2l`, `language`, `name`, `name_official`, `source`) VALUES
(1, 1, 'AF', 'ar', 'أفغانستان', 'جمهورية أفغانستان الإسلامية ', 'http://termportal.fao.org/faonocs/appl/'),
(2, 1, 'AF', 'en', 'Afghanistan', 'The Islamic Republic of Afghanistan', 'http://termportal.fao.org/faonocs/appl/'),
(3, 1, 'AF', 'es', 'Afganistán', 'la República Islámica del Afganistán', 'http://termportal.fao.org/faonocs/appl/'),
(4, 1, 'AF', 'fr', 'Afghanistan', 'la République islamique d\'Afghanistan', 'http://termportal.fao.org/faonocs/appl/'),
(5, 1, 'AF', 'it', 'Afghanistan', 'Repubblica Islamica di Afghanistan  ', 'http://termportal.fao.org/faonocs/appl/'),
(6, 1, 'AF', 'zh', '阿富汗', '阿富汗伊斯兰共和国', 'http://termportal.fao.org/faonocs/appl/'),
(7, 1, 'AF', 'ru', 'Афганистан', 'Исламская Республика Афганистан', 'http://termportal.fao.org/faonocs/appl/'),
(8, 5, 'AO', 'ar', 'أنغولا', 'أنغولا جمهورية ', 'http://termportal.fao.org/faonocs/appl/'),
(9, 5, 'AO', 'en', 'Angola', 'the Republic of Angola', 'http://termportal.fao.org/faonocs/appl/'),
(10, 5, 'AO', 'es', 'Angola', 'la República de Angola', 'http://termportal.fao.org/faonocs/appl/'),
(11, 5, 'AO', 'fr', 'Angola', 'la République d\'Angola', 'http://termportal.fao.org/faonocs/appl/'),
(12, 5, 'AO', 'it', 'Angola', 'Repubblica d\'Angola', 'http://termportal.fao.org/faonocs/appl/'),
(13, 5, 'AO', 'zh', '安哥拉', '安哥拉共和国', 'http://termportal.fao.org/faonocs/appl/'),
(14, 5, 'AO', 'ru', 'Ангола', 'Республика Ангола', 'http://termportal.fao.org/faonocs/appl/'),
(15, 2, 'AL', 'ar', 'ألبانيا', 'ألبانيا جمهورية ', 'http://termportal.fao.org/faonocs/appl/'),
(16, 2, 'AL', 'en', 'Albania', 'the Republic of Albania', 'http://termportal.fao.org/faonocs/appl/'),
(17, 2, 'AL', 'es', 'Albania', 'la República de Albania', 'http://termportal.fao.org/faonocs/appl/'),
(18, 2, 'AL', 'fr', 'Albanie', 'la République d\'Albanie', 'http://termportal.fao.org/faonocs/appl/'),
(19, 2, 'AL', 'it', 'Albania', 'Repubblica d\'Albania', 'http://termportal.fao.org/faonocs/appl/'),
(20, 2, 'AL', 'zh', '阿尔巴尼亚', '阿尔巴尼亚共和国', 'http://termportal.fao.org/faonocs/appl/'),
(21, 2, 'AL', 'ru', 'Албания', 'Республика Албания', 'http://termportal.fao.org/faonocs/appl/'),
(22, 4, 'AD', 'ar', 'أندورا', 'أندورا إمارة ', 'http://termportal.fao.org/faonocs/appl/'),
(23, 4, 'AD', 'en', 'Andorra', 'the Principality of Andorra', 'http://termportal.fao.org/faonocs/appl/'),
(24, 4, 'AD', 'es', 'Andorra', 'el Principado de Andorra', 'http://termportal.fao.org/faonocs/appl/'),
(25, 4, 'AD', 'fr', 'Andorre', 'la Principauté d\'Andorre', 'http://termportal.fao.org/faonocs/appl/'),
(26, 4, 'AD', 'it', 'Andorra', 'Principato d\'Andorra', 'http://termportal.fao.org/faonocs/appl/'),
(27, 4, 'AD', 'zh', '安道尔', '安道尔公国', 'http://termportal.fao.org/faonocs/appl/'),
(28, 4, 'AD', 'ru', 'Андорра', 'Княжество Андорра', 'http://termportal.fao.org/faonocs/appl/'),
(29, 173, 'AE', 'ar', 'المتحدة العربية الإمارات ', 'المتحدة العربية الإمارات ', 'http://termportal.fao.org/faonocs/appl/'),
(30, 173, 'AE', 'en', 'United Arab Emirates', 'the United Arab Emirates', 'http://termportal.fao.org/faonocs/appl/'),
(31, 173, 'AE', 'es', 'Emiratos Árabes Unidos', 'los Emiratos Árabes Unidos', 'http://termportal.fao.org/faonocs/appl/'),
(32, 173, 'AE', 'fr', 'Émirats arabes unis', 'les Émirats arabes unis', 'http://termportal.fao.org/faonocs/appl/'),
(33, 173, 'AE', 'it', 'Emirati arabi uniti', 'Emirati arabi uniti', 'http://termportal.fao.org/faonocs/appl/'),
(34, 173, 'AE', 'zh', '阿拉伯联合酋长国', '阿拉伯联合酋长国', 'http://termportal.fao.org/faonocs/appl/'),
(35, 173, 'AE', 'ru', 'Объединенные Арабские Эмираты', 'Объединенные Арабские Эмираты', 'http://termportal.fao.org/faonocs/appl/'),
(36, 7, 'AR', 'ar', 'الأرجنتين', 'جمهورية الأرجنتين ', 'http://termportal.fao.org/faonocs/appl/'),
(37, 7, 'AR', 'en', 'Argentina', 'the Argentine Republic', 'http://termportal.fao.org/faonocs/appl/'),
(38, 7, 'AR', 'es', 'Argentina', 'la República Argentina', 'http://termportal.fao.org/faonocs/appl/'),
(39, 7, 'AR', 'fr', 'Argentine', 'la République argentine', 'http://termportal.fao.org/faonocs/appl/'),
(40, 7, 'AR', 'it', 'Argentina', 'Repubblica argentina', 'http://termportal.fao.org/faonocs/appl/'),
(41, 7, 'AR', 'zh', '阿根廷', '阿根廷共和国', 'http://termportal.fao.org/faonocs/appl/'),
(42, 7, 'AR', 'ru', 'Аргентина', 'Аргентинская Республика', 'http://termportal.fao.org/faonocs/appl/'),
(43, 8, 'AM', 'ar', 'أرمينيا', 'أرمينيا جمهورية ', 'http://termportal.fao.org/faonocs/appl/'),
(44, 8, 'AM', 'en', 'Armenia', 'the Republic of Armenia', 'http://termportal.fao.org/faonocs/appl/'),
(45, 8, 'AM', 'es', 'Armenia', 'la República de Armenia', 'http://termportal.fao.org/faonocs/appl/'),
(46, 8, 'AM', 'fr', 'Arménie', 'la République d\'Arménie', 'http://termportal.fao.org/faonocs/appl/'),
(47, 8, 'AM', 'it', 'Armenia', 'Repubblica d\'Armenia', 'http://termportal.fao.org/faonocs/appl/'),
(48, 8, 'AM', 'zh', '亚美尼亚', '亚美尼亚共和国', 'http://termportal.fao.org/faonocs/appl/'),
(49, 8, 'AM', 'ru', 'Армения', 'Республика Армения', 'http://termportal.fao.org/faonocs/appl/'),
(50, 6, 'AG', 'ar', 'أنتيغوا وبربودا ', 'أنتيغوا وبربودا ', 'http://termportal.fao.org/faonocs/appl/'),
(51, 6, 'AG', 'en', 'Antigua and Barbuda', 'Antigua and Barbuda', 'http://termportal.fao.org/faonocs/appl/'),
(52, 6, 'AG', 'es', 'Antigua y Barbuda', 'Antigua y Barbuda', 'http://termportal.fao.org/faonocs/appl/'),
(53, 6, 'AG', 'fr', 'Antigua-et-Barbuda', 'Antigua-et-Barbuda', 'http://termportal.fao.org/faonocs/appl/'),
(54, 6, 'AG', 'it', 'Antigua e Barbuda', 'Antigua e Barbuda', 'http://termportal.fao.org/faonocs/appl/'),
(55, 6, 'AG', 'zh', '安提瓜和巴布达', '安提瓜和巴布达', 'http://termportal.fao.org/faonocs/appl/'),
(56, 6, 'AG', 'ru', 'Антигуа и Барбуда', 'Антигуа и Барбуда', 'http://termportal.fao.org/faonocs/appl/'),
(57, 9, 'AU', 'ar', 'أستراليا', 'أستراليا', 'http://termportal.fao.org/faonocs/appl/'),
(58, 9, 'AU', 'en', 'Australia', 'Australia', 'http://termportal.fao.org/faonocs/appl/'),
(59, 9, 'AU', 'es', 'Australia', 'Australia', 'http://termportal.fao.org/faonocs/appl/'),
(60, 9, 'AU', 'fr', 'Australie', 'l\'Australie', 'http://termportal.fao.org/faonocs/appl/'),
(61, 9, 'AU', 'it', 'Australia', 'Australia', 'http://termportal.fao.org/faonocs/appl/'),
(62, 9, 'AU', 'zh', '澳大利亚', '澳大利亚', 'http://termportal.fao.org/faonocs/appl/'),
(63, 9, 'AU', 'ru', 'Австралия', 'Австралия', 'http://termportal.fao.org/faonocs/appl/'),
(64, 10, 'AT', 'ar', 'النمسا', 'النمسا جمهورية ', 'http://termportal.fao.org/faonocs/appl/'),
(65, 10, 'AT', 'en', 'Austria', 'the Republic of Austria', 'http://termportal.fao.org/faonocs/appl/'),
(66, 10, 'AT', 'es', 'Austria', 'la República de Austria', 'http://termportal.fao.org/faonocs/appl/'),
(67, 10, 'AT', 'fr', 'Autriche', 'la République d\'Autriche', 'http://termportal.fao.org/faonocs/appl/'),
(68, 10, 'AT', 'it', 'Austria', 'Repubblica d\'Austria', 'http://termportal.fao.org/faonocs/appl/'),
(69, 10, 'AT', 'zh', '奥地利', '奥地利共和国', 'http://termportal.fao.org/faonocs/appl/'),
(70, 10, 'AT', 'ru', 'Австрия', 'Австрийская Республика', 'http://termportal.fao.org/faonocs/appl/'),
(71, 11, 'AZ', 'ar', 'أذربيجان', 'الجمهورية الأذربيجانية ', 'http://termportal.fao.org/faonocs/appl/'),
(72, 11, 'AZ', 'en', 'Azerbaijan', 'the Republic of Azerbaijan', 'http://termportal.fao.org/faonocs/appl/'),
(73, 11, 'AZ', 'es', 'Azerbaiyán', 'la República de Azerbaiyán', 'http://termportal.fao.org/faonocs/appl/'),
(74, 11, 'AZ', 'fr', 'Azerbaïdjan', 'la République d\'Azerbaïdjan', 'http://termportal.fao.org/faonocs/appl/'),
(75, 11, 'AZ', 'it', 'Azerbaigian', 'Repubblica dell\'Azerbaigian', 'http://termportal.fao.org/faonocs/appl/'),
(76, 11, 'AZ', 'zh', '阿塞拜疆', '阿塞拜疆共和国', 'http://termportal.fao.org/faonocs/appl/'),
(77, 11, 'AZ', 'ru', 'Азербайджан', 'Азербайджанская Республика', 'http://termportal.fao.org/faonocs/appl/'),
(78, 27, 'BI', 'ar', 'بوروندي', 'جمهورية بوروندي ', 'http://termportal.fao.org/faonocs/appl/'),
(79, 27, 'BI', 'en', 'Burundi', 'the Republic of Burundi', 'http://termportal.fao.org/faonocs/appl/'),
(80, 27, 'BI', 'es', 'Burundi', 'la República de Burundi', 'http://termportal.fao.org/faonocs/appl/'),
(81, 27, 'BI', 'fr', 'Burundi', 'la République du Burundi', 'http://termportal.fao.org/faonocs/appl/'),
(82, 27, 'BI', 'it', 'Burundi', 'Repubblica del Burundi', 'http://termportal.fao.org/faonocs/appl/'),
(83, 27, 'BI', 'zh', '布隆迪', '布隆迪共和国', 'http://termportal.fao.org/faonocs/appl/'),
(84, 27, 'BI', 'ru', 'Бурунди', 'Республика Бурунди', 'http://termportal.fao.org/faonocs/appl/'),
(85, 17, 'BE', 'ar', 'بلجيكا', 'بلجيكا مملكة ', 'http://termportal.fao.org/faonocs/appl/'),
(86, 17, 'BE', 'en', 'Belgium', 'the Kingdom of Belgium', 'http://termportal.fao.org/faonocs/appl/'),
(87, 17, 'BE', 'es', 'Bélgica', 'el Reino de Bélgica', 'http://termportal.fao.org/faonocs/appl/'),
(88, 17, 'BE', 'fr', 'Belgique', 'le Royaume de Belgique', 'http://termportal.fao.org/faonocs/appl/'),
(89, 17, 'BE', 'it', 'Belgio', 'Regno del Belgio', 'http://termportal.fao.org/faonocs/appl/'),
(90, 17, 'BE', 'zh', '比利时', '比利时王国', 'http://termportal.fao.org/faonocs/appl/'),
(91, 17, 'BE', 'ru', 'Бельгия', 'Королевство Бельгия', 'http://termportal.fao.org/faonocs/appl/'),
(92, 19, 'BJ', 'ar', 'بنن', 'جمهورية بنن ', 'http://termportal.fao.org/faonocs/appl/'),
(93, 19, 'BJ', 'en', 'Benin', 'the Republic of Benin', 'http://termportal.fao.org/faonocs/appl/'),
(94, 19, 'BJ', 'es', 'Benin', 'la República de Benin', 'http://termportal.fao.org/faonocs/appl/'),
(95, 19, 'BJ', 'fr', 'Bénin', 'la République du Bénin', 'http://termportal.fao.org/faonocs/appl/'),
(96, 19, 'BJ', 'it', 'Benin', 'Repubblica del Benin', 'http://termportal.fao.org/faonocs/appl/'),
(97, 19, 'BJ', 'zh', '贝 宁', '贝宁共和国', 'http://termportal.fao.org/faonocs/appl/'),
(98, 19, 'BJ', 'ru', 'Бенин', 'Республика Бенин', 'http://termportal.fao.org/faonocs/appl/'),
(99, 26, 'BF', 'ar', 'بوركينا فاسو ', 'بوركينا فاسو ', 'http://termportal.fao.org/faonocs/appl/'),
(100, 26, 'BF', 'en', 'Burkina Faso', 'Burkina Faso', 'http://termportal.fao.org/faonocs/appl/'),
(101, 26, 'BF', 'es', 'Burkina Faso', 'Burkina Faso', 'http://termportal.fao.org/faonocs/appl/'),
(102, 26, 'BF', 'fr', 'Burkina Faso', 'le Burkina Faso', 'http://termportal.fao.org/faonocs/appl/'),
(103, 26, 'BF', 'it', 'Burkina Faso', 'Burkina Faso', 'http://termportal.fao.org/faonocs/appl/'),
(104, 26, 'BF', 'zh', '布基纳法索', '布基纳法索', 'http://termportal.fao.org/faonocs/appl/'),
(105, 26, 'BF', 'ru', 'Буркина-Фасо', 'Буркина-Фасо', 'http://termportal.fao.org/faonocs/appl/'),
(106, 14, 'BD', 'ar', 'بنغلاديش', 'الشعبية بنغلاديش جمهورية ', 'http://termportal.fao.org/faonocs/appl/'),
(107, 14, 'BD', 'en', 'Bangladesh', 'the People\'s Republic of Bangladesh', 'http://termportal.fao.org/faonocs/appl/'),
(108, 14, 'BD', 'es', 'Bangladesh', 'la República Popular de Bangladesh', 'http://termportal.fao.org/faonocs/appl/'),
(109, 14, 'BD', 'fr', 'Bangladesh', 'la République populaire du Bangladesh', 'http://termportal.fao.org/faonocs/appl/'),
(110, 14, 'BD', 'it', 'Bangladesh', 'Repubblica popolare del Bangladesh', 'http://termportal.fao.org/faonocs/appl/'),
(111, 14, 'BD', 'zh', '孟加拉国', '孟加拉人民共和国', 'http://termportal.fao.org/faonocs/appl/'),
(112, 14, 'BD', 'ru', 'Бангладеш', 'Народная Республика Бангладеш', 'http://termportal.fao.org/faonocs/appl/'),
(113, 25, 'BG', 'ar', 'بلغاريا', 'جمهورية بلغاريا ', 'http://termportal.fao.org/faonocs/appl/'),
(114, 25, 'BG', 'en', 'Bulgaria', 'the Republic of Bulgaria', 'http://termportal.fao.org/faonocs/appl/'),
(115, 25, 'BG', 'es', 'Bulgaria', 'la República de Bulgaria', 'http://termportal.fao.org/faonocs/appl/'),
(116, 25, 'BG', 'fr', 'Bulgarie', 'la République de Bulgarie', 'http://termportal.fao.org/faonocs/appl/'),
(117, 25, 'BG', 'it', 'Bulgaria', 'Repubblica di Bulgaria', 'http://termportal.fao.org/faonocs/appl/'),
(118, 25, 'BG', 'zh', '保加利亚', '保加利亚共和国', 'http://termportal.fao.org/faonocs/appl/'),
(119, 25, 'BG', 'ru', 'Болгария', 'Республика Болгария', 'http://termportal.fao.org/faonocs/appl/'),
(120, 13, 'BH', 'ar', 'البحرين', 'مملكة البحرين ', 'http://termportal.fao.org/faonocs/appl/'),
(121, 13, 'BH', 'en', 'Bahrain', 'the Kingdom of Bahrain', 'http://termportal.fao.org/faonocs/appl/'),
(122, 13, 'BH', 'es', 'Bahrein', 'el Reino de Bahrein', 'http://termportal.fao.org/faonocs/appl/'),
(123, 13, 'BH', 'fr', 'Bahreïn', 'le Royaume de Bahreïn', 'http://termportal.fao.org/faonocs/appl/'),
(124, 13, 'BH', 'it', 'Bahrein', 'Regno del Bahrein', 'http://termportal.fao.org/faonocs/appl/'),
(125, 13, 'BH', 'zh', '巴 林', '巴林王国', 'http://termportal.fao.org/faonocs/appl/'),
(126, 13, 'BH', 'ru', 'Бахрейн', 'Королевство Бахрейн', 'http://termportal.fao.org/faonocs/appl/'),
(127, 12, 'BS', 'ar', 'البهاما جزر ', 'البهاما جزر كمنولث ', 'http://termportal.fao.org/faonocs/appl/'),
(128, 12, 'BS', 'en', 'Bahamas', 'the Commonwealth of the Bahamas', 'http://termportal.fao.org/faonocs/appl/'),
(129, 12, 'BS', 'es', 'Bahamas', 'el Commonwealth de las Bahamas', 'http://termportal.fao.org/faonocs/appl/'),
(130, 12, 'BS', 'fr', 'Bahamas', 'le Commonwealth des Bahamas', 'http://termportal.fao.org/faonocs/appl/'),
(131, 12, 'BS', 'it', 'Bahamas', 'Commonwealth delle Bahamas', 'http://termportal.fao.org/faonocs/appl/'),
(132, 12, 'BS', 'zh', '巴哈马', '巴哈马国', 'http://termportal.fao.org/faonocs/appl/'),
(133, 12, 'BS', 'ru', 'Багамские Острова', 'Содружество Багамских Островов', 'http://termportal.fao.org/faonocs/appl/'),
(134, 21, 'BA', 'ar', 'والهرسك البوسنة ', 'والهرسك البوسنة ', 'http://termportal.fao.org/faonocs/appl/'),
(135, 21, 'BA', 'en', 'Bosnia and Herzegovina', 'Bosnia and Herzegovina', 'http://termportal.fao.org/faonocs/appl/'),
(136, 21, 'BA', 'es', 'Bosnia y Herzegovina', 'Bosnia y Herzegovina', 'http://termportal.fao.org/faonocs/appl/'),
(137, 21, 'BA', 'fr', 'Bosnie-Herzégovine', 'la Bosnie-Herzégovine', 'http://termportal.fao.org/faonocs/appl/'),
(138, 21, 'BA', 'it', 'Bosnia-Erzegovina', 'Bosnia-Erzegovina', 'http://termportal.fao.org/faonocs/appl/'),
(139, 21, 'BA', 'zh', '波斯尼亚和黑塞哥维那', '波斯尼亚和黑塞哥维那', 'http://termportal.fao.org/faonocs/appl/'),
(140, 21, 'BA', 'ru', 'Босния и Герцеговина', 'Босния и Герцеговина', 'http://termportal.fao.org/faonocs/appl/'),
(141, 16, 'BY', 'ar', 'بيلاروس', 'بيلاروس جمهورية ', 'http://termportal.fao.org/faonocs/appl/'),
(142, 16, 'BY', 'en', 'Belarus', 'the Republic of Belarus', 'http://termportal.fao.org/faonocs/appl/'),
(143, 16, 'BY', 'es', 'Belarús', 'la República de Belarús', 'http://termportal.fao.org/faonocs/appl/'),
(144, 16, 'BY', 'fr', 'Bélarus', 'la République du Bélarus', 'http://termportal.fao.org/faonocs/appl/'),
(145, 16, 'BY', 'it', 'Bielorussia', 'Repubblica di Bielorussia', 'http://termportal.fao.org/faonocs/appl/'),
(146, 16, 'BY', 'zh', '白俄罗斯', '白俄罗斯共和国', 'http://termportal.fao.org/faonocs/appl/'),
(147, 16, 'BY', 'ru', 'Беларусь', 'Республика Беларусь', 'http://termportal.fao.org/faonocs/appl/'),
(148, 18, 'BZ', 'ar', 'بليز', 'بليز', 'http://termportal.fao.org/faonocs/appl/'),
(149, 18, 'BZ', 'en', 'Belize', 'Belize', 'http://termportal.fao.org/faonocs/appl/'),
(150, 18, 'BZ', 'es', 'Belice', 'Belice', 'http://termportal.fao.org/faonocs/appl/'),
(151, 18, 'BZ', 'fr', 'Belize', 'le Belize', 'http://termportal.fao.org/faonocs/appl/'),
(152, 18, 'BZ', 'it', 'Belize', 'Belize', 'http://termportal.fao.org/faonocs/appl/'),
(153, 18, 'BZ', 'zh', '伯利兹', '伯利兹', 'http://termportal.fao.org/faonocs/appl/'),
(154, 18, 'BZ', 'ru', 'Белиз', 'Белиз', 'http://termportal.fao.org/faonocs/appl/'),
(155, 182, 'BO', 'ar', 'بوليفيا - دولة - المتعددة القوميات ', 'دولة بوليفيا المتعددة القوميات ', 'http://termportal.fao.org/faonocs/appl/'),
(156, 182, 'BO', 'en', 'Bolivia (Plurinational State of)', 'the Plurinational State of Bolivia', 'http://termportal.fao.org/faonocs/appl/'),
(157, 182, 'BO', 'es', 'Bolivia (Estado Plurinacional de)', 'Estado Plurinacional de Bolivia', 'http://termportal.fao.org/faonocs/appl/'),
(158, 182, 'BO', 'fr', 'Bolivie (État plurinational de)', 'l\'État plurinational de Bolivie', 'http://termportal.fao.org/faonocs/appl/'),
(159, 182, 'BO', 'it', 'Bolivia (Stato plurinazionale della)', 'Stato plurinazionale della Bolivia', 'http://termportal.fao.org/faonocs/appl/'),
(160, 182, 'BO', 'zh', '玻利维亚（多民族国）', '玻利维亚多民族国', 'http://termportal.fao.org/faonocs/appl/'),
(161, 182, 'BO', 'ru', 'Боливия (Многонациональное Государство)', 'Многонациональное Государство Боливия', 'http://termportal.fao.org/faonocs/appl/'),
(162, 23, 'BR', 'ar', 'البرازيل', 'الجمهورية الاتحادية البرازيلية ', 'http://termportal.fao.org/faonocs/appl/'),
(163, 23, 'BR', 'en', 'Brazil', 'the Federative Republic of Brazil', 'http://termportal.fao.org/faonocs/appl/'),
(164, 23, 'BR', 'es', 'Brasil', 'la República Federativa del Brasil', 'http://termportal.fao.org/faonocs/appl/'),
(165, 23, 'BR', 'fr', 'Brésil', 'la République fédérative du Brésil', 'http://termportal.fao.org/faonocs/appl/'),
(166, 23, 'BR', 'it', 'Brasile', 'Repubblica federativa del Brasile', 'http://termportal.fao.org/faonocs/appl/'),
(167, 23, 'BR', 'zh', '巴 西', '巴西联邦共和国', 'http://termportal.fao.org/faonocs/appl/'),
(168, 23, 'BR', 'ru', 'Бразилия', 'Федеративная Республика Бразилия', 'http://termportal.fao.org/faonocs/appl/'),
(169, 15, 'BB', 'ar', 'بربادوس', 'بربادوس', 'http://termportal.fao.org/faonocs/appl/'),
(170, 15, 'BB', 'en', 'Barbados', 'Barbados', 'http://termportal.fao.org/faonocs/appl/'),
(171, 15, 'BB', 'es', 'Barbados', 'Barbados', 'http://termportal.fao.org/faonocs/appl/'),
(172, 15, 'BB', 'fr', 'Barbade', 'la Barbade', 'http://termportal.fao.org/faonocs/appl/'),
(173, 15, 'BB', 'it', 'Barbados', 'Barbados', 'http://termportal.fao.org/faonocs/appl/'),
(174, 15, 'BB', 'zh', '巴巴多斯', '巴巴多斯', 'http://termportal.fao.org/faonocs/appl/'),
(175, 15, 'BB', 'ru', 'Барбадос', 'Барбадос', 'http://termportal.fao.org/faonocs/appl/'),
(176, 24, 'BN', 'ar', 'السلام دار برونى ', 'السلام دار بروني ', 'http://termportal.fao.org/faonocs/appl/'),
(177, 24, 'BN', 'en', 'Brunei Darussalam', 'Brunei Darussalam', 'http://termportal.fao.org/faonocs/appl/'),
(178, 24, 'BN', 'es', 'Brunei Darussalam', 'Brunei Darussalam', 'http://termportal.fao.org/faonocs/appl/'),
(179, 24, 'BN', 'fr', 'Brunéi Darussalam', 'le Brunéi Darussalam', 'http://termportal.fao.org/faonocs/appl/'),
(180, 24, 'BN', 'it', 'Brunei', 'Stato di Brunei Darussalam', 'http://termportal.fao.org/faonocs/appl/'),
(181, 24, 'BN', 'zh', '文莱达鲁萨兰国', '文莱达鲁萨兰国', 'http://termportal.fao.org/faonocs/appl/'),
(182, 24, 'BN', 'ru', 'Бруней-Даруссалам', 'Бруней-Даруссалам', 'http://termportal.fao.org/faonocs/appl/'),
(183, 20, 'BT', 'ar', 'بوتان', 'بوتان مملكة ', 'http://termportal.fao.org/faonocs/appl/'),
(184, 20, 'BT', 'en', 'Bhutan', 'the Kingdom of Bhutan', 'http://termportal.fao.org/faonocs/appl/'),
(185, 20, 'BT', 'es', 'Bhután', 'el Reino de Bhután', 'http://termportal.fao.org/faonocs/appl/'),
(186, 20, 'BT', 'fr', 'Bhoutan', 'le Royaume du Bhoutan', 'http://termportal.fao.org/faonocs/appl/'),
(187, 20, 'BT', 'it', 'Bhutan', 'Regno del Bhutan', 'http://termportal.fao.org/faonocs/appl/'),
(188, 20, 'BT', 'zh', '不 丹', '不丹王国', 'http://termportal.fao.org/faonocs/appl/'),
(189, 20, 'BT', 'ru', 'Бутан', 'Королевство Бутан', 'http://termportal.fao.org/faonocs/appl/'),
(190, 22, 'BW', 'ar', 'بوتسوانا', 'بوتسوانا جمهورية ', 'http://termportal.fao.org/faonocs/appl/'),
(191, 22, 'BW', 'en', 'Botswana', 'the Republic of Botswana', 'http://termportal.fao.org/faonocs/appl/'),
(192, 22, 'BW', 'es', 'Botswana', 'la República de Botswana', 'http://termportal.fao.org/faonocs/appl/'),
(193, 22, 'BW', 'fr', 'Botswana', 'la République du Botswana', 'http://termportal.fao.org/faonocs/appl/'),
(194, 22, 'BW', 'it', 'Botswana', 'Repubblica del Botswana', 'http://termportal.fao.org/faonocs/appl/'),
(195, 22, 'BW', 'zh', '博茨瓦纳', '博茨瓦纳共和国', 'http://termportal.fao.org/faonocs/appl/'),
(196, 22, 'BW', 'ru', 'Ботсвана', 'Республика Ботсвана', 'http://termportal.fao.org/faonocs/appl/'),
(197, 32, 'CF', 'ar', 'الوسطى أفريقيا جمهورية ', 'الوسطى أفريقيا جمهورية ', 'http://termportal.fao.org/faonocs/appl/'),
(198, 32, 'CF', 'en', 'Central African Republic', 'the Central African Republic', 'http://termportal.fao.org/faonocs/appl/'),
(199, 32, 'CF', 'es', 'República Centroafricana', 'la República Centroafricana', 'http://termportal.fao.org/faonocs/appl/'),
(200, 32, 'CF', 'fr', 'République centrafricaine', 'la République centrafricaine', 'http://termportal.fao.org/faonocs/appl/'),
(201, 32, 'CF', 'it', 'Repubblica centrafricana', 'Repubblica centrafricana', 'http://termportal.fao.org/faonocs/appl/'),
(202, 32, 'CF', 'zh', '中非共和国', '中非共和国', 'http://termportal.fao.org/faonocs/appl/'),
(203, 32, 'CF', 'ru', 'Центральноафриканская Республика', 'Центральноафриканская Республика', 'http://termportal.fao.org/faonocs/appl/'),
(204, 30, 'CA', 'ar', 'كندا', 'كندا', 'http://termportal.fao.org/faonocs/appl/'),
(205, 30, 'CA', 'en', 'Canada', 'Canada', 'http://termportal.fao.org/faonocs/appl/'),
(206, 30, 'CA', 'es', 'Canadá', 'el Canadá', 'http://termportal.fao.org/faonocs/appl/'),
(207, 30, 'CA', 'fr', 'Canada', 'le Canada', 'http://termportal.fao.org/faonocs/appl/'),
(208, 30, 'CA', 'it', 'Canada', 'Canada', 'http://termportal.fao.org/faonocs/appl/'),
(209, 30, 'CA', 'zh', '加拿大', '加拿大', 'http://termportal.fao.org/faonocs/appl/'),
(210, 30, 'CA', 'ru', 'Канада', 'Канада', 'http://termportal.fao.org/faonocs/appl/'),
(211, 159, 'CH', 'ar', 'سويسرا', 'الاتحاد السويسري ', 'http://termportal.fao.org/faonocs/appl/'),
(212, 159, 'CH', 'en', 'Switzerland', 'the Swiss Confederation', 'http://termportal.fao.org/faonocs/appl/'),
(213, 159, 'CH', 'es', 'Suiza', 'la Confederación Suiza', 'http://termportal.fao.org/faonocs/appl/'),
(214, 159, 'CH', 'fr', 'Suisse', 'la Confédération suisse', 'http://termportal.fao.org/faonocs/appl/'),
(215, 159, 'CH', 'it', 'Svizzera', 'Confederazione svizzera', 'http://termportal.fao.org/faonocs/appl/'),
(216, 159, 'CH', 'zh', '瑞 士', '瑞士联邦', 'http://termportal.fao.org/faonocs/appl/'),
(217, 159, 'CH', 'ru', 'Швейцария', 'Швейцарская Конфедерация', 'http://termportal.fao.org/faonocs/appl/'),
(218, 34, 'CL', 'ar', 'شيلى', 'جمهورية شيلى ', 'http://termportal.fao.org/faonocs/appl/'),
(219, 34, 'CL', 'en', 'Chile', 'the Republic of Chile', 'http://termportal.fao.org/faonocs/appl/'),
(220, 34, 'CL', 'es', 'Chile', 'la República de Chile', 'http://termportal.fao.org/faonocs/appl/'),
(221, 34, 'CL', 'fr', 'Chili', 'la République du Chili', 'http://termportal.fao.org/faonocs/appl/'),
(222, 34, 'CL', 'it', 'Cile', 'Repubblica del Cile', 'http://termportal.fao.org/faonocs/appl/'),
(223, 34, 'CL', 'zh', '智 利', '智利共和国', 'http://termportal.fao.org/faonocs/appl/'),
(224, 34, 'CL', 'ru', 'Чили', 'Республика Чили', 'http://termportal.fao.org/faonocs/appl/'),
(225, 35, 'CN', 'ar', 'الصين', 'الشعبية الصين جمهورية ', 'http://termportal.fao.org/faonocs/appl/'),
(226, 35, 'CN', 'en', 'China', 'the People\'s Republic of China', 'http://termportal.fao.org/faonocs/appl/'),
(227, 35, 'CN', 'es', 'China', 'la República Popular China', 'http://termportal.fao.org/faonocs/appl/'),
(228, 35, 'CN', 'fr', 'Chine', 'la République populaire de Chine', 'http://termportal.fao.org/faonocs/appl/'),
(229, 35, 'CN', 'it', 'Cina', 'Repubblica popolare cinese', 'http://termportal.fao.org/faonocs/appl/'),
(230, 35, 'CN', 'zh', '中 国', '中华人民共和国', 'http://termportal.fao.org/faonocs/appl/'),
(231, 35, 'CN', 'ru', 'Китай', 'Китайская Народная Республика', 'http://termportal.fao.org/faonocs/appl/'),
(232, 44, 'CI', 'ar', 'ديفوار كوت ', 'ديفوار كوت جمهورية ', 'http://termportal.fao.org/faonocs/appl/'),
(233, 44, 'CI', 'en', 'Côte d\'Ivoire', 'the Republic of Côte d\'Ivoire', 'http://termportal.fao.org/faonocs/appl/'),
(234, 44, 'CI', 'es', 'Côte d\'Ivoire', 'la República de Côte d\'Ivoire', 'http://termportal.fao.org/faonocs/appl/'),
(235, 44, 'CI', 'fr', 'Côte d\'Ivoire', 'la République de Côte d\'Ivoire', 'http://termportal.fao.org/faonocs/appl/'),
(236, 44, 'CI', 'it', 'Côte d`Ivoire', 'Repubblica della Côte d\'Ivoire', 'http://termportal.fao.org/faonocs/appl/'),
(237, 44, 'CI', 'zh', '科特迪瓦', '科特迪瓦共和国', 'http://termportal.fao.org/faonocs/appl/'),
(238, 44, 'CI', 'ru', 'Кот-д`Ивуар', 'Республика Кот-д`Ивуар', 'http://termportal.fao.org/faonocs/appl/'),
(239, 29, 'CM', 'ar', 'الكاميرون', 'جمهورية الكاميرون ', 'http://termportal.fao.org/faonocs/appl/'),
(240, 29, 'CM', 'en', 'Cameroon', 'the Republic of Cameroon', 'http://termportal.fao.org/faonocs/appl/'),
(241, 29, 'CM', 'es', 'Camerún', 'la República del Camerún', 'http://termportal.fao.org/faonocs/appl/'),
(242, 29, 'CM', 'fr', 'Cameroun', 'la République du Cameroun', 'http://termportal.fao.org/faonocs/appl/'),
(243, 29, 'CM', 'it', 'Camerun', 'Repubblica del Camerun', 'http://termportal.fao.org/faonocs/appl/'),
(244, 29, 'CM', 'zh', '喀麦隆', '喀麦隆共和国', 'http://termportal.fao.org/faonocs/appl/'),
(245, 29, 'CM', 'ru', 'Камерун', 'Республика Камерун', 'http://termportal.fao.org/faonocs/appl/'),
(246, 183, 'CD', 'ar', 'الديمقراطية الكونغو جمهورية ', 'الديمقراطية الكونغو جمهورية ', 'http://termportal.fao.org/faonocs/appl/'),
(247, 183, 'CD', 'en', 'Democratic Republic of the Congo', 'the Democratic Republic of the Congo', 'http://termportal.fao.org/faonocs/appl/'),
(248, 183, 'CD', 'es', 'República Democrática del Congo', 'la República Democrática del Congo', 'http://termportal.fao.org/faonocs/appl/'),
(249, 183, 'CD', 'fr', 'République démocratique du Congo', 'la République démocratique du Congo', 'http://termportal.fao.org/faonocs/appl/'),
(250, 183, 'CD', 'it', 'Repubblica democratica del Congo', 'Repubblica democratica del Congo', 'http://termportal.fao.org/faonocs/appl/'),
(251, 183, 'CD', 'zh', '刚果民主共和国', '刚果民主共和国', 'http://termportal.fao.org/faonocs/appl/'),
(252, 183, 'CD', 'ru', 'Демократическая Республика Конго', 'Демократическая Республика Конго', 'http://termportal.fao.org/faonocs/appl/'),
(253, 38, 'CG', 'ar', 'الكونغو', 'الكونغو جمهورية ', 'http://termportal.fao.org/faonocs/appl/'),
(254, 38, 'CG', 'en', 'Congo', 'the Republic of the Congo', 'http://termportal.fao.org/faonocs/appl/'),
(255, 38, 'CG', 'es', 'Congo', 'la República del Congo', 'http://termportal.fao.org/faonocs/appl/'),
(256, 38, 'CG', 'fr', 'Congo', 'la République du Congo', 'http://termportal.fao.org/faonocs/appl/'),
(257, 38, 'CG', 'it', 'Congo', 'Repubblica del Congo', 'http://termportal.fao.org/faonocs/appl/'),
(258, 38, 'CG', 'zh', '刚 果', '刚果共和国', 'http://termportal.fao.org/faonocs/appl/'),
(259, 38, 'CG', 'ru', 'Конго', 'Республика Конго', 'http://termportal.fao.org/faonocs/appl/'),
(260, 181, 'CK', 'ar', 'كوك جزر ', 'كوك جزر ', 'http://termportal.fao.org/faonocs/appl/'),
(261, 181, 'CK', 'en', 'Cook Islands', 'the Cook Islands', 'http://termportal.fao.org/faonocs/appl/'),
(262, 181, 'CK', 'es', 'Islas Cook', 'las Islas Cook', 'http://termportal.fao.org/faonocs/appl/'),
(263, 181, 'CK', 'fr', 'Îles Cook', 'les Îles Cook', 'http://termportal.fao.org/faonocs/appl/'),
(264, 181, 'CK', 'it', 'Isole Cook', 'Isole Cook', 'http://termportal.fao.org/faonocs/appl/'),
(265, 181, 'CK', 'zh', '库克群岛', '库克群岛', 'http://termportal.fao.org/faonocs/appl/'),
(266, 181, 'CK', 'ru', 'Острова Кука', 'Острова Кука', 'http://termportal.fao.org/faonocs/appl/'),
(267, 36, 'CO', 'ar', 'كولومبيا', 'جمهورية كولومبيا ', 'http://termportal.fao.org/faonocs/appl/'),
(268, 36, 'CO', 'en', 'Colombia', 'the Republic of Colombia', 'http://termportal.fao.org/faonocs/appl/'),
(269, 36, 'CO', 'es', 'Colombia', 'la República de Colombia', 'http://termportal.fao.org/faonocs/appl/'),
(270, 36, 'CO', 'fr', 'Colombie', 'la République de Colombie', 'http://termportal.fao.org/faonocs/appl/'),
(271, 36, 'CO', 'it', 'Colombia', 'Repubblica di Colombia', 'http://termportal.fao.org/faonocs/appl/'),
(272, 36, 'CO', 'zh', '哥伦比亚', '哥伦比亚共和国', 'http://termportal.fao.org/faonocs/appl/'),
(273, 36, 'CO', 'ru', 'Колумбия', 'Республика Колумбия', 'http://termportal.fao.org/faonocs/appl/'),
(274, 37, 'KM', 'ar', 'جزر القمر ', 'اتحاد جزر القمر ', 'http://termportal.fao.org/faonocs/appl/'),
(275, 37, 'KM', 'en', 'Comoros', 'the Union of the Comoros', 'http://termportal.fao.org/faonocs/appl/'),
(276, 37, 'KM', 'es', 'Comoras', 'la Unión de las Comoras', 'http://termportal.fao.org/faonocs/appl/'),
(277, 37, 'KM', 'fr', 'Comores', 'l\'Union des Comores', 'http://termportal.fao.org/faonocs/appl/'),
(278, 37, 'KM', 'it', 'Isole Comore', 'Unione delle Comore', 'http://termportal.fao.org/faonocs/appl/'),
(279, 37, 'KM', 'zh', '科摩罗', '科摩罗联盟', 'http://termportal.fao.org/faonocs/appl/'),
(280, 37, 'KM', 'ru', 'Коморские Острова', 'Союз Коморских Островов', 'http://termportal.fao.org/faonocs/appl/'),
(281, 31, 'CV', 'ar', 'كابو فيردي ', 'جمهورية كابو فيردي ', 'http://termportal.fao.org/faonocs/appl/'),
(282, 31, 'CV', 'en', 'Cabo Verde', 'Republic of Cabo Verde', 'http://termportal.fao.org/faonocs/appl/'),
(283, 31, 'CV', 'es', 'Cabo Verde', 'la República de Cabo Verde', 'http://termportal.fao.org/faonocs/appl/'),
(284, 31, 'CV', 'fr', 'Cabo Verde', 'la République de Cabo Verde', 'http://termportal.fao.org/faonocs/appl/'),
(285, 31, 'CV', 'it', 'Cabo Verde', 'Repubblica del Cabo Verde', 'http://termportal.fao.org/faonocs/appl/'),
(286, 31, 'CV', 'zh', '佛得角', '佛得角共和国', 'http://termportal.fao.org/faonocs/appl/'),
(287, 31, 'CV', 'ru', 'Кабо-Верде', 'Республика Кабо-Верде', 'http://termportal.fao.org/faonocs/appl/'),
(288, 39, 'CR', 'ar', 'كوستاريكا', 'جمهورية كوستاريكا ', 'http://termportal.fao.org/faonocs/appl/'),
(289, 39, 'CR', 'en', 'Costa Rica', 'the Republic of Costa Rica', 'http://termportal.fao.org/faonocs/appl/'),
(290, 39, 'CR', 'es', 'Costa Rica', 'la República de Costa Rica', 'http://termportal.fao.org/faonocs/appl/'),
(291, 39, 'CR', 'fr', 'Costa Rica', 'la République du Costa Rica', 'http://termportal.fao.org/faonocs/appl/'),
(292, 39, 'CR', 'it', 'Costa Rica', 'Repubblica di Costa Rica', 'http://termportal.fao.org/faonocs/appl/'),
(293, 39, 'CR', 'zh', '哥斯达黎加', '哥斯达黎加共和国', 'http://termportal.fao.org/faonocs/appl/'),
(294, 39, 'CR', 'ru', 'Коста-Рика', 'Республика Коста-Рика', 'http://termportal.fao.org/faonocs/appl/'),
(295, 41, 'CU', 'ar', 'كوبا', 'جمهورية كوبا ', 'http://termportal.fao.org/faonocs/appl/'),
(296, 41, 'CU', 'en', 'Cuba', 'the Republic of Cuba', 'http://termportal.fao.org/faonocs/appl/'),
(297, 41, 'CU', 'es', 'Cuba', 'la República de Cuba', 'http://termportal.fao.org/faonocs/appl/'),
(298, 41, 'CU', 'fr', 'Cuba', 'la République de Cuba', 'http://termportal.fao.org/faonocs/appl/'),
(299, 41, 'CU', 'it', 'Cuba', 'Repubblica di Cuba', 'http://termportal.fao.org/faonocs/appl/'),
(300, 41, 'CU', 'zh', '古 巴', '古巴共和国', 'http://termportal.fao.org/faonocs/appl/'),
(301, 41, 'CU', 'ru', 'Куба', 'Республика Куба', 'http://termportal.fao.org/faonocs/appl/'),
(302, 42, 'CY', 'ar', 'قبرص', 'جمهورية قبرص ', 'http://termportal.fao.org/faonocs/appl/'),
(303, 42, 'CY', 'en', 'Cyprus', 'the Republic of Cyprus', 'http://termportal.fao.org/faonocs/appl/'),
(304, 42, 'CY', 'es', 'Chipre', 'la República de Chipre', 'http://termportal.fao.org/faonocs/appl/'),
(305, 42, 'CY', 'fr', 'Chypre', 'la République de Chypre', 'http://termportal.fao.org/faonocs/appl/'),
(306, 42, 'CY', 'it', 'Cipro', 'Repubblica di Cipro', 'http://termportal.fao.org/faonocs/appl/'),
(307, 42, 'CY', 'zh', '塞浦路斯', '塞浦路斯共和国', 'http://termportal.fao.org/faonocs/appl/'),
(308, 42, 'CY', 'ru', 'Кипр', 'Республика Кипр', 'http://termportal.fao.org/faonocs/appl/'),
(309, 43, 'CZ', 'ar', 'التشيكية الجمهورية ', 'التشيكية الجمهورية ', 'http://termportal.fao.org/faonocs/appl/'),
(310, 43, 'CZ', 'en', 'Czechia', 'the Czech Republic', 'http://termportal.fao.org/faonocs/appl/'),
(311, 43, 'CZ', 'es', 'República Checa', 'la República Checa', 'http://termportal.fao.org/faonocs/appl/'),
(312, 43, 'CZ', 'fr', 'République tchèque', 'la République tchèque', 'http://termportal.fao.org/faonocs/appl/'),
(313, 43, 'CZ', 'it', 'Repubblica ceca', 'Repubblica ceca', 'http://termportal.fao.org/faonocs/appl/'),
(314, 43, 'CZ', 'zh', '捷克共和国', '捷克共和国', 'http://termportal.fao.org/faonocs/appl/'),
(315, 43, 'CZ', 'ru', 'Чешская Республика', 'Чешская Республика', 'http://termportal.fao.org/faonocs/appl/'),
(316, 62, 'DE', 'ar', 'ألمانيا', 'الاتحادية ألمانيا جمهورية ', 'http://termportal.fao.org/faonocs/appl/'),
(317, 62, 'DE', 'en', 'Germany', 'the Federal Republic of Germany', 'http://termportal.fao.org/faonocs/appl/'),
(318, 62, 'DE', 'es', 'Alemania', 'la República Federal de Alemania', 'http://termportal.fao.org/faonocs/appl/'),
(319, 62, 'DE', 'fr', 'Allemagne', 'la République fédérale d\'Allemagne', 'http://termportal.fao.org/faonocs/appl/'),
(320, 62, 'DE', 'it', 'Germania', 'Repubblica federale di Germania', 'http://termportal.fao.org/faonocs/appl/'),
(321, 62, 'DE', 'zh', '德 国', '德意志联邦共和国', 'http://termportal.fao.org/faonocs/appl/'),
(322, 62, 'DE', 'ru', 'Германия', 'Федеративная Республика Германия', 'http://termportal.fao.org/faonocs/appl/'),
(323, 46, 'DJ', 'ar', 'جيبوتي', 'جيبوتي جمهورية ', 'http://termportal.fao.org/faonocs/appl/'),
(324, 46, 'DJ', 'en', 'Djibouti', 'the Republic of Djibouti', 'http://termportal.fao.org/faonocs/appl/'),
(325, 46, 'DJ', 'es', 'Djibouti', 'la República de Djibouti', 'http://termportal.fao.org/faonocs/appl/'),
(326, 46, 'DJ', 'fr', 'Djibouti', 'la République de Djibouti', 'http://termportal.fao.org/faonocs/appl/'),
(327, 46, 'DJ', 'it', 'Gibuti', 'Repubblica di Gibuti', 'http://termportal.fao.org/faonocs/appl/'),
(328, 46, 'DJ', 'zh', '吉布提', '吉布提共和国', 'http://termportal.fao.org/faonocs/appl/'),
(329, 46, 'DJ', 'ru', 'Джибути', 'Республика Джибути', 'http://termportal.fao.org/faonocs/appl/'),
(330, 47, 'DM', 'ar', 'دومينيكا', 'كمنولث دومينيكا ', 'http://termportal.fao.org/faonocs/appl/'),
(331, 47, 'DM', 'en', 'Dominica', 'the Commonwealth of Dominica', 'http://termportal.fao.org/faonocs/appl/'),
(332, 47, 'DM', 'es', 'Dominica', 'el Commonwealth de Dominica', 'http://termportal.fao.org/faonocs/appl/'),
(333, 47, 'DM', 'fr', 'Dominique', 'le Commonwealth de la Dominique', 'http://termportal.fao.org/faonocs/appl/'),
(334, 47, 'DM', 'it', 'Dominica', 'Commonwealth di Dominica', 'http://termportal.fao.org/faonocs/appl/'),
(335, 47, 'DM', 'zh', '多米尼克', '多米尼克国', 'http://termportal.fao.org/faonocs/appl/'),
(336, 47, 'DM', 'ru', 'Доминика', 'Содружество Доминики', 'http://termportal.fao.org/faonocs/appl/'),
(337, 45, 'DK', 'ar', 'الدانمرك', 'مملكة الدانمرك ', 'http://termportal.fao.org/faonocs/appl/'),
(338, 45, 'DK', 'en', 'Denmark', 'the Kingdom of Denmark', 'http://termportal.fao.org/faonocs/appl/'),
(339, 45, 'DK', 'es', 'Dinamarca', 'el Reino de Dinamarca', 'http://termportal.fao.org/faonocs/appl/'),
(340, 45, 'DK', 'fr', 'Danemark', 'le Royaume du Danemark', 'http://termportal.fao.org/faonocs/appl/'),
(341, 45, 'DK', 'it', 'Danimarca', 'Regno di Danimarca', 'http://termportal.fao.org/faonocs/appl/'),
(342, 45, 'DK', 'zh', '丹 麦', '丹麦王国', 'http://termportal.fao.org/faonocs/appl/'),
(343, 45, 'DK', 'ru', 'Дания', 'Королевство Дания', 'http://termportal.fao.org/faonocs/appl/'),
(344, 48, 'DO', 'ar', 'الجمهورية الدومينيكية ', 'الجمهورية الدومينيكية ', 'http://termportal.fao.org/faonocs/appl/'),
(345, 48, 'DO', 'en', 'Dominican Republic', 'the Dominican Republic', 'http://termportal.fao.org/faonocs/appl/'),
(346, 48, 'DO', 'es', 'República Dominicana', 'la República Dominicana', 'http://termportal.fao.org/faonocs/appl/'),
(347, 48, 'DO', 'fr', 'République dominicaine', 'la République dominicaine', 'http://termportal.fao.org/faonocs/appl/'),
(348, 48, 'DO', 'it', 'Repubblica dominicana', 'Repubblica dominicana', 'http://termportal.fao.org/faonocs/appl/'),
(349, 48, 'DO', 'zh', '多米尼加共和国', '多米尼加共和国', 'http://termportal.fao.org/faonocs/appl/'),
(350, 48, 'DO', 'ru', 'Доминиканская Республика', 'Доминиканская Республика', 'http://termportal.fao.org/faonocs/appl/'),
(351, 3, 'DZ', 'ar', 'الجزائر', 'الجمهورية الجزائرية الديمقراطية الشعبية ', 'http://termportal.fao.org/faonocs/appl/'),
(352, 3, 'DZ', 'en', 'Algeria', 'the People\'s Democratic Republic of Algeria', 'http://termportal.fao.org/faonocs/appl/'),
(353, 3, 'DZ', 'es', 'Argelia', 'la República Argelina Democrática y Popular', 'http://termportal.fao.org/faonocs/appl/'),
(354, 3, 'DZ', 'fr', 'Algérie', 'la République algérienne démocratique et populaire', 'http://termportal.fao.org/faonocs/appl/'),
(355, 3, 'DZ', 'it', 'Algeria', 'Repubblica algerina democratica e popolare', 'http://termportal.fao.org/faonocs/appl/'),
(356, 3, 'DZ', 'zh', '阿尔及利亚', '阿尔及利亚民主人民共和国', 'http://termportal.fao.org/faonocs/appl/'),
(357, 3, 'DZ', 'ru', 'Алжир', 'Алжирская Народная Демократическая Республика', 'http://termportal.fao.org/faonocs/appl/'),
(358, 49, 'EC', 'ar', 'إكوادور', 'إكوادور جمهورية ', 'http://termportal.fao.org/faonocs/appl/'),
(359, 49, 'EC', 'en', 'Ecuador', 'the Republic of Ecuador', 'http://termportal.fao.org/faonocs/appl/'),
(360, 49, 'EC', 'es', 'Ecuador', 'la República del Ecuador', 'http://termportal.fao.org/faonocs/appl/'),
(361, 49, 'EC', 'fr', 'Équateur', 'la République de l\'Équateur', 'http://termportal.fao.org/faonocs/appl/'),
(362, 49, 'EC', 'it', 'Ecuador', 'Repubblica dell\'Ecuador', 'http://termportal.fao.org/faonocs/appl/'),
(363, 49, 'EC', 'zh', '厄瓜多尔', '厄瓜多尔共和国', 'http://termportal.fao.org/faonocs/appl/'),
(364, 49, 'EC', 'ru', 'Эквадор', 'Республика Эквадор', 'http://termportal.fao.org/faonocs/appl/'),
(365, 50, 'EG', 'ar', 'مصر', 'العربية مصر جمهورية ', 'http://termportal.fao.org/faonocs/appl/'),
(366, 50, 'EG', 'en', 'Egypt', 'the Arab Republic of Egypt', 'http://termportal.fao.org/faonocs/appl/'),
(367, 50, 'EG', 'es', 'Egipto', 'la República Árabe de Egipto', 'http://termportal.fao.org/faonocs/appl/'),
(368, 50, 'EG', 'fr', 'Égypte', 'la République arabe d\'Égypte', 'http://termportal.fao.org/faonocs/appl/'),
(369, 50, 'EG', 'it', 'Egitto', 'Repubblica araba d\'Egitto', 'http://termportal.fao.org/faonocs/appl/'),
(370, 50, 'EG', 'zh', '埃 及', '阿拉伯埃及共和国', 'http://termportal.fao.org/faonocs/appl/'),
(371, 50, 'EG', 'ru', 'Египет', 'Арабская Республика Египет', 'http://termportal.fao.org/faonocs/appl/'),
(372, 53, 'ER', 'ar', 'إريتريا', 'إريتريا دولة ', 'http://termportal.fao.org/faonocs/appl/'),
(373, 53, 'ER', 'en', 'Eritrea', 'the State of Eritrea', 'http://termportal.fao.org/faonocs/appl/'),
(374, 53, 'ER', 'es', 'Eritrea', 'el Estado de Eritrea', 'http://termportal.fao.org/faonocs/appl/'),
(375, 53, 'ER', 'fr', 'Érythrée', 'l\'État d\'Érythrée', 'http://termportal.fao.org/faonocs/appl/'),
(376, 53, 'ER', 'it', 'Eritrea', 'Stato di Eritrea', 'http://termportal.fao.org/faonocs/appl/'),
(377, 53, 'ER', 'zh', '厄立特里亚', '厄立特里亚国', 'http://termportal.fao.org/faonocs/appl/'),
(378, 53, 'ER', 'ru', 'Эритрея', 'Государство Эритрея', 'http://termportal.fao.org/faonocs/appl/'),
(379, 153, 'ES', 'ar', 'إسبانيا', 'إسبانيا مملكة ', 'http://termportal.fao.org/faonocs/appl/'),
(380, 153, 'ES', 'en', 'Spain', 'the Kingdom of Spain', 'http://termportal.fao.org/faonocs/appl/'),
(381, 153, 'ES', 'es', 'España', 'el Reino de España', 'http://termportal.fao.org/faonocs/appl/'),
(382, 153, 'ES', 'fr', 'Espagne', 'le Royaume d\'Espagne', 'http://termportal.fao.org/faonocs/appl/'),
(383, 153, 'ES', 'it', 'Spagna', 'Regno di Spagna', 'http://termportal.fao.org/faonocs/appl/'),
(384, 153, 'ES', 'zh', '西班牙', '西班牙王国', 'http://termportal.fao.org/faonocs/appl/'),
(385, 153, 'ES', 'ru', 'Испания', 'Королевство Испания', 'http://termportal.fao.org/faonocs/appl/'),
(386, 54, 'EE', 'ar', 'إستونيا', 'جمهورية إستونيا ', 'http://termportal.fao.org/faonocs/appl/'),
(387, 54, 'EE', 'en', 'Estonia', 'the Republic of Estonia', 'http://termportal.fao.org/faonocs/appl/'),
(388, 54, 'EE', 'es', 'Estonia', 'la República de Estonia', 'http://termportal.fao.org/faonocs/appl/'),
(389, 54, 'EE', 'fr', 'Estonie', 'la République d\'Estonie', 'http://termportal.fao.org/faonocs/appl/'),
(390, 54, 'EE', 'it', 'Estonia', 'Repubblica di Estonia', 'http://termportal.fao.org/faonocs/appl/'),
(391, 54, 'EE', 'zh', '爱沙尼亚', '爱沙尼亚共和国', 'http://termportal.fao.org/faonocs/appl/'),
(392, 54, 'EE', 'ru', 'Эстония', 'Эстонская Республика', 'http://termportal.fao.org/faonocs/appl/'),
(393, 55, 'ET', 'ar', 'إثيوبيا', 'جمهورية إثيوبيا الديمقراطية الاتحادية ', 'http://termportal.fao.org/faonocs/appl/'),
(394, 55, 'ET', 'en', 'Ethiopia', 'the Federal Democratic Republic of Ethiopia', 'http://termportal.fao.org/faonocs/appl/'),
(395, 55, 'ET', 'es', 'Etiopía', 'la República Democrática Federal de Etiopía', 'http://termportal.fao.org/faonocs/appl/'),
(396, 55, 'ET', 'fr', 'Éthiopie', 'la République fédérale démocratique d\'Éthiopie', 'http://termportal.fao.org/faonocs/appl/'),
(397, 55, 'ET', 'it', 'Etiopia', 'Repubblica federale democratica di Etiopia', 'http://termportal.fao.org/faonocs/appl/'),
(398, 55, 'ET', 'zh', '埃塞俄比亚', '埃塞俄比亚联邦民主共和国', 'http://termportal.fao.org/faonocs/appl/'),
(399, 55, 'ET', 'ru', 'Эфиопия', 'Федеративная Демократическая Республика Эфиопия', 'http://termportal.fao.org/faonocs/appl/'),
(400, 184, 'EU', 'ar', 'عضو منظمة - الأوروبي الإتحاد ', 'عضو منظمة - الأوروبي الإتحاد ', 'http://termportal.fao.org/faonocs/appl/'),
(401, 184, 'EU', 'en', 'European Union (Member Organization)', 'European Union (Member Organization)', 'http://termportal.fao.org/faonocs/appl/'),
(402, 184, 'EU', 'es', 'Unión Europea (Organización Miembro)', 'Unión Europea (Organización Miembro)', 'http://termportal.fao.org/faonocs/appl/'),
(403, 184, 'EU', 'fr', 'Union européenne (Organisation membre)', 'l\'Union européenne (Organisation membre)', 'http://termportal.fao.org/faonocs/appl/'),
(404, 184, 'EU', 'it', 'Unione europea (Organizzazione membro)', 'Unione europea (Organizzazione membro)', 'http://termportal.fao.org/faonocs/appl/'),
(405, 184, 'EU', 'zh', '欧洲联盟 （成员组织）', '欧洲联盟（成员组织）', 'http://termportal.fao.org/faonocs/appl/'),
(406, 184, 'EU', 'ru', 'Европейский союз (организация-член)', 'Европейский союз (организация-член)', 'http://termportal.fao.org/faonocs/appl/'),
(407, 57, 'FI', 'ar', 'فنلندا', 'فنلندا جمهورية ', 'http://termportal.fao.org/faonocs/appl/'),
(408, 57, 'FI', 'en', 'Finland', 'the Republic of Finland', 'http://termportal.fao.org/faonocs/appl/'),
(409, 57, 'FI', 'es', 'Finlandia', 'la República de Finlandia', 'http://termportal.fao.org/faonocs/appl/'),
(410, 57, 'FI', 'fr', 'Finlande', 'la République de Finlande', 'http://termportal.fao.org/faonocs/appl/'),
(411, 57, 'FI', 'it', 'Finlandia', 'Repubblica di Finlandia', 'http://termportal.fao.org/faonocs/appl/'),
(412, 57, 'FI', 'zh', '芬 兰', '芬兰共和国', 'http://termportal.fao.org/faonocs/appl/'),
(413, 57, 'FI', 'ru', 'Финляндия', 'Финляндская Республика', 'http://termportal.fao.org/faonocs/appl/'),
(414, 56, 'FJ', 'ar', 'فيجي', 'جمهورية فيجي ', 'http://termportal.fao.org/faonocs/appl/'),
(415, 56, 'FJ', 'en', 'Fiji', 'the Republic of Fiji', 'http://termportal.fao.org/faonocs/appl/'),
(416, 56, 'FJ', 'es', 'Fiji', 'la República de Fiji', 'http://termportal.fao.org/faonocs/appl/'),
(417, 56, 'FJ', 'fr', 'Fidji', 'la République des Fidji', 'http://termportal.fao.org/faonocs/appl/'),
(418, 56, 'FJ', 'it', 'Figi', 'Repubblica delle Figi', 'http://termportal.fao.org/faonocs/appl/'),
(419, 56, 'FJ', 'zh', '斐济', '斐济共和国', 'http://termportal.fao.org/faonocs/appl/'),
(420, 56, 'FJ', 'ru', 'Фиджи', 'Республика Фиджи', 'http://termportal.fao.org/faonocs/appl/'),
(421, 58, 'FR', 'ar', 'فرنسا', 'الفرنسية الجمهورية ', 'http://termportal.fao.org/faonocs/appl/'),
(422, 58, 'FR', 'en', 'France', 'the French Republic', 'http://termportal.fao.org/faonocs/appl/'),
(423, 58, 'FR', 'es', 'Francia', 'la República Francesa', 'http://termportal.fao.org/faonocs/appl/'),
(424, 58, 'FR', 'fr', 'France', 'la République française', 'http://termportal.fao.org/faonocs/appl/'),
(425, 58, 'FR', 'it', 'Francia', 'Repubblica francese', 'http://termportal.fao.org/faonocs/appl/'),
(426, 58, 'FR', 'zh', '法  国', '法兰西共和国', 'http://termportal.fao.org/faonocs/appl/'),
(427, 58, 'FR', 'ru', 'Франция', 'Французская Республика', 'http://termportal.fao.org/faonocs/appl/'),
(428, 209, 'FO', 'ar', 'جزر فيرويه ', 'جزر فيرويه ', 'http://termportal.fao.org/faonocs/appl/'),
(429, 209, 'FO', 'en', 'Faroe Islands (Associate Member)', 'Faroe Islands', 'http://termportal.fao.org/faonocs/appl/'),
(430, 209, 'FO', 'es', 'Islas Feroe (Miembro Asociado)', 'las Islas Feroe', 'http://termportal.fao.org/faonocs/appl/'),
(431, 209, 'FO', 'fr', 'Îles Féroé (Membre associé)', 'les Îles Féroé', 'http://termportal.fao.org/faonocs/appl/'),
(432, 209, 'FO', 'it', 'Isole Faer øer', 'Isole Faer øer', 'http://termportal.fao.org/faonocs/appl/'),
(433, 209, 'FO', 'zh', '法罗群岛 (准成员)', '法罗群岛', 'http://termportal.fao.org/faonocs/appl/'),
(434, 209, 'FO', 'ru', 'Фарерские Острова (ассоциированный член)', 'Фарерские Острова', 'http://termportal.fao.org/faonocs/appl/'),
(435, 185, 'FM', 'ar', 'ميكرونيزيا', 'الموحدة ميكرونيزيا ولايات ', 'http://termportal.fao.org/faonocs/appl/'),
(436, 185, 'FM', 'en', 'Micronesia (Federated States of)', 'the Federated States of Micronesia', 'http://termportal.fao.org/faonocs/appl/'),
(437, 185, 'FM', 'es', 'Micronesia (Estados Federados de)', 'los Estados Federados de Micronesia', 'http://termportal.fao.org/faonocs/appl/'),
(438, 185, 'FM', 'fr', 'Micronésie (États fédérés de)', 'les États fédérés de Micronésie', 'http://termportal.fao.org/faonocs/appl/'),
(439, 185, 'FM', 'it', 'Micronesia (Stati federati di)', 'Stati federati di Micronesia', 'http://termportal.fao.org/faonocs/appl/'),
(440, 185, 'FM', 'zh', '密克罗尼西亚(联邦)', '密克罗尼西亚联邦', 'http://termportal.fao.org/faonocs/appl/'),
(441, 185, 'FM', 'ru', 'Микронезия (Федеративные Штаты)', 'Федеративные Штаты Микронезии', 'http://termportal.fao.org/faonocs/appl/'),
(442, 59, 'GA', 'ar', 'غابون', 'الجمهورية الغابونية ', 'http://termportal.fao.org/faonocs/appl/'),
(443, 59, 'GA', 'en', 'Gabon', 'the Gabonese Republic', 'http://termportal.fao.org/faonocs/appl/'),
(444, 59, 'GA', 'es', 'Gabón', 'la República Gabonesa', 'http://termportal.fao.org/faonocs/appl/'),
(445, 59, 'GA', 'fr', 'Gabon', 'la République gabonaise', 'http://termportal.fao.org/faonocs/appl/'),
(446, 59, 'GA', 'it', 'Gabon', 'Repubblica gabonese', 'http://termportal.fao.org/faonocs/appl/'),
(447, 59, 'GA', 'zh', '加 蓬', '加蓬共和国', 'http://termportal.fao.org/faonocs/appl/'),
(448, 59, 'GA', 'ru', 'Габон', 'Габонская Республика', 'http://termportal.fao.org/faonocs/appl/'),
(449, 186, 'GB', 'ar', 'المملكة المتحدة ', 'المملكة المتحدة لبريطانيا العظمى وآيرلندا الشمالية ', 'http://termportal.fao.org/faonocs/appl/'),
(450, 186, 'GB', 'en', 'United Kingdom', 'the United Kingdom of Great Britain and Northern Ireland', 'http://termportal.fao.org/faonocs/appl/'),
(451, 186, 'GB', 'es', 'Reino Unido', 'el Reino Unido (de Gran Bretaña e Irlanda del Norte)', 'http://termportal.fao.org/faonocs/appl/'),
(452, 186, 'GB', 'fr', 'Royaume-Uni', 'le Royaume-Uni (de Grande-Bretagne et d\'Irlande du Nord)', 'http://termportal.fao.org/faonocs/appl/'),
(453, 186, 'GB', 'it', 'Regno Unito', 'Regno Unito di Gran Bretagna e Irlanda del nord', 'http://termportal.fao.org/faonocs/appl/'),
(454, 186, 'GB', 'zh', '联合王国', '大不列颠及北爱尔兰联合王国', 'http://termportal.fao.org/faonocs/appl/'),
(455, 186, 'GB', 'ru', 'Соединенное Королевство', 'Соединенное Королевство Великобритании и Северной Ирландии', 'http://termportal.fao.org/faonocs/appl/'),
(456, 61, 'GE', 'ar', 'جورجيا', 'جورجيا', 'http://termportal.fao.org/faonocs/appl/'),
(457, 61, 'GE', 'en', 'Georgia', 'Georgia', 'http://termportal.fao.org/faonocs/appl/'),
(458, 61, 'GE', 'es', 'Georgia', 'Georgia', 'http://termportal.fao.org/faonocs/appl/'),
(459, 61, 'GE', 'fr', 'Géorgie', 'la Géorgie', 'http://termportal.fao.org/faonocs/appl/'),
(460, 61, 'GE', 'it', 'Georgia', 'Georgia', 'http://termportal.fao.org/faonocs/appl/'),
(461, 61, 'GE', 'zh', '格鲁吉亚', '格鲁吉亚', 'http://termportal.fao.org/faonocs/appl/'),
(462, 61, 'GE', 'ru', 'Грузия', 'Грузия', 'http://termportal.fao.org/faonocs/appl/'),
(463, 63, 'GH', 'ar', 'غانا', 'غانا جمهورية ', 'http://termportal.fao.org/faonocs/appl/'),
(464, 63, 'GH', 'en', 'Ghana', 'the Republic of Ghana', 'http://termportal.fao.org/faonocs/appl/'),
(465, 63, 'GH', 'es', 'Ghana', 'la República de Ghana', 'http://termportal.fao.org/faonocs/appl/'),
(466, 63, 'GH', 'fr', 'Ghana', 'la République du Ghana', 'http://termportal.fao.org/faonocs/appl/'),
(467, 63, 'GH', 'it', 'Ghana', 'Repubblica del Ghana', 'http://termportal.fao.org/faonocs/appl/'),
(468, 63, 'GH', 'zh', '加 纳', '加纳共和国', 'http://termportal.fao.org/faonocs/appl/'),
(469, 63, 'GH', 'ru', 'Гана', 'Республика Гана', 'http://termportal.fao.org/faonocs/appl/'),
(470, 67, 'GN', 'ar', 'غينيا', 'جمهورية غينيا ', 'http://termportal.fao.org/faonocs/appl/'),
(471, 67, 'GN', 'en', 'Guinea', 'the Republic of Guinea', 'http://termportal.fao.org/faonocs/appl/'),
(472, 67, 'GN', 'es', 'Guinea', 'la República de Guinea', 'http://termportal.fao.org/faonocs/appl/'),
(473, 67, 'GN', 'fr', 'Guinée', 'la République de Guinée', 'http://termportal.fao.org/faonocs/appl/'),
(474, 67, 'GN', 'it', 'Guinea', 'Repubblica di Guinea', 'http://termportal.fao.org/faonocs/appl/'),
(475, 67, 'GN', 'zh', '几内亚', '几内亚共和国', 'http://termportal.fao.org/faonocs/appl/'),
(476, 67, 'GN', 'ru', 'Гвинея', 'Гвинейская Республика', 'http://termportal.fao.org/faonocs/appl/'),
(477, 60, 'GM', 'ar', 'غامبيا', 'الإسلامية غامبيا جمهورية ', 'http://termportal.fao.org/faonocs/appl/'),
(478, 60, 'GM', 'en', 'Gambia', 'Islamic Republic of the Gambia', 'http://termportal.fao.org/faonocs/appl/'),
(479, 60, 'GM', 'es', 'Gambia', 'República Islámica de Gambia', 'http://termportal.fao.org/faonocs/appl/'),
(480, 60, 'GM', 'fr', 'Gambie', 'République islamique de Gambie', 'http://termportal.fao.org/faonocs/appl/'),
(481, 60, 'GM', 'it', 'Gambia', 'Repubblica islamica del Gambia', 'http://termportal.fao.org/faonocs/appl/'),
(482, 60, 'GM', 'zh', '冈比亚', '冈比亚伊斯兰共和国', 'http://termportal.fao.org/faonocs/appl/'),
(483, 60, 'GM', 'ru', 'Гамбия', 'Исламская Республика Гамбия', 'http://termportal.fao.org/faonocs/appl/'),
(484, 68, 'GW', 'ar', 'غينيا - بيساو ', 'جمهورية غينيا بيساو ', 'http://termportal.fao.org/faonocs/appl/'),
(485, 68, 'GW', 'en', 'Guinea-Bissau', 'the Republic of Guinea-Bissau', 'http://termportal.fao.org/faonocs/appl/'),
(486, 68, 'GW', 'es', 'Guinea-Bissau', 'la República de Guinea-Bissau', 'http://termportal.fao.org/faonocs/appl/'),
(487, 68, 'GW', 'fr', 'Guinée-Bissau', 'la République de Guinée-Bissau', 'http://termportal.fao.org/faonocs/appl/'),
(488, 68, 'GW', 'it', 'Guinea-Bissau', 'Repubblica di Guinea-Bissau', 'http://termportal.fao.org/faonocs/appl/'),
(489, 68, 'GW', 'zh', '几内亚比绍', '几内亚比绍共和国', 'http://termportal.fao.org/faonocs/appl/'),
(490, 68, 'GW', 'ru', 'Гвинея-Бисау', 'Республика Гвинея-Бисау', 'http://termportal.fao.org/faonocs/appl/'),
(491, 52, 'GQ', 'ar', 'الاستوائية غينيا ', 'الاستوائية غينيا جمهورية ', 'http://termportal.fao.org/faonocs/appl/');
INSERT INTO `country_name` (`id`, `country_id`, `code2l`, `language`, `name`, `name_official`, `source`) VALUES
(492, 52, 'GQ', 'en', 'Equatorial Guinea', 'the Republic of Equatorial Guinea', 'http://termportal.fao.org/faonocs/appl/'),
(493, 52, 'GQ', 'es', 'Guinea Ecuatorial', 'la República de Guinea Ecuatorial', 'http://termportal.fao.org/faonocs/appl/'),
(494, 52, 'GQ', 'fr', 'Guinée équatoriale', 'la République de Guinée équatoriale', 'http://termportal.fao.org/faonocs/appl/'),
(495, 52, 'GQ', 'it', 'Guinea equatoriale', 'Repubblica di Guinea equatoriale', 'http://termportal.fao.org/faonocs/appl/'),
(496, 52, 'GQ', 'zh', '赤道几内亚', '赤道几内亚共和国', 'http://termportal.fao.org/faonocs/appl/'),
(497, 52, 'GQ', 'ru', 'Экваториальная Гвинея', 'Республика Экваториальная Гвинея', 'http://termportal.fao.org/faonocs/appl/'),
(498, 64, 'GR', 'ar', 'اليونان', 'الهيلانية الجمهورية ', 'http://termportal.fao.org/faonocs/appl/'),
(499, 64, 'GR', 'en', 'Greece', 'the Hellenic Republic', 'http://termportal.fao.org/faonocs/appl/'),
(500, 64, 'GR', 'es', 'Grecia', 'la República Helénica', 'http://termportal.fao.org/faonocs/appl/'),
(501, 64, 'GR', 'fr', 'Grèce', 'la République hellénique', 'http://termportal.fao.org/faonocs/appl/'),
(502, 64, 'GR', 'it', 'Grecia', 'Repubblica ellenica', 'http://termportal.fao.org/faonocs/appl/'),
(503, 64, 'GR', 'zh', '希 腊', '希腊共和国', 'http://termportal.fao.org/faonocs/appl/'),
(504, 64, 'GR', 'ru', 'Греция', 'Греческая Республика', 'http://termportal.fao.org/faonocs/appl/'),
(505, 65, 'GD', 'ar', 'غرينادا', 'غرينادا', 'http://termportal.fao.org/faonocs/appl/'),
(506, 65, 'GD', 'en', 'Grenada', 'Grenada', 'http://termportal.fao.org/faonocs/appl/'),
(507, 65, 'GD', 'es', 'Granada', 'Granada', 'http://termportal.fao.org/faonocs/appl/'),
(508, 65, 'GD', 'fr', 'Grenade', 'la Grenade', 'http://termportal.fao.org/faonocs/appl/'),
(509, 65, 'GD', 'it', 'Grenada', 'Grenada', 'http://termportal.fao.org/faonocs/appl/'),
(510, 65, 'GD', 'zh', '格林纳达', '格林纳达', 'http://termportal.fao.org/faonocs/appl/'),
(511, 65, 'GD', 'ru', 'Гренада', 'Гренада', 'http://termportal.fao.org/faonocs/appl/'),
(512, 66, 'GT', 'ar', 'غواتيمالا', 'جمهورية غواتيمالا ', 'http://termportal.fao.org/faonocs/appl/'),
(513, 66, 'GT', 'en', 'Guatemala', 'the Republic of Guatemala', 'http://termportal.fao.org/faonocs/appl/'),
(514, 66, 'GT', 'es', 'Guatemala', 'la República de Guatemala', 'http://termportal.fao.org/faonocs/appl/'),
(515, 66, 'GT', 'fr', 'Guatemala', 'la République du Guatemala', 'http://termportal.fao.org/faonocs/appl/'),
(516, 66, 'GT', 'it', 'Guatemala', 'Repubblica del Guatemala', 'http://termportal.fao.org/faonocs/appl/'),
(517, 66, 'GT', 'zh', '危地马拉', '危地马拉共和国', 'http://termportal.fao.org/faonocs/appl/'),
(518, 66, 'GT', 'ru', 'Гватемала', 'Республика Гватемала', 'http://termportal.fao.org/faonocs/appl/'),
(519, 69, 'GY', 'ar', 'غيانا', 'جمهورية غيانا ', 'http://termportal.fao.org/faonocs/appl/'),
(520, 69, 'GY', 'en', 'Guyana', 'the Republic of Guyana', 'http://termportal.fao.org/faonocs/appl/'),
(521, 69, 'GY', 'es', 'Guyana', 'la República de Guyana', 'http://termportal.fao.org/faonocs/appl/'),
(522, 69, 'GY', 'fr', 'Guyana', 'la République du Guyana', 'http://termportal.fao.org/faonocs/appl/'),
(523, 69, 'GY', 'it', 'Guyana', 'Repubblica della Guyana', 'http://termportal.fao.org/faonocs/appl/'),
(524, 69, 'GY', 'zh', '圭亚那', '圭亚那共和国', 'http://termportal.fao.org/faonocs/appl/'),
(525, 69, 'GY', 'ru', 'Гайана', 'Республика Гайана', 'http://termportal.fao.org/faonocs/appl/'),
(526, 71, 'HN', 'ar', 'هندوراس', 'هندوراس جمهورية ', 'http://termportal.fao.org/faonocs/appl/'),
(527, 71, 'HN', 'en', 'Honduras', 'the Republic of Honduras', 'http://termportal.fao.org/faonocs/appl/'),
(528, 71, 'HN', 'es', 'Honduras', 'la República de Honduras', 'http://termportal.fao.org/faonocs/appl/'),
(529, 71, 'HN', 'fr', 'Honduras', 'la République du Honduras', 'http://termportal.fao.org/faonocs/appl/'),
(530, 71, 'HN', 'it', 'Honduras', 'Repubblica di Honduras', 'http://termportal.fao.org/faonocs/appl/'),
(531, 71, 'HN', 'zh', '洪都拉斯', '洪都拉斯共和国', 'http://termportal.fao.org/faonocs/appl/'),
(532, 71, 'HN', 'ru', 'Гондурас', 'Республика Гондурас', 'http://termportal.fao.org/faonocs/appl/'),
(533, 40, 'HR', 'ar', 'كرواتيا', 'جمهورية كرواتيا ', 'http://termportal.fao.org/faonocs/appl/'),
(534, 40, 'HR', 'en', 'Croatia', 'the Republic of Croatia', 'http://termportal.fao.org/faonocs/appl/'),
(535, 40, 'HR', 'es', 'Croacia', 'la República de Croacia', 'http://termportal.fao.org/faonocs/appl/'),
(536, 40, 'HR', 'fr', 'Croatie', 'la République de Croatie', 'http://termportal.fao.org/faonocs/appl/'),
(537, 40, 'HR', 'it', 'Croazia', 'Repubblica di Croazia', 'http://termportal.fao.org/faonocs/appl/'),
(538, 40, 'HR', 'zh', '克罗地亚', '克罗地亚共和国', 'http://termportal.fao.org/faonocs/appl/'),
(539, 40, 'HR', 'ru', 'Хорватия', 'Республика Хорватия', 'http://termportal.fao.org/faonocs/appl/'),
(540, 70, 'HT', 'ar', 'هايتي', 'جمهورية هايتي ', 'http://termportal.fao.org/faonocs/appl/'),
(541, 70, 'HT', 'en', 'Haiti', 'the Republic of Haiti', 'http://termportal.fao.org/faonocs/appl/'),
(542, 70, 'HT', 'es', 'Haití', 'la República de Haití', 'http://termportal.fao.org/faonocs/appl/'),
(543, 70, 'HT', 'fr', 'Haïti', 'la République d\'Haïti', 'http://termportal.fao.org/faonocs/appl/'),
(544, 70, 'HT', 'it', 'Haiti', 'Repubblica di Haiti', 'http://termportal.fao.org/faonocs/appl/'),
(545, 70, 'HT', 'zh', '海 地', '海地共和国', 'http://termportal.fao.org/faonocs/appl/'),
(546, 70, 'HT', 'ru', 'Гаити', 'Республика Гаити', 'http://termportal.fao.org/faonocs/appl/'),
(547, 72, 'HU', 'ar', 'هنغاريا', 'هنغاريا', 'http://termportal.fao.org/faonocs/appl/'),
(548, 72, 'HU', 'en', 'Hungary', 'Hungary', 'http://termportal.fao.org/faonocs/appl/'),
(549, 72, 'HU', 'es', 'Hungría', 'Hungría', 'http://termportal.fao.org/faonocs/appl/'),
(550, 72, 'HU', 'fr', 'Hongrie', 'la Hongrie', 'http://termportal.fao.org/faonocs/appl/'),
(551, 72, 'HU', 'it', 'Ungheria', 'Ungheria', 'http://termportal.fao.org/faonocs/appl/'),
(552, 72, 'HU', 'zh', '匈牙利', '匈牙利', 'http://termportal.fao.org/faonocs/appl/'),
(553, 72, 'HU', 'ru', 'Венгрия', 'Венгрия', 'http://termportal.fao.org/faonocs/appl/'),
(554, 75, 'ID', 'ar', 'إندونيسيا', 'جمهورية إندونيسيا ', 'http://termportal.fao.org/faonocs/appl/'),
(555, 75, 'ID', 'en', 'Indonesia', 'the Republic of Indonesia', 'http://termportal.fao.org/faonocs/appl/'),
(556, 75, 'ID', 'es', 'Indonesia', 'la República de Indonesia', 'http://termportal.fao.org/faonocs/appl/'),
(557, 75, 'ID', 'fr', 'Indonésie', 'la République d\'Indonésie', 'http://termportal.fao.org/faonocs/appl/'),
(558, 75, 'ID', 'it', 'Indonesia', 'Indonesia', 'http://termportal.fao.org/faonocs/appl/'),
(559, 75, 'ID', 'zh', '印度尼西亚', '印度尼西亚共和国', 'http://termportal.fao.org/faonocs/appl/'),
(560, 75, 'ID', 'ru', 'Индонезия', 'Республика Индонезия', 'http://termportal.fao.org/faonocs/appl/'),
(561, 74, 'IN', 'ar', 'الهند', 'جمهورية الهند ', 'http://termportal.fao.org/faonocs/appl/'),
(562, 74, 'IN', 'en', 'India', 'the Republic of India', 'http://termportal.fao.org/faonocs/appl/'),
(563, 74, 'IN', 'es', 'India', 'la República de la India', 'http://termportal.fao.org/faonocs/appl/'),
(564, 74, 'IN', 'fr', 'Inde', 'la République de l\'Inde', 'http://termportal.fao.org/faonocs/appl/'),
(565, 74, 'IN', 'it', 'India', 'Repubblica dell\'India', 'http://termportal.fao.org/faonocs/appl/'),
(566, 74, 'IN', 'zh', '印 度', '印度共和国', 'http://termportal.fao.org/faonocs/appl/'),
(567, 74, 'IN', 'ru', 'Индия', 'Республика Индия', 'http://termportal.fao.org/faonocs/appl/'),
(568, 77, 'IE', 'ar', 'آيرلندا', 'آيرلندا', 'http://termportal.fao.org/faonocs/appl/'),
(569, 77, 'IE', 'en', 'Ireland', 'Ireland', 'http://termportal.fao.org/faonocs/appl/'),
(570, 77, 'IE', 'es', 'Irlanda', 'Irlanda', 'http://termportal.fao.org/faonocs/appl/'),
(571, 77, 'IE', 'fr', 'Irlande', 'l\'Irlande', 'http://termportal.fao.org/faonocs/appl/'),
(572, 77, 'IE', 'it', 'Irlanda', 'Irlanda', 'http://termportal.fao.org/faonocs/appl/'),
(573, 77, 'IE', 'zh', '爱尔兰', '爱尔兰', 'http://termportal.fao.org/faonocs/appl/'),
(574, 77, 'IE', 'ru', 'Ирландия', 'Ирландия', 'http://termportal.fao.org/faonocs/appl/'),
(575, 187, 'IR', 'ar', 'الإسلامية - جمهورية - إيران ', 'الإسلامية إيران جمهورية ', 'http://termportal.fao.org/faonocs/appl/'),
(576, 187, 'IR', 'en', 'Iran', 'the Islamic Republic of Iran', 'http://termportal.fao.org/faonocs/appl/ FIXED'),
(577, 187, 'IR', 'es', 'Irán', 'la República Islámica del Irán', 'http://termportal.fao.org/faonocs/appl/ FIXED'),
(578, 187, 'IR', 'fr', 'Iran', 'la République islamique d\'Iran', 'http://termportal.fao.org/faonocs/appl/ FIXED'),
(579, 187, 'IR', 'it', 'Iran', 'Repubblica islamica dell\'Iran', 'http://termportal.fao.org/faonocs/appl/ FIXED'),
(580, 187, 'IR', 'zh', '伊 朗(伊斯兰共和国)', '伊朗伊斯兰共和国', 'http://termportal.fao.org/faonocs/appl/'),
(581, 187, 'IR', 'ru', 'Иран (Исламская Республика)', 'Исламская Республика Иран', 'http://termportal.fao.org/faonocs/appl/'),
(582, 76, 'IQ', 'ar', 'العراق', 'جمهورية العراق ', 'http://termportal.fao.org/faonocs/appl/'),
(583, 76, 'IQ', 'en', 'Iraq', 'the Republic of Iraq', 'http://termportal.fao.org/faonocs/appl/'),
(584, 76, 'IQ', 'es', 'Iraq', 'la República del Iraq', 'http://termportal.fao.org/faonocs/appl/'),
(585, 76, 'IQ', 'fr', 'Iraq', 'la République d\'Iraq', 'http://termportal.fao.org/faonocs/appl/'),
(586, 76, 'IQ', 'it', 'Iraq', 'Repubblica dell\'Iraq', 'http://termportal.fao.org/faonocs/appl/'),
(587, 76, 'IQ', 'zh', '伊拉克', '伊拉克共和国', 'http://termportal.fao.org/faonocs/appl/'),
(588, 76, 'IQ', 'ru', 'Ирак', 'Республика Ирак', 'http://termportal.fao.org/faonocs/appl/'),
(589, 73, 'IS', 'ar', 'آيسلندا', 'آيسلندا جمهورية ', 'http://termportal.fao.org/faonocs/appl/'),
(590, 73, 'IS', 'en', 'Iceland', 'the Republic of Iceland', 'http://termportal.fao.org/faonocs/appl/'),
(591, 73, 'IS', 'es', 'Islandia', 'la República de Islandia', 'http://termportal.fao.org/faonocs/appl/'),
(592, 73, 'IS', 'fr', 'Islande', 'la République d\'Islande', 'http://termportal.fao.org/faonocs/appl/'),
(593, 73, 'IS', 'it', 'Islanda', 'Repubblica d\'Islanda', 'http://termportal.fao.org/faonocs/appl/'),
(594, 73, 'IS', 'zh', '冰 岛', '冰岛共和国', 'http://termportal.fao.org/faonocs/appl/'),
(595, 73, 'IS', 'ru', 'Исландия', 'Республика Исландия', 'http://termportal.fao.org/faonocs/appl/'),
(596, 78, 'IL', 'ar', 'إسرائيل', 'إسرائيل دولة ', 'http://termportal.fao.org/faonocs/appl/'),
(597, 78, 'IL', 'en', 'Israel', 'the State of Israel', 'http://termportal.fao.org/faonocs/appl/'),
(598, 78, 'IL', 'es', 'Israel', 'el Estado de Israel', 'http://termportal.fao.org/faonocs/appl/'),
(599, 78, 'IL', 'fr', 'Israël', 'l\'État d\'Israël', 'http://termportal.fao.org/faonocs/appl/'),
(600, 78, 'IL', 'it', 'Israele', 'Stato d\'Israele', 'http://termportal.fao.org/faonocs/appl/'),
(601, 78, 'IL', 'zh', '以色列', '以色列国', 'http://termportal.fao.org/faonocs/appl/'),
(602, 78, 'IL', 'ru', 'Израиль', 'Государство Израиль', 'http://termportal.fao.org/faonocs/appl/'),
(603, 79, 'IT', 'ar', 'إيطاليا', 'الإيطالية الجمهورية ', 'http://termportal.fao.org/faonocs/appl/'),
(604, 79, 'IT', 'en', 'Italy', 'the Republic of Italy', 'http://termportal.fao.org/faonocs/appl/'),
(605, 79, 'IT', 'es', 'Italia', 'la República Italiana', 'http://termportal.fao.org/faonocs/appl/'),
(606, 79, 'IT', 'fr', 'Italie', 'la République italienne', 'http://termportal.fao.org/faonocs/appl/'),
(607, 79, 'IT', 'it', 'Italia', 'Repubblica italiana', 'http://termportal.fao.org/faonocs/appl/'),
(608, 79, 'IT', 'zh', '意大利', '意大利共和国', 'http://termportal.fao.org/faonocs/appl/'),
(609, 79, 'IT', 'ru', 'Италия', 'Итальянская Республика', 'http://termportal.fao.org/faonocs/appl/'),
(610, 80, 'JM', 'ar', 'جامايكا', 'جامايكا', 'http://termportal.fao.org/faonocs/appl/'),
(611, 80, 'JM', 'en', 'Jamaica', 'Jamaica', 'http://termportal.fao.org/faonocs/appl/'),
(612, 80, 'JM', 'es', 'Jamaica', 'Jamaica', 'http://termportal.fao.org/faonocs/appl/'),
(613, 80, 'JM', 'fr', 'Jamaïque', 'la Jamaïque', 'http://termportal.fao.org/faonocs/appl/'),
(614, 80, 'JM', 'it', 'Giamaica', 'Giamaica', 'http://termportal.fao.org/faonocs/appl/'),
(615, 80, 'JM', 'zh', '牙买加', '牙买加', 'http://termportal.fao.org/faonocs/appl/'),
(616, 80, 'JM', 'ru', 'Ямайка', 'Ямайка', 'http://termportal.fao.org/faonocs/appl/'),
(617, 82, 'JO', 'ar', 'الأردن', 'الهاشمية الأردنية المملكة ', 'http://termportal.fao.org/faonocs/appl/'),
(618, 82, 'JO', 'en', 'Jordan', 'the Hashemite Kingdom of Jordan', 'http://termportal.fao.org/faonocs/appl/'),
(619, 82, 'JO', 'es', 'Jordania', 'el Reino Hachemita de Jordania', 'http://termportal.fao.org/faonocs/appl/'),
(620, 82, 'JO', 'fr', 'Jordanie', 'le Royaume hachémite de Jordanie', 'http://termportal.fao.org/faonocs/appl/'),
(621, 82, 'JO', 'it', 'Giordania', 'Regno hascemita di Giordania', 'http://termportal.fao.org/faonocs/appl/'),
(622, 82, 'JO', 'zh', '约 旦', '约旦哈希姆王国', 'http://termportal.fao.org/faonocs/appl/'),
(623, 82, 'JO', 'ru', 'Иордания', 'Иорданское Хашимитское Королевство', 'http://termportal.fao.org/faonocs/appl/'),
(624, 81, 'JP', 'ar', 'اليابان', 'اليابان', 'http://termportal.fao.org/faonocs/appl/'),
(625, 81, 'JP', 'en', 'Japan', 'Japan', 'http://termportal.fao.org/faonocs/appl/'),
(626, 81, 'JP', 'es', 'Japón', 'el Japón', 'http://termportal.fao.org/faonocs/appl/'),
(627, 81, 'JP', 'fr', 'Japon', 'le Japon', 'http://termportal.fao.org/faonocs/appl/'),
(628, 81, 'JP', 'it', 'Giappone', 'Giappone', 'http://termportal.fao.org/faonocs/appl/'),
(629, 81, 'JP', 'zh', '日 本', '日本国', 'http://termportal.fao.org/faonocs/appl/'),
(630, 81, 'JP', 'ru', 'Япония', 'Япония', 'http://termportal.fao.org/faonocs/appl/'),
(631, 83, 'KZ', 'ar', 'كازاخستان', 'جمهورية كازاخستان ', 'http://termportal.fao.org/faonocs/appl/'),
(632, 83, 'KZ', 'en', 'Kazakhstan', 'the Republic of Kazakhstan', 'http://termportal.fao.org/faonocs/appl/'),
(633, 83, 'KZ', 'es', 'Kazajstán', 'la República de Kazajstán', 'http://termportal.fao.org/faonocs/appl/'),
(634, 83, 'KZ', 'fr', 'Kazakhstan', 'la République du Kazakhstan', 'http://termportal.fao.org/faonocs/appl/'),
(635, 83, 'KZ', 'it', 'Kazakistan', 'Repubblica del Kazakhstan', 'http://termportal.fao.org/faonocs/appl/'),
(636, 83, 'KZ', 'zh', '哈萨克斯坦', '哈萨克斯坦共和国', 'http://termportal.fao.org/faonocs/appl/'),
(637, 83, 'KZ', 'ru', 'Казахстан', 'Республика Казахстан', 'http://termportal.fao.org/faonocs/appl/'),
(638, 84, 'KE', 'ar', 'كينيا', 'كينيا جمهورية ', 'http://termportal.fao.org/faonocs/appl/'),
(639, 84, 'KE', 'en', 'Kenya', 'the Republic of Kenya', 'http://termportal.fao.org/faonocs/appl/'),
(640, 84, 'KE', 'es', 'Kenya', 'la República de Kenya', 'http://termportal.fao.org/faonocs/appl/'),
(641, 84, 'KE', 'fr', 'Kenya', 'la République du Kenya', 'http://termportal.fao.org/faonocs/appl/'),
(642, 84, 'KE', 'it', 'Kenya', 'Repubblica del Kenya', 'http://termportal.fao.org/faonocs/appl/'),
(643, 84, 'KE', 'zh', '肯尼亚', '肯尼亚共和国', 'http://termportal.fao.org/faonocs/appl/'),
(644, 84, 'KE', 'ru', 'Кения', 'Республика Кения', 'http://termportal.fao.org/faonocs/appl/'),
(645, 87, 'KG', 'ar', 'قيرغيزستان', 'جمهورية القيرغيز ', 'http://termportal.fao.org/faonocs/appl/'),
(646, 87, 'KG', 'en', 'Kyrgyzstan', 'the Kyrgyz Republic', 'http://termportal.fao.org/faonocs/appl/'),
(647, 87, 'KG', 'es', 'Kirguistán', 'la República Kirguisa', 'http://termportal.fao.org/faonocs/appl/'),
(648, 87, 'KG', 'fr', 'Kirghizistan', 'la République kirghize', 'http://termportal.fao.org/faonocs/appl/'),
(649, 87, 'KG', 'it', 'Kirghizistan', 'Repubblica di Kirghizistan', 'http://termportal.fao.org/faonocs/appl/'),
(650, 87, 'KG', 'zh', '吉尔吉斯斯坦', '吉尔吉斯共和国', 'http://termportal.fao.org/faonocs/appl/'),
(651, 87, 'KG', 'ru', 'Кыргызстан', 'Кыргызская Республика', 'http://termportal.fao.org/faonocs/appl/'),
(652, 28, 'KH', 'ar', 'كمبوديا', 'مملكة كمبوديا ', 'http://termportal.fao.org/faonocs/appl/'),
(653, 28, 'KH', 'en', 'Cambodia', 'the Kingdom of Cambodia', 'http://termportal.fao.org/faonocs/appl/'),
(654, 28, 'KH', 'es', 'Camboya', 'el Reino de Camboya', 'http://termportal.fao.org/faonocs/appl/'),
(655, 28, 'KH', 'fr', 'Cambodge', 'le Royaume du Cambodge', 'http://termportal.fao.org/faonocs/appl/'),
(656, 28, 'KH', 'it', 'Cambogia', 'Regno di Cambogia', 'http://termportal.fao.org/faonocs/appl/'),
(657, 28, 'KH', 'zh', '柬埔寨', '柬埔寨王国', 'http://termportal.fao.org/faonocs/appl/'),
(658, 28, 'KH', 'ru', 'Камбоджа', 'Королевство Камбоджа', 'http://termportal.fao.org/faonocs/appl/'),
(659, 85, 'KI', 'ar', 'كيريباس', 'كيريباس  جمهورية ', 'http://termportal.fao.org/faonocs/appl/'),
(660, 85, 'KI', 'en', 'Kiribati', 'the Republic of Kiribati', 'http://termportal.fao.org/faonocs/appl/'),
(661, 85, 'KI', 'es', 'Kiribati', 'la República de Kiribati', 'http://termportal.fao.org/faonocs/appl/'),
(662, 85, 'KI', 'fr', 'Kiribati', 'la République de Kiribati', 'http://termportal.fao.org/faonocs/appl/'),
(663, 85, 'KI', 'it', 'Kiribati', 'Repubblica di Kiribati', 'http://termportal.fao.org/faonocs/appl/'),
(664, 85, 'KI', 'zh', '基里巴斯', '基里巴斯共和国', 'http://termportal.fao.org/faonocs/appl/'),
(665, 85, 'KI', 'ru', 'Кирибати', 'Республика Кирибати', 'http://termportal.fao.org/faonocs/appl/'),
(666, 136, 'KN', 'ar', 'ونيفيس كيتس سانت ', 'ونيفيس كيتس سانت ', 'http://termportal.fao.org/faonocs/appl/'),
(667, 136, 'KN', 'en', 'Saint Kitts and Nevis', 'Saint Kitts and Nevis', 'http://termportal.fao.org/faonocs/appl/'),
(668, 136, 'KN', 'es', 'Saint Kitts y Nevis', 'Saint Kitts y Nevis', 'http://termportal.fao.org/faonocs/appl/'),
(669, 136, 'KN', 'fr', 'Saint-Kitts-et-Nevis', 'Saint-Kitts-et-Nevis', 'http://termportal.fao.org/faonocs/appl/'),
(670, 136, 'KN', 'it', 'Saint Christopher e Nevis', 'Federazione di Saint Kitts e Nevis', 'http://termportal.fao.org/faonocs/appl/'),
(671, 136, 'KN', 'zh', '圣基茨和尼维斯', '圣基茨和尼维斯', 'http://termportal.fao.org/faonocs/appl/'),
(672, 136, 'KN', 'ru', 'Сент-Китс и Невис', 'Сент-Китс и Невис', 'http://termportal.fao.org/faonocs/appl/'),
(673, 189, 'KR', 'ar', 'جمهورية كوريا ', 'جمهورية كوريا ', 'http://termportal.fao.org/faonocs/appl/'),
(674, 189, 'KR', 'en', 'Republic of Korea', 'the Republic of Korea', 'http://termportal.fao.org/faonocs/appl/'),
(675, 189, 'KR', 'es', 'República de Corea', 'la República de Corea', 'http://termportal.fao.org/faonocs/appl/'),
(676, 189, 'KR', 'fr', 'République de Corée', 'la République de Corée', 'http://termportal.fao.org/faonocs/appl/'),
(677, 189, 'KR', 'it', 'Repubblica di Corea', 'Repubblica di Corea', 'http://termportal.fao.org/faonocs/appl/'),
(678, 189, 'KR', 'zh', '大韩民国', '大韩民国', 'http://termportal.fao.org/faonocs/appl/'),
(679, 189, 'KR', 'ru', 'Республика Корея', 'Республика Корея', 'http://termportal.fao.org/faonocs/appl/'),
(680, 86, 'KW', 'ar', 'الكويت', 'الكويت دولة ', 'http://termportal.fao.org/faonocs/appl/'),
(681, 86, 'KW', 'en', 'Kuwait', 'the State of Kuwait', 'http://termportal.fao.org/faonocs/appl/'),
(682, 86, 'KW', 'es', 'Kuwait', 'el Estado de Kuwait', 'http://termportal.fao.org/faonocs/appl/'),
(683, 86, 'KW', 'fr', 'Koweït', 'l\'État du Koweït', 'http://termportal.fao.org/faonocs/appl/'),
(684, 86, 'KW', 'it', 'Kuwait', 'Stato del Kuwait', 'http://termportal.fao.org/faonocs/appl/'),
(685, 86, 'KW', 'zh', '科威特', '科威特国', 'http://termportal.fao.org/faonocs/appl/'),
(686, 86, 'KW', 'ru', 'Кувейт', 'Государство Кувейт', 'http://termportal.fao.org/faonocs/appl/'),
(687, 88, 'LA', 'ar', 'الشعبية الديمقراطية لاو جمهورية ', 'الشعبية الديمقراطية لاو جمهورية ', 'http://termportal.fao.org/faonocs/appl/'),
(688, 88, 'LA', 'en', 'Lao People\'s Democratic Republic', 'the Lao People\'s Democratic Republic', 'http://termportal.fao.org/faonocs/appl/'),
(689, 88, 'LA', 'es', 'República Democrática Popular Lao', 'la República Democrática Popular Lao', 'http://termportal.fao.org/faonocs/appl/'),
(690, 88, 'LA', 'fr', 'République démocratique populaire lao', 'la République démocratique populaire lao', 'http://termportal.fao.org/faonocs/appl/'),
(691, 88, 'LA', 'it', 'Repubblica democratica popolare del Laos', 'Repubblica democratica popolare del Laos', 'http://termportal.fao.org/faonocs/appl/'),
(692, 88, 'LA', 'zh', '老挝人民民主共和国', '老挝人民民主共和国', 'http://termportal.fao.org/faonocs/appl/'),
(693, 88, 'LA', 'ru', 'Лаосская Народно-Демократическая Республика', 'Лаосская Народно-Демократическая Республика', 'http://termportal.fao.org/faonocs/appl/'),
(694, 90, 'LB', 'ar', 'لبنان', 'اللبنانية الجمهورية ', 'http://termportal.fao.org/faonocs/appl/'),
(695, 90, 'LB', 'en', 'Lebanon', 'the Lebanese Republic', 'http://termportal.fao.org/faonocs/appl/'),
(696, 90, 'LB', 'es', 'Líbano', 'la República libanesa', 'http://termportal.fao.org/faonocs/appl/'),
(697, 90, 'LB', 'fr', 'Liban', 'la République libanaise', 'http://termportal.fao.org/faonocs/appl/'),
(698, 90, 'LB', 'it', 'Libano', 'Repubblica libanese', 'http://termportal.fao.org/faonocs/appl/'),
(699, 90, 'LB', 'zh', '黎巴嫩', '黎巴嫩共和国', 'http://termportal.fao.org/faonocs/appl/'),
(700, 90, 'LB', 'ru', 'Ливан', 'Ливанская Республика', 'http://termportal.fao.org/faonocs/appl/'),
(701, 92, 'LR', 'ar', 'ليبريا', 'جمهورية ليبريا ', 'http://termportal.fao.org/faonocs/appl/'),
(702, 92, 'LR', 'en', 'Liberia', 'the Republic of Liberia', 'http://termportal.fao.org/faonocs/appl/'),
(703, 92, 'LR', 'es', 'Liberia', 'la República de Liberia', 'http://termportal.fao.org/faonocs/appl/'),
(704, 92, 'LR', 'fr', 'Libéria', 'la République du Libéria', 'http://termportal.fao.org/faonocs/appl/'),
(705, 92, 'LR', 'it', 'Liberia', 'Repubblica di Liberia', 'http://termportal.fao.org/faonocs/appl/'),
(706, 92, 'LR', 'zh', '利比里亚', '利比里亚共和国', 'http://termportal.fao.org/faonocs/appl/'),
(707, 92, 'LR', 'ru', 'Либерия', 'Республика Либерия', 'http://termportal.fao.org/faonocs/appl/'),
(708, 93, 'LY', 'ar', 'ليبيا', 'ليبيا', 'http://termportal.fao.org/faonocs/appl/'),
(709, 93, 'LY', 'en', 'Libya', 'Libya', 'http://termportal.fao.org/faonocs/appl/'),
(710, 93, 'LY', 'es', 'Libia', 'Libia', 'http://termportal.fao.org/faonocs/appl/'),
(711, 93, 'LY', 'fr', 'Libye', 'la Libye', 'http://termportal.fao.org/faonocs/appl/'),
(712, 93, 'LY', 'it', 'Libia', 'Libia', 'http://termportal.fao.org/faonocs/appl/'),
(713, 93, 'LY', 'zh', '利比亚', '利比亚', 'http://termportal.fao.org/faonocs/appl/'),
(714, 93, 'LY', 'ru', 'Ливия', 'Ливия', 'http://termportal.fao.org/faonocs/appl/'),
(715, 137, 'LC', 'ar', 'لوسيا سانت ', 'لوسيا سانت ', 'http://termportal.fao.org/faonocs/appl/'),
(716, 137, 'LC', 'en', 'Saint Lucia', 'Saint Lucia', 'http://termportal.fao.org/faonocs/appl/'),
(717, 137, 'LC', 'es', 'Santa Lucía', 'Santa Lucía', 'http://termportal.fao.org/faonocs/appl/'),
(718, 137, 'LC', 'fr', 'Sainte-Lucie', 'Sainte-Lucie', 'http://termportal.fao.org/faonocs/appl/'),
(719, 137, 'LC', 'it', 'Santa Lucia  ', 'Santa Lucia  ', 'http://termportal.fao.org/faonocs/appl/'),
(720, 137, 'LC', 'zh', '圣卢西亚', '圣卢西亚', 'http://termportal.fao.org/faonocs/appl/'),
(721, 137, 'LC', 'ru', 'Сент-Люсия', 'Сент-Люсия', 'http://termportal.fao.org/faonocs/appl/'),
(722, 94, 'LI', 'ar', 'لختنشتاين', 'إمارة لختنشتاين ', 'http://termportal.fao.org/faonocs/appl/'),
(723, 94, 'LI', 'en', 'Liechtenstein', 'the Principality of Liechtenstein', 'http://termportal.fao.org/faonocs/appl/'),
(724, 94, 'LI', 'es', 'Liechtenstein', 'el Principado de Liechtenstein', 'http://termportal.fao.org/faonocs/appl/'),
(725, 94, 'LI', 'fr', 'Liechtenstein', 'la Principauté du Liechtenstein', 'http://termportal.fao.org/faonocs/appl/'),
(726, 94, 'LI', 'it', 'Liechtenstein', 'Principato del Liechtenstein', 'http://termportal.fao.org/faonocs/appl/'),
(727, 94, 'LI', 'zh', '列支敦士登', '列支敦士登公国', 'http://termportal.fao.org/faonocs/appl/'),
(728, 94, 'LI', 'ru', 'Лихтенштейн', 'Княжество Лихтенштейн', 'http://termportal.fao.org/faonocs/appl/'),
(729, 154, 'LK', 'ar', 'سري لانكا ', 'جمهورية سري لانكا الاشتراكية الديمقراطية ', 'http://termportal.fao.org/faonocs/appl/'),
(730, 154, 'LK', 'en', 'Sri Lanka', 'the Democratic Socialist Republic of Sri Lanka', 'http://termportal.fao.org/faonocs/appl/'),
(731, 154, 'LK', 'es', 'Sri Lanka', 'la República Socialista Democrática de Sri Lanka', 'http://termportal.fao.org/faonocs/appl/'),
(732, 154, 'LK', 'fr', 'Sri Lanka', 'la République socialiste démocratique de Sri Lanka', 'http://termportal.fao.org/faonocs/appl/'),
(733, 154, 'LK', 'it', 'Sri Lanka', 'Repubblica democratica socialista di Sri Lanka', 'http://termportal.fao.org/faonocs/appl/'),
(734, 154, 'LK', 'zh', '斯里兰卡', '斯里兰卡民主社会主义共和国', 'http://termportal.fao.org/faonocs/appl/'),
(735, 154, 'LK', 'ru', 'Шри-Ланка', 'Демократическая Социалистическая Республика Шри-Ланка', 'http://termportal.fao.org/faonocs/appl/'),
(736, 91, 'LS', 'ar', 'ليسوتو', 'ليسوتو مملكة ', 'http://termportal.fao.org/faonocs/appl/'),
(737, 91, 'LS', 'en', 'Lesotho', 'the Kingdom of Lesotho', 'http://termportal.fao.org/faonocs/appl/'),
(738, 91, 'LS', 'es', 'Lesotho', 'el Reino de Lesotho', 'http://termportal.fao.org/faonocs/appl/'),
(739, 91, 'LS', 'fr', 'Lesotho', 'le Royaume du Lesotho', 'http://termportal.fao.org/faonocs/appl/'),
(740, 91, 'LS', 'it', 'Lesotho', 'Regno di Lesotho', 'http://termportal.fao.org/faonocs/appl/'),
(741, 91, 'LS', 'zh', '莱索托', '莱索托王国', 'http://termportal.fao.org/faonocs/appl/'),
(742, 91, 'LS', 'ru', 'Лесото', 'Королевство Лесото', 'http://termportal.fao.org/faonocs/appl/'),
(743, 95, 'LT', 'ar', 'ليتوانيا', 'جمهورية ليتوانيا ', 'http://termportal.fao.org/faonocs/appl/'),
(744, 95, 'LT', 'en', 'Lithuania', 'the Republic of Lithuania', 'http://termportal.fao.org/faonocs/appl/'),
(745, 95, 'LT', 'es', 'Lituania', 'la República de Lituania', 'http://termportal.fao.org/faonocs/appl/'),
(746, 95, 'LT', 'fr', 'Lituanie', 'la République de Lituanie', 'http://termportal.fao.org/faonocs/appl/'),
(747, 95, 'LT', 'it', 'Lituania', 'Repubblica di Lituania', 'http://termportal.fao.org/faonocs/appl/'),
(748, 95, 'LT', 'zh', '立陶宛', '立陶宛共和国', 'http://termportal.fao.org/faonocs/appl/'),
(749, 95, 'LT', 'ru', 'Литва', 'Литовская Республика', 'http://termportal.fao.org/faonocs/appl/'),
(750, 96, 'LU', 'ar', 'لكسمبرغ', 'الكبرى لكسمبرغ دوقية ', 'http://termportal.fao.org/faonocs/appl/'),
(751, 96, 'LU', 'en', 'Luxembourg', 'the Grand Duchy of Luxembourg', 'http://termportal.fao.org/faonocs/appl/'),
(752, 96, 'LU', 'es', 'Luxemburgo', 'el Gran Ducado de Luxemburgo', 'http://termportal.fao.org/faonocs/appl/'),
(753, 96, 'LU', 'fr', 'Luxembourg', 'le Grand-Duché de Luxembourg', 'http://termportal.fao.org/faonocs/appl/'),
(754, 96, 'LU', 'it', 'Lussemburgo', 'Granducato di Lussemburgo', 'http://termportal.fao.org/faonocs/appl/'),
(755, 96, 'LU', 'zh', '卢森堡', '卢森堡大公国', 'http://termportal.fao.org/faonocs/appl/'),
(756, 96, 'LU', 'ru', 'Люксембург', 'Великое Герцогство Люксембург', 'http://termportal.fao.org/faonocs/appl/'),
(757, 89, 'LV', 'ar', 'لاتفيا', 'جمهورية لاتفيا ', 'http://termportal.fao.org/faonocs/appl/'),
(758, 89, 'LV', 'en', 'Latvia', 'the Republic of Latvia', 'http://termportal.fao.org/faonocs/appl/'),
(759, 89, 'LV', 'es', 'Letonia', 'la República de Letonia', 'http://termportal.fao.org/faonocs/appl/'),
(760, 89, 'LV', 'fr', 'Lettonie', 'la République de Lettonie', 'http://termportal.fao.org/faonocs/appl/'),
(761, 89, 'LV', 'it', 'Lettonia', 'Repubblica di Lettonia', 'http://termportal.fao.org/faonocs/appl/'),
(762, 89, 'LV', 'zh', '拉脱维亚', '拉脱维亚共和国', 'http://termportal.fao.org/faonocs/appl/'),
(763, 89, 'LV', 'ru', 'Латвия', 'Латвийская Республика', 'http://termportal.fao.org/faonocs/appl/'),
(764, 110, 'MA', 'ar', 'المغرب', 'المملكة المغربية ', 'http://termportal.fao.org/faonocs/appl/'),
(765, 110, 'MA', 'en', 'Morocco', 'the Kingdom of Morocco', 'http://termportal.fao.org/faonocs/appl/'),
(766, 110, 'MA', 'es', 'Marruecos', 'el Reino de Marruecos', 'http://termportal.fao.org/faonocs/appl/'),
(767, 110, 'MA', 'fr', 'Maroc', 'le Royaume du Maroc', 'http://termportal.fao.org/faonocs/appl/'),
(768, 110, 'MA', 'it', 'Marocco', 'Regno del Marocco', 'http://termportal.fao.org/faonocs/appl/'),
(769, 110, 'MA', 'zh', '摩洛哥', '摩洛哥王国', 'http://termportal.fao.org/faonocs/appl/'),
(770, 110, 'MA', 'ru', 'Марокко', 'Королевство Марокко', 'http://termportal.fao.org/faonocs/appl/'),
(771, 107, 'MC', 'ar', 'موناكو', 'إمارة موناكو ', 'http://termportal.fao.org/faonocs/appl/'),
(772, 107, 'MC', 'en', 'Monaco', 'the Principality of Monaco', 'http://termportal.fao.org/faonocs/appl/'),
(773, 107, 'MC', 'es', 'Mónaco', 'el Principado de Mónaco', 'http://termportal.fao.org/faonocs/appl/'),
(774, 107, 'MC', 'fr', 'Monaco', 'la Principauté de Monaco', 'http://termportal.fao.org/faonocs/appl/'),
(775, 107, 'MC', 'it', 'Monaco', 'Principato di Monaco', 'http://termportal.fao.org/faonocs/appl/'),
(776, 107, 'MC', 'zh', '摩纳哥', '摩纳哥公国', 'http://termportal.fao.org/faonocs/appl/'),
(777, 107, 'MC', 'ru', 'Монако', 'Княжество Монако', 'http://termportal.fao.org/faonocs/appl/'),
(778, 190, 'MD', 'ar', 'جمهورية مولدوفا ', 'جمهورية مولدوفا ', 'http://termportal.fao.org/faonocs/appl/'),
(779, 190, 'MD', 'en', 'Republic of Moldova', 'the Republic of Moldova', 'http://termportal.fao.org/faonocs/appl/'),
(780, 190, 'MD', 'es', 'República de Moldova', 'la República de Moldova', 'http://termportal.fao.org/faonocs/appl/'),
(781, 190, 'MD', 'fr', 'République de Moldova', 'la République de Moldova', 'http://termportal.fao.org/faonocs/appl/'),
(782, 190, 'MD', 'it', 'Repubblica di Moldova', 'Repubblica di Moldova', 'http://termportal.fao.org/faonocs/appl/'),
(783, 190, 'MD', 'zh', '摩尔多瓦共和国', '摩尔多瓦共和国', 'http://termportal.fao.org/faonocs/appl/'),
(784, 190, 'MD', 'ru', 'Республика Молдова', 'Республика Молдова', 'http://termportal.fao.org/faonocs/appl/'),
(785, 97, 'MG', 'ar', 'مدغشقر', 'جمهورية مدغشقر ', 'http://termportal.fao.org/faonocs/appl/'),
(786, 97, 'MG', 'en', 'Madagascar', 'the Republic of Madagascar', 'http://termportal.fao.org/faonocs/appl/'),
(787, 97, 'MG', 'es', 'Madagascar', 'la República de Madagascar', 'http://termportal.fao.org/faonocs/appl/'),
(788, 97, 'MG', 'fr', 'Madagascar', 'la République de Madagascar', 'http://termportal.fao.org/faonocs/appl/'),
(789, 97, 'MG', 'it', 'Madagascar', 'Repubblica del Madagascar', 'http://termportal.fao.org/faonocs/appl/'),
(790, 97, 'MG', 'zh', '马达加斯加', '马达加斯加共和国', 'http://termportal.fao.org/faonocs/appl/'),
(791, 97, 'MG', 'ru', 'Мадагаскар', 'Республика Мадагаскар', 'http://termportal.fao.org/faonocs/appl/'),
(792, 100, 'MV', 'ar', 'ملديف', 'جمهورية ملديف ', 'http://termportal.fao.org/faonocs/appl/'),
(793, 100, 'MV', 'en', 'Maldives', 'the Republic of Maldives', 'http://termportal.fao.org/faonocs/appl/'),
(794, 100, 'MV', 'es', 'Maldivas', 'la República de Maldivas', 'http://termportal.fao.org/faonocs/appl/'),
(795, 100, 'MV', 'fr', 'Maldives', 'la République des Maldives', 'http://termportal.fao.org/faonocs/appl/'),
(796, 100, 'MV', 'it', 'Maldive', 'Repubblica delle Maldive', 'http://termportal.fao.org/faonocs/appl/'),
(797, 100, 'MV', 'zh', '马尔代夫', '马尔代夫共和国', 'http://termportal.fao.org/faonocs/appl/'),
(798, 100, 'MV', 'ru', 'Мальдивы', 'Мальдивская Республика', 'http://termportal.fao.org/faonocs/appl/'),
(799, 106, 'MX', 'ar', 'المكسيك', 'المكسيكية المتحدة الولايات ', 'http://termportal.fao.org/faonocs/appl/'),
(800, 106, 'MX', 'en', 'Mexico', 'the United Mexican States', 'http://termportal.fao.org/faonocs/appl/'),
(801, 106, 'MX', 'es', 'México', 'los Estados Unidos Mexicanos', 'http://termportal.fao.org/faonocs/appl/'),
(802, 106, 'MX', 'fr', 'Mexique', 'les États-Unis du Mexique', 'http://termportal.fao.org/faonocs/appl/'),
(803, 106, 'MX', 'it', 'Messico', 'Stati Uniti messicani', 'http://termportal.fao.org/faonocs/appl/'),
(804, 106, 'MX', 'zh', '墨西哥', '墨西哥合众国', 'http://termportal.fao.org/faonocs/appl/'),
(805, 106, 'MX', 'ru', 'Мексика', 'Мексиканские Соединенные Штаты', 'http://termportal.fao.org/faonocs/appl/'),
(806, 103, 'MH', 'ar', 'جزر مارشال ', 'جمهورية جزر مارشال ', 'http://termportal.fao.org/faonocs/appl/'),
(807, 103, 'MH', 'en', 'Marshall Islands', 'the Republic of the Marshall Islands', 'http://termportal.fao.org/faonocs/appl/'),
(808, 103, 'MH', 'es', 'Islas Marshall', 'la República de las Islas Marshall', 'http://termportal.fao.org/faonocs/appl/'),
(809, 103, 'MH', 'fr', 'Îles Marshall', 'la République des Îles Marshall', 'http://termportal.fao.org/faonocs/appl/'),
(810, 103, 'MH', 'it', 'Isole Marshall', 'Repubblica delle Isole Marshall', 'http://termportal.fao.org/faonocs/appl/'),
(811, 103, 'MH', 'zh', '马绍尔群岛', '马绍尔群岛共和国', 'http://termportal.fao.org/faonocs/appl/'),
(812, 103, 'MH', 'ru', 'Маршалловы Острова', 'Республика Маршалловы Острова', 'http://termportal.fao.org/faonocs/appl/'),
(813, 191, 'MK', 'ar', 'جمهورية مقدونيا اليوغوسلافية السابقة ', 'جمهورية مقدونيا اليوغوسلافية السابقة ', 'http://termportal.fao.org/faonocs/appl/'),
(814, 191, 'MK', 'en', 'The former Yugoslav Republic of Macedonia', 'The former Yugoslav Republic of Macedonia', 'http://termportal.fao.org/faonocs/appl/'),
(815, 191, 'MK', 'es', 'ex República Yugoslava de Macedonia', 'la ex República Yugoslava de Macedonia', 'http://termportal.fao.org/faonocs/appl/'),
(816, 191, 'MK', 'fr', 'ex-République yougoslave de Macédoine', 'l\'ex-République yougoslave de Macédoine', 'http://termportal.fao.org/faonocs/appl/'),
(817, 191, 'MK', 'it', 'ex Repubblica jugoslava di Macedonia', 'L\'ex Repubblica jugoslava di Macedonia', 'http://termportal.fao.org/faonocs/appl/'),
(818, 191, 'MK', 'zh', '前南斯拉夫的马其顿共和国', '前南斯拉夫的马其顿共和国', 'http://termportal.fao.org/faonocs/appl/'),
(819, 191, 'MK', 'ru', 'бывшая югославская Республика Македония', 'бывшая югославская Республика Македония', 'http://termportal.fao.org/faonocs/appl/'),
(820, 101, 'ML', 'ar', 'مالي', 'مالي جمهورية ', 'http://termportal.fao.org/faonocs/appl/'),
(821, 101, 'ML', 'en', 'Mali', 'the Republic of Mali', 'http://termportal.fao.org/faonocs/appl/'),
(822, 101, 'ML', 'es', 'Malí', 'la República de Malí', 'http://termportal.fao.org/faonocs/appl/'),
(823, 101, 'ML', 'fr', 'Mali', 'la République du Mali', 'http://termportal.fao.org/faonocs/appl/'),
(824, 101, 'ML', 'it', 'Mali', 'Repubblica del Mali', 'http://termportal.fao.org/faonocs/appl/'),
(825, 101, 'ML', 'zh', '马 里', '马里共和国', 'http://termportal.fao.org/faonocs/appl/'),
(826, 101, 'ML', 'ru', 'Мали', 'Республика Мали', 'http://termportal.fao.org/faonocs/appl/'),
(827, 102, 'MT', 'ar', 'مالطة', 'جمهورية مالطة ', 'http://termportal.fao.org/faonocs/appl/'),
(828, 102, 'MT', 'en', 'Malta', 'the Republic of Malta', 'http://termportal.fao.org/faonocs/appl/'),
(829, 102, 'MT', 'es', 'Malta', 'la República de Malta', 'http://termportal.fao.org/faonocs/appl/'),
(830, 102, 'MT', 'fr', 'Malte', 'la République de Malte', 'http://termportal.fao.org/faonocs/appl/'),
(831, 102, 'MT', 'it', 'Malta', 'Repubblica di Malta', 'http://termportal.fao.org/faonocs/appl/'),
(832, 102, 'MT', 'zh', '马耳他', '马耳他共和国', 'http://termportal.fao.org/faonocs/appl/'),
(833, 102, 'MT', 'ru', 'Мальта', 'Республика Мальта', 'http://termportal.fao.org/faonocs/appl/'),
(834, 112, 'MM', 'ar', 'ميانمار', 'ميانمار اتحاد جمهورية ', 'http://termportal.fao.org/faonocs/appl/'),
(835, 112, 'MM', 'en', 'Myanmar', 'the Republic of the Union of Myanmar', 'http://termportal.fao.org/faonocs/appl/'),
(836, 112, 'MM', 'es', 'Myanmar', 'la República de la Unión de Myanmar', 'http://termportal.fao.org/faonocs/appl/'),
(837, 112, 'MM', 'fr', 'Myanmar', 'République de l\'Union du Myanmar', 'http://termportal.fao.org/faonocs/appl/'),
(838, 112, 'MM', 'it', 'Myanmar', 'Repubblica dell\'Unione di Myanmar', 'http://termportal.fao.org/faonocs/appl/'),
(839, 112, 'MM', 'zh', '缅 甸', '缅甸联邦共和国', 'http://termportal.fao.org/faonocs/appl/'),
(840, 112, 'MM', 'ru', 'Мьянма', 'Республика Союз Мьянма', 'http://termportal.fao.org/faonocs/appl/'),
(841, 109, 'ME', 'ar', 'الأسود الجبل ', 'الأسود الجبل ', 'http://termportal.fao.org/faonocs/appl/'),
(842, 109, 'ME', 'en', 'Montenegro', 'Montenegro', 'http://termportal.fao.org/faonocs/appl/'),
(843, 109, 'ME', 'es', 'Montenegro', 'Montenegro', 'http://termportal.fao.org/faonocs/appl/'),
(844, 109, 'ME', 'fr', 'Monténégro', 'le Monténégro', 'http://termportal.fao.org/faonocs/appl/'),
(845, 109, 'ME', 'it', 'Montenegro', 'Montenegro', 'http://termportal.fao.org/faonocs/appl/'),
(846, 109, 'ME', 'zh', '黑山', '黑山', 'http://termportal.fao.org/faonocs/appl/'),
(847, 109, 'ME', 'ru', 'Черногория', 'Черногория', 'http://termportal.fao.org/faonocs/appl/'),
(848, 108, 'MN', 'ar', 'منغوليا', 'منغوليا', 'http://termportal.fao.org/faonocs/appl/'),
(849, 108, 'MN', 'en', 'Mongolia', 'Mongolia', 'http://termportal.fao.org/faonocs/appl/'),
(850, 108, 'MN', 'es', 'Mongolia', 'Mongolia', 'http://termportal.fao.org/faonocs/appl/'),
(851, 108, 'MN', 'fr', 'Mongolie', 'la Mongolie', 'http://termportal.fao.org/faonocs/appl/'),
(852, 108, 'MN', 'it', 'Mongolia', 'Mongolia', 'http://termportal.fao.org/faonocs/appl/'),
(853, 108, 'MN', 'zh', '蒙 古', '蒙古国', 'http://termportal.fao.org/faonocs/appl/'),
(854, 108, 'MN', 'ru', 'Монголия', 'Монголия', 'http://termportal.fao.org/faonocs/appl/'),
(855, 111, 'MZ', 'ar', 'موزامبيق', 'جمهورية موزامبيق ', 'http://termportal.fao.org/faonocs/appl/'),
(856, 111, 'MZ', 'en', 'Mozambique', 'the Republic of Mozambique', 'http://termportal.fao.org/faonocs/appl/'),
(857, 111, 'MZ', 'es', 'Mozambique', 'la República de Mozambique', 'http://termportal.fao.org/faonocs/appl/'),
(858, 111, 'MZ', 'fr', 'Mozambique', 'la République du Mozambique', 'http://termportal.fao.org/faonocs/appl/'),
(859, 111, 'MZ', 'it', 'Mozambico', 'Repubblica del Mozambico', 'http://termportal.fao.org/faonocs/appl/'),
(860, 111, 'MZ', 'zh', '莫桑比克', '莫桑比克共和国', 'http://termportal.fao.org/faonocs/appl/'),
(861, 111, 'MZ', 'ru', 'Мозамбик', 'Республика Мозамбик', 'http://termportal.fao.org/faonocs/appl/'),
(862, 104, 'MR', 'ar', 'موريتانيا', 'الجمهورية الإسلامية الموريتانية ', 'http://termportal.fao.org/faonocs/appl/'),
(863, 104, 'MR', 'en', 'Mauritania', 'the Islamic Republic of Mauritania', 'http://termportal.fao.org/faonocs/appl/'),
(864, 104, 'MR', 'es', 'Mauritania', 'la República Islámica de Mauritania', 'http://termportal.fao.org/faonocs/appl/'),
(865, 104, 'MR', 'fr', 'Mauritanie', 'la République islamique de Mauritanie', 'http://termportal.fao.org/faonocs/appl/'),
(866, 104, 'MR', 'it', 'Mauritania', 'Repubblica islamica di Mauritania', 'http://termportal.fao.org/faonocs/appl/'),
(867, 104, 'MR', 'zh', '毛里塔尼亚', '毛里塔尼亚伊斯兰共和国', 'http://termportal.fao.org/faonocs/appl/'),
(868, 104, 'MR', 'ru', 'Мавритания', 'Исламская Республика Мавритания', 'http://termportal.fao.org/faonocs/appl/'),
(869, 105, 'MU', 'ar', 'موريشيوس', 'موريشيوس جمهورية ', 'http://termportal.fao.org/faonocs/appl/'),
(870, 105, 'MU', 'en', 'Mauritius', 'the Republic of Mauritius', 'http://termportal.fao.org/faonocs/appl/'),
(871, 105, 'MU', 'es', 'Mauricio', 'la República de Mauricio', 'http://termportal.fao.org/faonocs/appl/'),
(872, 105, 'MU', 'fr', 'Maurice', 'la République de Maurice', 'http://termportal.fao.org/faonocs/appl/'),
(873, 105, 'MU', 'it', 'Maurizio', 'Repubblica di Maurizio', 'http://termportal.fao.org/faonocs/appl/'),
(874, 105, 'MU', 'zh', '毛里求斯', '毛里求斯共和国', 'http://termportal.fao.org/faonocs/appl/'),
(875, 105, 'MU', 'ru', 'Маврикий', 'Республика Маврикий', 'http://termportal.fao.org/faonocs/appl/'),
(876, 98, 'MW', 'ar', 'ملاوي', 'جمهورية ملاوي ', 'http://termportal.fao.org/faonocs/appl/'),
(877, 98, 'MW', 'en', 'Malawi', 'the Republic of Malawi', 'http://termportal.fao.org/faonocs/appl/'),
(878, 98, 'MW', 'es', 'Malawi', 'la República de Malawi', 'http://termportal.fao.org/faonocs/appl/'),
(879, 98, 'MW', 'fr', 'Malawi', 'la République du Malawi', 'http://termportal.fao.org/faonocs/appl/'),
(880, 98, 'MW', 'it', 'Malawi', 'Repubblica del Malawi', 'http://termportal.fao.org/faonocs/appl/'),
(881, 98, 'MW', 'zh', '马拉维', '马拉维共和国', 'http://termportal.fao.org/faonocs/appl/'),
(882, 98, 'MW', 'ru', 'Малави', 'Республика Малави', 'http://termportal.fao.org/faonocs/appl/'),
(883, 99, 'MY', 'ar', 'ماليزيا', 'ماليزيا', 'http://termportal.fao.org/faonocs/appl/'),
(884, 99, 'MY', 'en', 'Malaysia', 'Malaysia', 'http://termportal.fao.org/faonocs/appl/'),
(885, 99, 'MY', 'es', 'Malasia', 'Malasia', 'http://termportal.fao.org/faonocs/appl/'),
(886, 99, 'MY', 'fr', 'Malaisie', 'la Malaisie', 'http://termportal.fao.org/faonocs/appl/'),
(887, 99, 'MY', 'it', 'Malaysia', 'Malaysia', 'http://termportal.fao.org/faonocs/appl/'),
(888, 99, 'MY', 'zh', '马来西亚', '马来西亚', 'http://termportal.fao.org/faonocs/appl/'),
(889, 99, 'MY', 'ru', 'Малайзия', 'Малайзия', 'http://termportal.fao.org/faonocs/appl/'),
(890, 113, 'NA', 'ar', 'ناميبيا', 'جمهورية ناميبيا ', 'http://termportal.fao.org/faonocs/appl/'),
(891, 113, 'NA', 'en', 'Namibia', 'the Republic of Namibia', 'http://termportal.fao.org/faonocs/appl/'),
(892, 113, 'NA', 'es', 'Namibia', 'la República de Namibia', 'http://termportal.fao.org/faonocs/appl/'),
(893, 113, 'NA', 'fr', 'Namibie', 'la République de Namibie', 'http://termportal.fao.org/faonocs/appl/'),
(894, 113, 'NA', 'it', 'Namibia', 'Repubblica di Namibia', 'http://termportal.fao.org/faonocs/appl/'),
(895, 113, 'NA', 'zh', '纳米比亚', '纳米比亚共和国', 'http://termportal.fao.org/faonocs/appl/'),
(896, 113, 'NA', 'ru', 'Намибия', 'Республика Намибия', 'http://termportal.fao.org/faonocs/appl/'),
(897, 119, 'NE', 'ar', 'النيجر', 'جمهورية النيجر ', 'http://termportal.fao.org/faonocs/appl/'),
(898, 119, 'NE', 'en', 'Niger', 'the Republic of the Niger', 'http://termportal.fao.org/faonocs/appl/'),
(899, 119, 'NE', 'es', 'Níger', 'la República del Níger', 'http://termportal.fao.org/faonocs/appl/'),
(900, 119, 'NE', 'fr', 'Niger', 'la République du Niger', 'http://termportal.fao.org/faonocs/appl/'),
(901, 119, 'NE', 'it', 'Niger', 'Repubblica del Niger', 'http://termportal.fao.org/faonocs/appl/'),
(902, 119, 'NE', 'zh', '尼日尔', '尼日尔共和国', 'http://termportal.fao.org/faonocs/appl/'),
(903, 119, 'NE', 'ru', 'Нигер', 'Республика Нигер', 'http://termportal.fao.org/faonocs/appl/'),
(904, 120, 'NG', 'ar', 'نيجيريا', 'الاتحادية نيجيريا جمهورية ', 'http://termportal.fao.org/faonocs/appl/'),
(905, 120, 'NG', 'en', 'Nigeria', 'the Federal Republic of Nigeria', 'http://termportal.fao.org/faonocs/appl/'),
(906, 120, 'NG', 'es', 'Nigeria', 'la República Federal de Nigeria', 'http://termportal.fao.org/faonocs/appl/'),
(907, 120, 'NG', 'fr', 'Nigéria', 'la République fédérale du Nigéria', 'http://termportal.fao.org/faonocs/appl/'),
(908, 120, 'NG', 'it', 'Nigeria', 'Repubblica federale della Nigeria', 'http://termportal.fao.org/faonocs/appl/'),
(909, 120, 'NG', 'zh', '尼日利亚', '尼日利亚联邦共和国', 'http://termportal.fao.org/faonocs/appl/'),
(910, 120, 'NG', 'ru', 'Нигерия', 'Федеративная Республика Нигерия', 'http://termportal.fao.org/faonocs/appl/'),
(911, 118, 'NI', 'ar', 'نيكاراغوا', 'جمهورية  نيكاراغوا ', 'http://termportal.fao.org/faonocs/appl/'),
(912, 118, 'NI', 'en', 'Nicaragua', 'the Republic of Nicaragua', 'http://termportal.fao.org/faonocs/appl/'),
(913, 118, 'NI', 'es', 'Nicaragua', 'la República de Nicaragua', 'http://termportal.fao.org/faonocs/appl/'),
(914, 118, 'NI', 'fr', 'Nicaragua', 'la République du Nicaragua', 'http://termportal.fao.org/faonocs/appl/'),
(915, 118, 'NI', 'it', 'Nicaragua', 'Repubblica di Nicaragua', 'http://termportal.fao.org/faonocs/appl/'),
(916, 118, 'NI', 'zh', '尼加拉瓜', '尼加拉瓜共和国', 'http://termportal.fao.org/faonocs/appl/'),
(917, 118, 'NI', 'ru', 'Никарагуа', 'Республика Никарагуа', 'http://termportal.fao.org/faonocs/appl/'),
(918, 192, 'NU', 'ar', 'نيوى', 'نيوى', 'http://termportal.fao.org/faonocs/appl/'),
(919, 192, 'NU', 'en', 'Niue', 'Niue', 'http://termportal.fao.org/faonocs/appl/'),
(920, 192, 'NU', 'es', 'Niue', 'Niue', 'http://termportal.fao.org/faonocs/appl/'),
(921, 192, 'NU', 'fr', 'Nioué', 'Nioué', 'http://termportal.fao.org/faonocs/appl/'),
(922, 192, 'NU', 'it', 'Niue', 'Niue', 'http://termportal.fao.org/faonocs/appl/'),
(923, 192, 'NU', 'zh', '纽 埃', '纽埃共和国', 'http://termportal.fao.org/faonocs/appl/'),
(924, 192, 'NU', 'ru', 'Ниуэ', 'Ниуэ', 'http://termportal.fao.org/faonocs/appl/'),
(925, 116, 'NL', 'ar', 'هولندا', 'هولندا مملكة ', 'http://termportal.fao.org/faonocs/appl/'),
(926, 116, 'NL', 'en', 'Netherlands', 'the Kingdom of the Netherlands', 'http://termportal.fao.org/faonocs/appl/'),
(927, 116, 'NL', 'es', 'Países Bajos', 'el Reino de los Países Bajos', 'http://termportal.fao.org/faonocs/appl/'),
(928, 116, 'NL', 'fr', 'Pays-Bas', 'le Royaume des Pays-Bas', 'http://termportal.fao.org/faonocs/appl/'),
(929, 116, 'NL', 'it', 'Paesi Bassi', 'Regno dei Paesi Bassi', 'http://termportal.fao.org/faonocs/appl/'),
(930, 116, 'NL', 'zh', '荷 兰', '荷兰王国', 'http://termportal.fao.org/faonocs/appl/'),
(931, 116, 'NL', 'ru', 'Нидерланды', 'Королевство Нидерландов', 'http://termportal.fao.org/faonocs/appl/'),
(932, 121, 'NO', 'ar', 'النرويج', 'النرويج مملكة ', 'http://termportal.fao.org/faonocs/appl/'),
(933, 121, 'NO', 'en', 'Norway', 'the Kingdom of Norway', 'http://termportal.fao.org/faonocs/appl/'),
(934, 121, 'NO', 'es', 'Noruega', 'el Reino de Noruega', 'http://termportal.fao.org/faonocs/appl/'),
(935, 121, 'NO', 'fr', 'Norvège', 'le Royaume de Norvège', 'http://termportal.fao.org/faonocs/appl/'),
(936, 121, 'NO', 'it', 'Norvegia', 'Regno di Norvegia', 'http://termportal.fao.org/faonocs/appl/'),
(937, 121, 'NO', 'zh', '挪 威', '挪威王国', 'http://termportal.fao.org/faonocs/appl/'),
(938, 121, 'NO', 'ru', 'Норвегия', 'Королевство Норвегия', 'http://termportal.fao.org/faonocs/appl/'),
(939, 115, 'NP', 'ar', 'نيبال', 'الاتحادية الديمقراطية نيبال جمهورية ', 'http://termportal.fao.org/faonocs/appl/'),
(940, 115, 'NP', 'en', 'Nepal', 'the Federal Democratic Republic of Nepal', 'http://termportal.fao.org/faonocs/appl/'),
(941, 115, 'NP', 'es', 'Nepal', 'la República Democrática Federal de Nepal', 'http://termportal.fao.org/faonocs/appl/'),
(942, 115, 'NP', 'fr', 'Népal', 'la République fédérale démocratique du Nepal', 'http://termportal.fao.org/faonocs/appl/'),
(943, 115, 'NP', 'it', 'Nepal', 'Repubblica Democratica Federale di Nepal', 'http://termportal.fao.org/faonocs/appl/'),
(944, 115, 'NP', 'zh', '尼泊尔', '尼泊尔联邦民主共和国', 'http://termportal.fao.org/faonocs/appl/'),
(945, 115, 'NP', 'ru', 'Непал', 'Федеративная Демократическая Республика Непал', 'http://termportal.fao.org/faonocs/appl/'),
(946, 114, 'NR', 'ar', 'ناورو', 'ناورو جمهورية ', 'http://termportal.fao.org/faonocs/appl/'),
(947, 114, 'NR', 'en', 'Nauru', 'the Republic of Nauru', 'http://termportal.fao.org/faonocs/appl/'),
(948, 114, 'NR', 'es', 'Nauru', 'la República de Nauru', 'http://termportal.fao.org/faonocs/appl/'),
(949, 114, 'NR', 'fr', 'Nauru', 'la République de Nauru', 'http://termportal.fao.org/faonocs/appl/'),
(950, 114, 'NR', 'it', 'Nauru', 'Repubblica di Nauru', 'http://termportal.fao.org/faonocs/appl/'),
(951, 114, 'NR', 'zh', '瑙 鲁', '瑙鲁共和国', 'http://termportal.fao.org/faonocs/appl/'),
(952, 114, 'NR', 'ru', 'Науру', 'Республика Науру', 'http://termportal.fao.org/faonocs/appl/'),
(953, 117, 'NZ', 'ar', 'نيوزيلندا', 'نيوزيلندا', 'http://termportal.fao.org/faonocs/appl/'),
(954, 117, 'NZ', 'en', 'New Zealand', 'New Zealand', 'http://termportal.fao.org/faonocs/appl/'),
(955, 117, 'NZ', 'es', 'Nueva Zelandia', 'Nueva Zelandia', 'http://termportal.fao.org/faonocs/appl/'),
(956, 117, 'NZ', 'fr', 'Nouvelle-Zélande', 'la Nouvelle-Zélande', 'http://termportal.fao.org/faonocs/appl/'),
(957, 117, 'NZ', 'it', 'Nuova Zelanda', 'Nuova Zelanda', 'http://termportal.fao.org/faonocs/appl/'),
(958, 117, 'NZ', 'zh', '新西兰', '新西兰', 'http://termportal.fao.org/faonocs/appl/'),
(959, 117, 'NZ', 'ru', 'Новая Зеландия', 'Новая Зеландия', 'http://termportal.fao.org/faonocs/appl/'),
(960, 122, 'OM', 'ar', 'عمان', 'سلطنة عمان ', 'http://termportal.fao.org/faonocs/appl/'),
(961, 122, 'OM', 'en', 'Oman', 'the Sultanate of Oman', 'http://termportal.fao.org/faonocs/appl/'),
(962, 122, 'OM', 'es', 'Omán', 'la Sultanía de Omán', 'http://termportal.fao.org/faonocs/appl/'),
(963, 122, 'OM', 'fr', 'Oman', 'le Sultanat d\'Oman', 'http://termportal.fao.org/faonocs/appl/'),
(964, 122, 'OM', 'it', 'Oman', 'Sultanato dell\'Oman', 'http://termportal.fao.org/faonocs/appl/'),
(965, 122, 'OM', 'zh', '阿 曼', '阿曼苏丹国', 'http://termportal.fao.org/faonocs/appl/'),
(966, 122, 'OM', 'ru', 'Оман', 'Султанат Оман', 'http://termportal.fao.org/faonocs/appl/'),
(967, 123, 'PK', 'ar', 'باكستان', 'الإسلامية باكستان جمهورية ', 'http://termportal.fao.org/faonocs/appl/'),
(968, 123, 'PK', 'en', 'Pakistan', 'the Islamic Republic of Pakistan', 'http://termportal.fao.org/faonocs/appl/'),
(969, 123, 'PK', 'es', 'Pakistán', 'la República Islámica del Pakistán', 'http://termportal.fao.org/faonocs/appl/'),
(970, 123, 'PK', 'fr', 'Pakistan', 'la République islamique du Pakistan', 'http://termportal.fao.org/faonocs/appl/'),
(971, 123, 'PK', 'it', 'Pakistan', 'Repubblica islamica del Pakistan', 'http://termportal.fao.org/faonocs/appl/'),
(972, 123, 'PK', 'zh', '巴基斯坦', '巴基斯坦伊斯兰共和国', 'http://termportal.fao.org/faonocs/appl/'),
(973, 123, 'PK', 'ru', 'Пакистан', 'Исламская Республика Пакистан', 'http://termportal.fao.org/faonocs/appl/'),
(974, 125, 'PA', 'ar', 'بنما', 'بنما جمهورية ', 'http://termportal.fao.org/faonocs/appl/'),
(975, 125, 'PA', 'en', 'Panama', 'the Republic of Panama', 'http://termportal.fao.org/faonocs/appl/'),
(976, 125, 'PA', 'es', 'Panamá', 'la República de Panamá', 'http://termportal.fao.org/faonocs/appl/'),
(977, 125, 'PA', 'fr', 'Panama', 'la République du Panama', 'http://termportal.fao.org/faonocs/appl/'),
(978, 125, 'PA', 'it', 'Panama', 'Repubblica di Panama', 'http://termportal.fao.org/faonocs/appl/'),
(979, 125, 'PA', 'zh', '巴拿马', '巴拿马共和国', 'http://termportal.fao.org/faonocs/appl/'),
(980, 125, 'PA', 'ru', 'Панама', 'Республика Панама', 'http://termportal.fao.org/faonocs/appl/'),
(981, 128, 'PE', 'ar', 'بيرو', 'بيرو جمهورية ', 'http://termportal.fao.org/faonocs/appl/'),
(982, 128, 'PE', 'en', 'Peru', 'the Republic of Peru', 'http://termportal.fao.org/faonocs/appl/'),
(983, 128, 'PE', 'es', 'Perú', 'la República del Perú', 'http://termportal.fao.org/faonocs/appl/'),
(984, 128, 'PE', 'fr', 'Pérou', 'la République du Pérou', 'http://termportal.fao.org/faonocs/appl/'),
(985, 128, 'PE', 'it', 'Perù', 'Repubblica del Perù', 'http://termportal.fao.org/faonocs/appl/'),
(986, 128, 'PE', 'zh', '秘 鲁', '秘鲁共和国', 'http://termportal.fao.org/faonocs/appl/'),
(987, 128, 'PE', 'ru', 'Перу', 'Республика Перу', 'http://termportal.fao.org/faonocs/appl/'),
(988, 129, 'PH', 'ar', 'الفلبين', 'الفلبين جمهورية ', 'http://termportal.fao.org/faonocs/appl/'),
(989, 129, 'PH', 'en', 'Philippines', 'the Republic of the Philippines', 'http://termportal.fao.org/faonocs/appl/'),
(990, 129, 'PH', 'es', 'Filipinas', 'la República de Filipinas', 'http://termportal.fao.org/faonocs/appl/'),
(991, 129, 'PH', 'fr', 'Philippines', 'la République des Philippines', 'http://termportal.fao.org/faonocs/appl/'),
(992, 129, 'PH', 'it', 'Filippine', 'Repubblica delle Filippine', 'http://termportal.fao.org/faonocs/appl/');
INSERT INTO `country_name` (`id`, `country_id`, `code2l`, `language`, `name`, `name_official`, `source`) VALUES
(993, 129, 'PH', 'zh', '菲律宾', '菲律宾共和国', 'http://termportal.fao.org/faonocs/appl/'),
(994, 129, 'PH', 'ru', 'Филиппины', 'Республика Филиппины', 'http://termportal.fao.org/faonocs/appl/'),
(995, 124, 'PW', 'ar', 'بالاو', 'جمهورية بالاو ', 'http://termportal.fao.org/faonocs/appl/'),
(996, 124, 'PW', 'en', 'Palau', 'the Republic of Palau', 'http://termportal.fao.org/faonocs/appl/'),
(997, 124, 'PW', 'es', 'Palau', 'la República de Palau', 'http://termportal.fao.org/faonocs/appl/'),
(998, 124, 'PW', 'fr', 'Palaos', 'la République des Palaos', 'http://termportal.fao.org/faonocs/appl/'),
(999, 124, 'PW', 'it', 'Palau', 'Repubblica di Palau', 'http://termportal.fao.org/faonocs/appl/'),
(1000, 124, 'PW', 'zh', '帕劳', '帕劳共和国', 'http://termportal.fao.org/faonocs/appl/'),
(1001, 124, 'PW', 'ru', 'Палау', 'Республика Палау', 'http://termportal.fao.org/faonocs/appl/'),
(1002, 126, 'PG', 'ar', 'الجديدة غينيا بابوا ', 'المستقلة الجديدة غينيا بابوا دولة ', 'http://termportal.fao.org/faonocs/appl/'),
(1003, 126, 'PG', 'en', 'Papua New Guinea', 'Independent State of Papua New Guinea', 'http://termportal.fao.org/faonocs/appl/'),
(1004, 126, 'PG', 'es', 'Papua Nueva Guinea', 'Estado Independiente de Papua Nueva Guinea', 'http://termportal.fao.org/faonocs/appl/'),
(1005, 126, 'PG', 'fr', 'Papouasie-Nouvelle-Guinée', 'État indépendant de Papouasie-Nouvelle-Guinée', 'http://termportal.fao.org/faonocs/appl/'),
(1006, 126, 'PG', 'it', 'Papua Nuova Guinea', 'Stato indipendente di Papua Nuova Guinea', 'http://termportal.fao.org/faonocs/appl/'),
(1007, 126, 'PG', 'zh', '巴布亚新几内亚', '巴布亚新几内亚独立国', 'http://termportal.fao.org/faonocs/appl/'),
(1008, 126, 'PG', 'ru', 'Папуа-Новая Гвинея', 'Независимое государство Папуа-Новая Гвинея', 'http://termportal.fao.org/faonocs/appl/'),
(1009, 130, 'PL', 'ar', 'بولندا', 'جمهورية بولندا ', 'http://termportal.fao.org/faonocs/appl/'),
(1010, 130, 'PL', 'en', 'Poland', 'the Republic of Poland', 'http://termportal.fao.org/faonocs/appl/'),
(1011, 130, 'PL', 'es', 'Polonia', 'la República de Polonia', 'http://termportal.fao.org/faonocs/appl/'),
(1012, 130, 'PL', 'fr', 'Pologne', 'la République de Pologne', 'http://termportal.fao.org/faonocs/appl/'),
(1013, 130, 'PL', 'it', 'Polonia', 'Repubblica di Polonia', 'http://termportal.fao.org/faonocs/appl/'),
(1014, 130, 'PL', 'zh', '波 兰', '波兰共和国', 'http://termportal.fao.org/faonocs/appl/'),
(1015, 130, 'PL', 'ru', 'Польша', 'Республика Польша', 'http://termportal.fao.org/faonocs/appl/'),
(1016, 188, 'KP', 'ar', 'الديمقراطية الشعبية كوريا جمهورية ', 'الديمقراطية الشعبية كوريا جمهورية ', 'http://termportal.fao.org/faonocs/appl/'),
(1017, 188, 'KP', 'en', 'Democratic People\'s Republic of Korea', 'the Democratic People\'s Republic of Korea', 'http://termportal.fao.org/faonocs/appl/'),
(1018, 188, 'KP', 'es', 'República Popular Democrática de Corea', 'la República Popular Democrática de Corea', 'http://termportal.fao.org/faonocs/appl/'),
(1019, 188, 'KP', 'fr', 'République populaire démocratique de Corée', 'la République populaire démocratique de Corée', 'http://termportal.fao.org/faonocs/appl/'),
(1020, 188, 'KP', 'it', 'Repubblica popolare democratica di Corea', 'Repubblica popolare democratica di Corea', 'http://termportal.fao.org/faonocs/appl/'),
(1021, 188, 'KP', 'zh', '朝鲜民主主义人民共和国', '朝鲜民主主义人民共和国', 'http://termportal.fao.org/faonocs/appl/'),
(1022, 188, 'KP', 'ru', 'Корейская Народно-Демократическая Республика', 'Корейская Народно-Демократическая Республика', 'http://termportal.fao.org/faonocs/appl/'),
(1023, 131, 'PT', 'ar', 'البرتغال', 'البرتغال جمهورية ', 'http://termportal.fao.org/faonocs/appl/'),
(1024, 131, 'PT', 'en', 'Portugal', 'the Portuguese Republic', 'http://termportal.fao.org/faonocs/appl/'),
(1025, 131, 'PT', 'es', 'Portugal', 'la República Portuguesa', 'http://termportal.fao.org/faonocs/appl/'),
(1026, 131, 'PT', 'fr', 'Portugal', 'la République portugaise', 'http://termportal.fao.org/faonocs/appl/'),
(1027, 131, 'PT', 'it', 'Portogallo', 'Repubblica portoghese', 'http://termportal.fao.org/faonocs/appl/'),
(1028, 131, 'PT', 'zh', '葡萄牙', '葡萄牙共和国', 'http://termportal.fao.org/faonocs/appl/'),
(1029, 131, 'PT', 'ru', 'Португалия', 'Португальская Республика', 'http://termportal.fao.org/faonocs/appl/'),
(1030, 127, 'PY', 'ar', 'باراغواي', 'باراغواي جمهورية ', 'http://termportal.fao.org/faonocs/appl/'),
(1031, 127, 'PY', 'en', 'Paraguay', 'the Republic of Paraguay', 'http://termportal.fao.org/faonocs/appl/'),
(1032, 127, 'PY', 'es', 'Paraguay', 'la República del Paraguay', 'http://termportal.fao.org/faonocs/appl/'),
(1033, 127, 'PY', 'fr', 'Paraguay', 'la République du Paraguay', 'http://termportal.fao.org/faonocs/appl/'),
(1034, 127, 'PY', 'it', 'Paraguay', 'Repubblica del Paraguay', 'http://termportal.fao.org/faonocs/appl/'),
(1035, 127, 'PY', 'zh', '巴拉圭', '巴拉圭共和国', 'http://termportal.fao.org/faonocs/appl/'),
(1036, 127, 'PY', 'ru', 'Парагвай', 'Республика Парагвай', 'http://termportal.fao.org/faonocs/appl/'),
(1037, 132, 'QA', 'ar', 'قطر', 'قطر دولة ', 'http://termportal.fao.org/faonocs/appl/'),
(1038, 132, 'QA', 'en', 'Qatar', 'the State of Qatar', 'http://termportal.fao.org/faonocs/appl/'),
(1039, 132, 'QA', 'es', 'Qatar', 'el Estado de Qatar', 'http://termportal.fao.org/faonocs/appl/'),
(1040, 132, 'QA', 'fr', 'Qatar', 'l\'État du Qatar', 'http://termportal.fao.org/faonocs/appl/'),
(1041, 132, 'QA', 'it', 'Qatar', 'Stato del Qatar', 'http://termportal.fao.org/faonocs/appl/'),
(1042, 132, 'QA', 'zh', '卡塔尔', '卡塔尔国', 'http://termportal.fao.org/faonocs/appl/'),
(1043, 132, 'QA', 'ru', 'Катар', 'Государство Катар', 'http://termportal.fao.org/faonocs/appl/'),
(1044, 133, 'RO', 'ar', 'رومانيا', 'رومانيا', 'http://termportal.fao.org/faonocs/appl/'),
(1045, 133, 'RO', 'en', 'Romania', 'Romania', 'http://termportal.fao.org/faonocs/appl/'),
(1046, 133, 'RO', 'es', 'Rumania', 'Rumania', 'http://termportal.fao.org/faonocs/appl/'),
(1047, 133, 'RO', 'fr', 'Roumanie', 'la Roumanie', 'http://termportal.fao.org/faonocs/appl/'),
(1048, 133, 'RO', 'it', 'Romania', 'Romania', 'http://termportal.fao.org/faonocs/appl/'),
(1049, 133, 'RO', 'zh', '罗马尼亚', '罗马尼亚', 'http://termportal.fao.org/faonocs/appl/'),
(1050, 133, 'RO', 'ru', 'Румыния', 'Румыния', 'http://termportal.fao.org/faonocs/appl/'),
(1051, 134, 'RU', 'ar', 'الاتحاد الروسي ', 'الاتحاد الروسي ', 'http://termportal.fao.org/faonocs/appl/'),
(1052, 134, 'RU', 'en', 'Russian Federation', 'the Russian Federation', 'http://termportal.fao.org/faonocs/appl/'),
(1053, 134, 'RU', 'es', 'Federación de Rusia', 'la Federación de Rusia', 'http://termportal.fao.org/faonocs/appl/'),
(1054, 134, 'RU', 'fr', 'Fédération de Russie', 'la Fédération de Russie', 'http://termportal.fao.org/faonocs/appl/'),
(1055, 134, 'RU', 'it', 'Russia', 'Federazione russa', 'http://termportal.fao.org/faonocs/appl/'),
(1056, 134, 'RU', 'zh', '俄罗斯联邦', '俄罗斯联邦', 'http://termportal.fao.org/faonocs/appl/'),
(1057, 134, 'RU', 'ru', 'Российская Федерация', 'Российская Федерация', 'http://termportal.fao.org/faonocs/appl/'),
(1058, 135, 'RW', 'ar', 'رواندا', 'رواندا  جمهورية ', 'http://termportal.fao.org/faonocs/appl/'),
(1059, 135, 'RW', 'en', 'Rwanda', 'the Republic of Rwanda', 'http://termportal.fao.org/faonocs/appl/'),
(1060, 135, 'RW', 'es', 'Rwanda', 'la República de Rwanda', 'http://termportal.fao.org/faonocs/appl/'),
(1061, 135, 'RW', 'fr', 'Rwanda', 'la République du Rwanda', 'http://termportal.fao.org/faonocs/appl/'),
(1062, 135, 'RW', 'it', 'Ruanda', 'Repubblica del Ruanda', 'http://termportal.fao.org/faonocs/appl/'),
(1063, 135, 'RW', 'zh', '卢旺达', '卢旺达共和国', 'http://termportal.fao.org/faonocs/appl/'),
(1064, 135, 'RW', 'ru', 'Руанда', 'Республика Руанда', 'http://termportal.fao.org/faonocs/appl/'),
(1065, 142, 'SA', 'ar', 'السعودية العربية المملكة ', 'السعودية العربية المملكة ', 'http://termportal.fao.org/faonocs/appl/'),
(1066, 142, 'SA', 'en', 'Saudi Arabia', 'the Kingdom of Saudi Arabia', 'http://termportal.fao.org/faonocs/appl/'),
(1067, 142, 'SA', 'es', 'Arabia Saudita', 'el Reino de la Arabia Saudita', 'http://termportal.fao.org/faonocs/appl/'),
(1068, 142, 'SA', 'fr', 'Arabie saoudite', 'le Royaume d\'Arabie saoudite', 'http://termportal.fao.org/faonocs/appl/'),
(1069, 142, 'SA', 'it', 'Arabia Saudita', 'Regno dell\'Arabia Saudita', 'http://termportal.fao.org/faonocs/appl/'),
(1070, 142, 'SA', 'zh', '沙特阿拉伯', '沙特阿拉伯王国', 'http://termportal.fao.org/faonocs/appl/'),
(1071, 142, 'SA', 'ru', 'Саудовская Аравия', 'Королевство Саудовская Аравия', 'http://termportal.fao.org/faonocs/appl/'),
(1072, 155, 'SD', 'ar', 'السودان', 'السودان جمهورية ', 'http://termportal.fao.org/faonocs/appl/'),
(1073, 155, 'SD', 'en', 'Sudan', 'the Republic of the Sudan', 'http://termportal.fao.org/faonocs/appl/'),
(1074, 155, 'SD', 'es', 'Sudán', 'la República del Sudán', 'http://termportal.fao.org/faonocs/appl/'),
(1075, 155, 'SD', 'fr', 'Soudan', 'la République du Soudan', 'http://termportal.fao.org/faonocs/appl/'),
(1076, 155, 'SD', 'it', 'Sudan', 'Repubblica del Sudan', 'http://termportal.fao.org/faonocs/appl/'),
(1077, 155, 'SD', 'zh', '苏 丹', '苏丹共和国', 'http://termportal.fao.org/faonocs/appl/'),
(1078, 155, 'SD', 'ru', 'Судан', 'Республика Судан', 'http://termportal.fao.org/faonocs/appl/'),
(1079, 143, 'SN', 'ar', 'السنغال', 'السنغال جمهورية ', 'http://termportal.fao.org/faonocs/appl/'),
(1080, 143, 'SN', 'en', 'Senegal', 'the Republic of Senegal', 'http://termportal.fao.org/faonocs/appl/'),
(1081, 143, 'SN', 'es', 'Senegal', 'la República del Senegal', 'http://termportal.fao.org/faonocs/appl/'),
(1082, 143, 'SN', 'fr', 'Sénégal', 'la République du Sénégal', 'http://termportal.fao.org/faonocs/appl/'),
(1083, 143, 'SN', 'it', 'Senegal', 'Repubblica del Senegal', 'http://termportal.fao.org/faonocs/appl/'),
(1084, 143, 'SN', 'zh', '塞内加尔', '塞内加尔共和国', 'http://termportal.fao.org/faonocs/appl/'),
(1085, 143, 'SN', 'ru', 'Сенегал', 'Республика Сенегал', 'http://termportal.fao.org/faonocs/appl/'),
(1086, 147, 'SG', 'ar', 'سنغافورة', 'جمهورية سنغافورة ', 'http://termportal.fao.org/faonocs/appl/'),
(1087, 147, 'SG', 'en', 'Singapore', 'the Republic of Singapore', 'http://termportal.fao.org/faonocs/appl/'),
(1088, 147, 'SG', 'es', 'Singapur', 'la República de Singapur', 'http://termportal.fao.org/faonocs/appl/'),
(1089, 147, 'SG', 'fr', 'Singapour', 'la République de Singapour', 'http://termportal.fao.org/faonocs/appl/'),
(1090, 147, 'SG', 'it', 'Singapore', 'Repubblica di Singapore', 'http://termportal.fao.org/faonocs/appl/'),
(1091, 147, 'SG', 'zh', '新加坡', '新加坡共和国', 'http://termportal.fao.org/faonocs/appl/'),
(1092, 147, 'SG', 'ru', 'Сингапур', 'Республика Сингапур', 'http://termportal.fao.org/faonocs/appl/'),
(1093, 150, 'SB', 'ar', 'جزر سليمان ', 'جزر سليمان ', 'http://termportal.fao.org/faonocs/appl/'),
(1094, 150, 'SB', 'en', 'Solomon Islands', 'Solomon Islands', 'http://termportal.fao.org/faonocs/appl/'),
(1095, 150, 'SB', 'es', 'Islas Salomón', 'las Islas Salomón', 'http://termportal.fao.org/faonocs/appl/'),
(1096, 150, 'SB', 'fr', 'Îles Salomon', 'les Îles Salomon', 'http://termportal.fao.org/faonocs/appl/'),
(1097, 150, 'SB', 'it', 'Isole Salomone', 'Isole Salomone', 'http://termportal.fao.org/faonocs/appl/'),
(1098, 150, 'SB', 'zh', '所罗门群岛', '所罗门群岛', 'http://termportal.fao.org/faonocs/appl/'),
(1099, 150, 'SB', 'ru', 'Соломоновы Острова', 'Соломоновы Острова', 'http://termportal.fao.org/faonocs/appl/'),
(1100, 146, 'SL', 'ar', 'سيراليون', 'جمهورية سيراليون ', 'http://termportal.fao.org/faonocs/appl/'),
(1101, 146, 'SL', 'en', 'Sierra Leone', 'the Republic of Sierra Leone', 'http://termportal.fao.org/faonocs/appl/'),
(1102, 146, 'SL', 'es', 'Sierra Leona', 'la República de Sierra Leona', 'http://termportal.fao.org/faonocs/appl/'),
(1103, 146, 'SL', 'fr', 'Sierra Leone', 'la République de Sierra Leone', 'http://termportal.fao.org/faonocs/appl/'),
(1104, 146, 'SL', 'it', 'Sierra Leone', 'Repubblica di Sierra Leone', 'http://termportal.fao.org/faonocs/appl/'),
(1105, 146, 'SL', 'zh', '塞拉利昂', '塞拉利昂共和国', 'http://termportal.fao.org/faonocs/appl/'),
(1106, 146, 'SL', 'ru', 'Сьерра-Леоне', 'Республика Сьерра-Леоне', 'http://termportal.fao.org/faonocs/appl/'),
(1107, 51, 'SV', 'ar', 'السلفادور', 'السلفادور جمهورية ', 'http://termportal.fao.org/faonocs/appl/'),
(1108, 51, 'SV', 'en', 'El Salvador', 'the Republic of El Salvador', 'http://termportal.fao.org/faonocs/appl/'),
(1109, 51, 'SV', 'es', 'El Salvador', 'la República de El Salvador', 'http://termportal.fao.org/faonocs/appl/'),
(1110, 51, 'SV', 'fr', 'El Salvador', 'la République d\'El Salvador', 'http://termportal.fao.org/faonocs/appl/'),
(1111, 51, 'SV', 'it', 'El Salvador', 'Repubblica di El Salvador', 'http://termportal.fao.org/faonocs/appl/'),
(1112, 51, 'SV', 'zh', '萨尔瓦多', '萨尔瓦多共和国', 'http://termportal.fao.org/faonocs/appl/'),
(1113, 51, 'SV', 'ru', 'Сальвадор', 'Республика Эль-Сальвадор', 'http://termportal.fao.org/faonocs/appl/'),
(1114, 140, 'SM', 'ar', 'مارينو سان ', 'مارينو سان جمهورية ', 'http://termportal.fao.org/faonocs/appl/'),
(1115, 140, 'SM', 'en', 'San Marino', 'the Republic of San Marino', 'http://termportal.fao.org/faonocs/appl/'),
(1116, 140, 'SM', 'es', 'San Marino', 'la República de San Marino', 'http://termportal.fao.org/faonocs/appl/'),
(1117, 140, 'SM', 'fr', 'Saint-Marin', 'la République de Saint-Marin', 'http://termportal.fao.org/faonocs/appl/'),
(1118, 140, 'SM', 'it', 'San Marino', 'Repubblica di San Marino', 'http://termportal.fao.org/faonocs/appl/'),
(1119, 140, 'SM', 'zh', '圣马力诺', '圣马力诺共和国', 'http://termportal.fao.org/faonocs/appl/'),
(1120, 140, 'SM', 'ru', 'Сан-Марино', 'Республика Сан-Марино', 'http://termportal.fao.org/faonocs/appl/'),
(1121, 151, 'SO', 'ar', 'الصومال', 'جمهورية الصومال الإتحادية ', 'http://termportal.fao.org/faonocs/appl/'),
(1122, 151, 'SO', 'en', 'Somalia', 'the Federal Republic of Somalia', 'http://termportal.fao.org/faonocs/appl/'),
(1123, 151, 'SO', 'es', 'Somalia', 'la República Federal de Somalia', 'http://termportal.fao.org/faonocs/appl/'),
(1124, 151, 'SO', 'fr', 'Somalie', 'la République fédérale de Somalie', 'http://termportal.fao.org/faonocs/appl/'),
(1125, 151, 'SO', 'it', 'Somalia', 'Repubblica Federale di Somalia', 'http://termportal.fao.org/faonocs/appl/'),
(1126, 151, 'SO', 'zh', '索马里', '索马里联邦共和国', 'http://termportal.fao.org/faonocs/appl/'),
(1127, 151, 'SO', 'ru', 'Сомали', 'Федеративная Республика Сомали', 'http://termportal.fao.org/faonocs/appl/'),
(1128, 144, 'RS', 'ar', 'صربيا', 'جمهورية صربيا ', 'http://termportal.fao.org/faonocs/appl/'),
(1129, 144, 'RS', 'en', 'Serbia', 'the Republic of Serbia', 'http://termportal.fao.org/faonocs/appl/'),
(1130, 144, 'RS', 'es', 'Serbia', 'la República de Serbia', 'http://termportal.fao.org/faonocs/appl/'),
(1131, 144, 'RS', 'fr', 'Serbie', 'la République de Serbie', 'http://termportal.fao.org/faonocs/appl/'),
(1132, 144, 'RS', 'it', 'Serbia', 'la Repubblica di Serbia', 'http://termportal.fao.org/faonocs/appl/'),
(1133, 144, 'RS', 'zh', '塞尔维亚', '塞尔维亚共和国', 'http://termportal.fao.org/faonocs/appl/'),
(1134, 144, 'RS', 'ru', 'Сербия', 'Республика Сербия', 'http://termportal.fao.org/faonocs/appl/'),
(1135, 250, 'SS', 'ar', 'السودان جنوب ', 'السودان جنوب جمهورية ', 'http://termportal.fao.org/faonocs/appl/'),
(1136, 250, 'SS', 'en', 'South Sudan', 'the Republic of South Sudan', 'http://termportal.fao.org/faonocs/appl/'),
(1137, 250, 'SS', 'es', 'Sudán del Sur', 'la República de Sudán del Sur', 'http://termportal.fao.org/faonocs/appl/'),
(1138, 250, 'SS', 'fr', 'Soudan du Sud', 'République du Soudan du Sud', 'http://termportal.fao.org/faonocs/appl/'),
(1139, 250, 'SS', 'it', 'Sud Sudan', 'Repubblica del Sud Sudan', 'http://termportal.fao.org/faonocs/appl/'),
(1140, 250, 'SS', 'zh', '南苏丹', '南苏丹共和国', 'http://termportal.fao.org/faonocs/appl/'),
(1141, 250, 'SS', 'ru', 'Южный Судан', 'Республика Южный Судан', 'http://termportal.fao.org/faonocs/appl/'),
(1142, 141, 'ST', 'ar', 'وبرنسيبي تومي سان ', 'الديمقراطية وبرنسيبي تومي سان جمهورية ', 'http://termportal.fao.org/faonocs/appl/'),
(1143, 141, 'ST', 'en', 'Sao Tome and Principe', 'the Democratic Republic of Sao Tome and Principe', 'http://termportal.fao.org/faonocs/appl/'),
(1144, 141, 'ST', 'es', 'Santo Tomé y Príncipe', 'la República Democrática de Santo Tomé y Príncipe', 'http://termportal.fao.org/faonocs/appl/'),
(1145, 141, 'ST', 'fr', 'Sao Tomé-et-Principe', 'la République démocratique de Sao Tomé-et-Principe', 'http://termportal.fao.org/faonocs/appl/'),
(1146, 141, 'ST', 'it', 'São Tomé e Príncipe', 'Repubblica democratica di São Tomé e Príncipe', 'http://termportal.fao.org/faonocs/appl/'),
(1147, 141, 'ST', 'zh', '圣多美和普林西比', '圣多美和普林西比民主共和国', 'http://termportal.fao.org/faonocs/appl/'),
(1148, 141, 'ST', 'ru', 'Сан-Томе и Принсипи', 'Демократическая Республика Сан-Томе и Принсипи', 'http://termportal.fao.org/faonocs/appl/'),
(1149, 156, 'SR', 'ar', 'سورينام', 'جمهورية سورينام ', 'http://termportal.fao.org/faonocs/appl/'),
(1150, 156, 'SR', 'en', 'Suriname', 'the Republic of Suriname', 'http://termportal.fao.org/faonocs/appl/'),
(1151, 156, 'SR', 'es', 'Suriname', 'la República de Suriname', 'http://termportal.fao.org/faonocs/appl/'),
(1152, 156, 'SR', 'fr', 'Suriname', 'la République du Suriname', 'http://termportal.fao.org/faonocs/appl/'),
(1153, 156, 'SR', 'it', 'Suriname', 'Repubblica di Suriname', 'http://termportal.fao.org/faonocs/appl/'),
(1154, 156, 'SR', 'zh', '苏里南', '苏里南共和国', 'http://termportal.fao.org/faonocs/appl/'),
(1155, 156, 'SR', 'ru', 'Суринам', 'Республика Суринам', 'http://termportal.fao.org/faonocs/appl/'),
(1156, 148, 'SK', 'ar', 'سلوفاكيا', 'السلوفاكية الجمهورية ', 'http://termportal.fao.org/faonocs/appl/'),
(1157, 148, 'SK', 'en', 'Slovakia', 'the Slovak Republic', 'http://termportal.fao.org/faonocs/appl/'),
(1158, 148, 'SK', 'es', 'Eslovaquia', 'la República Eslovaca', 'http://termportal.fao.org/faonocs/appl/'),
(1159, 148, 'SK', 'fr', 'Slovaquie', 'la République slovaque', 'http://termportal.fao.org/faonocs/appl/'),
(1160, 148, 'SK', 'it', 'Slovacchia', 'Repubblica slovacca', 'http://termportal.fao.org/faonocs/appl/'),
(1161, 148, 'SK', 'zh', '斯洛伐克', '斯洛伐克共和国', 'http://termportal.fao.org/faonocs/appl/'),
(1162, 148, 'SK', 'ru', 'Словакия', 'Словацкая Республика', 'http://termportal.fao.org/faonocs/appl/'),
(1163, 149, 'SI', 'ar', 'سلوفينيا', 'جمهورية سلوفينيا ', 'http://termportal.fao.org/faonocs/appl/'),
(1164, 149, 'SI', 'en', 'Slovenia', 'the Republic of Slovenia', 'http://termportal.fao.org/faonocs/appl/'),
(1165, 149, 'SI', 'es', 'Eslovenia', 'la República de Eslovenia', 'http://termportal.fao.org/faonocs/appl/'),
(1166, 149, 'SI', 'fr', 'Slovénie', 'la République de Slovénie', 'http://termportal.fao.org/faonocs/appl/'),
(1167, 149, 'SI', 'it', 'Slovenia', 'Repubblica di Slovenia', 'http://termportal.fao.org/faonocs/appl/'),
(1168, 149, 'SI', 'zh', '斯洛文尼亚', '斯洛文尼亚共和国', 'http://termportal.fao.org/faonocs/appl/'),
(1169, 149, 'SI', 'ru', 'Словения', 'Республика Словения', 'http://termportal.fao.org/faonocs/appl/'),
(1170, 158, 'SE', 'ar', 'السويد', 'مملكة السويد ', 'http://termportal.fao.org/faonocs/appl/'),
(1171, 158, 'SE', 'en', 'Sweden', 'the Kingdom of Sweden', 'http://termportal.fao.org/faonocs/appl/'),
(1172, 158, 'SE', 'es', 'Suecia', 'el Reino de Suecia', 'http://termportal.fao.org/faonocs/appl/'),
(1173, 158, 'SE', 'fr', 'Suède', 'le Royaume de Suède', 'http://termportal.fao.org/faonocs/appl/'),
(1174, 158, 'SE', 'it', 'Svezia', 'Regno di Svezia', 'http://termportal.fao.org/faonocs/appl/'),
(1175, 158, 'SE', 'zh', '瑞 典', '瑞典王国', 'http://termportal.fao.org/faonocs/appl/'),
(1176, 158, 'SE', 'ru', 'Швеция', 'Королевство Швеция', 'http://termportal.fao.org/faonocs/appl/'),
(1177, 157, 'SZ', 'ar', 'سوازيلند', 'سوازيلند مملكة ', 'http://termportal.fao.org/faonocs/appl/'),
(1178, 157, 'SZ', 'en', 'Swaziland', 'the Kingdom of Swaziland', 'http://termportal.fao.org/faonocs/appl/'),
(1179, 157, 'SZ', 'es', 'Swazilandia', 'el Reino de Swazilandia', 'http://termportal.fao.org/faonocs/appl/'),
(1180, 157, 'SZ', 'fr', 'Swaziland', 'le Royaume du Swaziland', 'http://termportal.fao.org/faonocs/appl/'),
(1181, 157, 'SZ', 'it', 'Swaziland', 'Regno dello Swaziland', 'http://termportal.fao.org/faonocs/appl/'),
(1182, 157, 'SZ', 'zh', '斯威士兰', '斯威士兰王国', 'http://termportal.fao.org/faonocs/appl/'),
(1183, 157, 'SZ', 'ru', 'Свазиленд', 'Королевство Свазиленд', 'http://termportal.fao.org/faonocs/appl/'),
(1184, 145, 'SC', 'ar', 'سيشيل', 'جمهورية سيشيل ', 'http://termportal.fao.org/faonocs/appl/'),
(1185, 145, 'SC', 'en', 'Seychelles', 'the Republic of Seychelles', 'http://termportal.fao.org/faonocs/appl/'),
(1186, 145, 'SC', 'es', 'Seychelles', 'la República de Seychelles', 'http://termportal.fao.org/faonocs/appl/'),
(1187, 145, 'SC', 'fr', 'Seychelles', 'la République des Seychelles', 'http://termportal.fao.org/faonocs/appl/'),
(1188, 145, 'SC', 'it', 'Seychelles', 'Repubblica delle Seychelles  ', 'http://termportal.fao.org/faonocs/appl/'),
(1189, 145, 'SC', 'zh', '塞舌尔', '塞舌尔共和国', 'http://termportal.fao.org/faonocs/appl/'),
(1190, 145, 'SC', 'ru', 'Сейшельские Острова', 'Республика Сейшельские Острова', 'http://termportal.fao.org/faonocs/appl/'),
(1191, 160, 'SY', 'ar', 'الجمهورية العربية السورية ', 'الجمهورية العربية السورية ', 'http://termportal.fao.org/faonocs/appl/'),
(1192, 160, 'SY', 'en', 'Syrian Arab Republic', 'the Syrian Arab Republic', 'http://termportal.fao.org/faonocs/appl/'),
(1193, 160, 'SY', 'es', 'República Árabe Siria', 'la República Árabe Siria', 'http://termportal.fao.org/faonocs/appl/'),
(1194, 160, 'SY', 'fr', 'République arabe syrienne', 'la République arabe syrienne', 'http://termportal.fao.org/faonocs/appl/'),
(1195, 160, 'SY', 'it', 'Siria', 'Repubblica araba siriana', 'http://termportal.fao.org/faonocs/appl/'),
(1196, 160, 'SY', 'zh', '阿拉伯叙利亚共和国', '阿拉伯叙利亚共和国', 'http://termportal.fao.org/faonocs/appl/'),
(1197, 160, 'SY', 'ru', 'Сирийская Арабская Республика', 'Сирийская Арабская Республика', 'http://termportal.fao.org/faonocs/appl/'),
(1198, 33, 'TD', 'ar', 'تشاد', 'تشاد جمهورية ', 'http://termportal.fao.org/faonocs/appl/'),
(1199, 33, 'TD', 'en', 'Chad', 'the Republic of Chad', 'http://termportal.fao.org/faonocs/appl/'),
(1200, 33, 'TD', 'es', 'Chad', 'la República del Chad', 'http://termportal.fao.org/faonocs/appl/'),
(1201, 33, 'TD', 'fr', 'Tchad', 'la République du Tchad', 'http://termportal.fao.org/faonocs/appl/'),
(1202, 33, 'TD', 'it', 'Ciad', 'Repubblica del Ciad', 'http://termportal.fao.org/faonocs/appl/'),
(1203, 33, 'TD', 'zh', '乍 得', '乍得共和国', 'http://termportal.fao.org/faonocs/appl/'),
(1204, 33, 'TD', 'ru', 'Чад', 'Республика Чад', 'http://termportal.fao.org/faonocs/appl/'),
(1205, 164, 'TG', 'ar', 'توغو', 'توغو جمهورية ', 'http://termportal.fao.org/faonocs/appl/'),
(1206, 164, 'TG', 'en', 'Togo', 'the Togolese Republic', 'http://termportal.fao.org/faonocs/appl/'),
(1207, 164, 'TG', 'es', 'Togo', 'la República Togolesa', 'http://termportal.fao.org/faonocs/appl/'),
(1208, 164, 'TG', 'fr', 'Togo', 'la République togolaise', 'http://termportal.fao.org/faonocs/appl/'),
(1209, 164, 'TG', 'it', 'Togo', 'Repubblica del Togo', 'http://termportal.fao.org/faonocs/appl/'),
(1210, 164, 'TG', 'zh', '多 哥', '多哥共和国', 'http://termportal.fao.org/faonocs/appl/'),
(1211, 164, 'TG', 'ru', 'Того', 'Тоголезская Республика', 'http://termportal.fao.org/faonocs/appl/'),
(1212, 162, 'TH', 'ar', 'تايلند', 'تايلند مملكة ', 'http://termportal.fao.org/faonocs/appl/'),
(1213, 162, 'TH', 'en', 'Thailand', 'the Kingdom of Thailand', 'http://termportal.fao.org/faonocs/appl/'),
(1214, 162, 'TH', 'es', 'Tailandia', 'el Reino de Tailandia', 'http://termportal.fao.org/faonocs/appl/'),
(1215, 162, 'TH', 'fr', 'Thaïlande', 'le Royaume de Thaïlande', 'http://termportal.fao.org/faonocs/appl/'),
(1216, 162, 'TH', 'it', 'Thailandia', 'Regno di Thailandia', 'http://termportal.fao.org/faonocs/appl/'),
(1217, 162, 'TH', 'zh', '泰 国', '泰王国', 'http://termportal.fao.org/faonocs/appl/'),
(1218, 162, 'TH', 'ru', 'Таиланд', 'Королевство Таиланд', 'http://termportal.fao.org/faonocs/appl/'),
(1219, 161, 'TJ', 'ar', 'طاجيكستان', 'جمهورية طاجيكستان ', 'http://termportal.fao.org/faonocs/appl/'),
(1220, 161, 'TJ', 'en', 'Tajikistan', 'the Republic of Tajikistan', 'http://termportal.fao.org/faonocs/appl/'),
(1221, 161, 'TJ', 'es', 'Tayikistán', 'la República de Tayikistán', 'http://termportal.fao.org/faonocs/appl/'),
(1222, 161, 'TJ', 'fr', 'Tadjikistan', 'la République du Tadjikistan', 'http://termportal.fao.org/faonocs/appl/'),
(1223, 161, 'TJ', 'it', 'Tagikistan', 'Repubblica del Tagikistan', 'http://termportal.fao.org/faonocs/appl/'),
(1224, 161, 'TJ', 'zh', '塔吉克斯坦', '塔吉克斯坦共和国', 'http://termportal.fao.org/faonocs/appl/'),
(1225, 161, 'TJ', 'ru', 'Таджикистан', 'Республика Таджикистан', 'http://termportal.fao.org/faonocs/appl/'),
(1226, 241, 'TK', 'ar', 'منتسب عضو - توكيلاو ', 'توكيلاو', 'http://termportal.fao.org/faonocs/appl/'),
(1227, 241, 'TK', 'en', 'Tokelau (Associate Member)', 'Tokelau', 'http://termportal.fao.org/faonocs/appl/'),
(1228, 241, 'TK', 'es', 'Tokelau (Miembro Asociado)', 'Tokelau', 'http://termportal.fao.org/faonocs/appl/'),
(1229, 241, 'TK', 'fr', 'Tokélaou (Membre associé)', 'les Tokélaou', 'http://termportal.fao.org/faonocs/appl/'),
(1230, 241, 'TK', 'it', 'Tokelau (Membro associato)', 'Tokelau', 'http://termportal.fao.org/faonocs/appl/'),
(1231, 241, 'TK', 'zh', '托克劳（准成员）', '托克劳', 'http://termportal.fao.org/faonocs/appl/'),
(1232, 241, 'TK', 'ru', 'Токелау (ассоциированный член)', 'Токелау', 'http://termportal.fao.org/faonocs/appl/'),
(1233, 169, 'TM', 'ar', 'تركمانستان', 'تركمانستان', 'http://termportal.fao.org/faonocs/appl/'),
(1234, 169, 'TM', 'en', 'Turkmenistan', 'Turkmenistan', 'http://termportal.fao.org/faonocs/appl/'),
(1235, 169, 'TM', 'es', 'Turkmenistán', 'Turkmenistán', 'http://termportal.fao.org/faonocs/appl/'),
(1236, 169, 'TM', 'fr', 'Turkménistan', 'le Turkménistan', 'http://termportal.fao.org/faonocs/appl/'),
(1237, 169, 'TM', 'it', 'Turkmenistan', 'Repubblica di Turkmenistan', 'http://termportal.fao.org/faonocs/appl/'),
(1238, 169, 'TM', 'zh', '土库曼斯坦', '土库曼斯坦', 'http://termportal.fao.org/faonocs/appl/'),
(1239, 169, 'TM', 'ru', 'Туркменистан', 'Туркменистан', 'http://termportal.fao.org/faonocs/appl/'),
(1240, 163, 'TL', 'ar', 'ليشتى تيمور- ', 'الديمقراطية ليشتى تيمور- جمهورية ', 'http://termportal.fao.org/faonocs/appl/'),
(1241, 163, 'TL', 'en', 'Timor-Leste', 'the Democratic Republic of Timor-Leste', 'http://termportal.fao.org/faonocs/appl/'),
(1242, 163, 'TL', 'es', 'Timor-Leste', 'la República Democrática de Timor-Leste', 'http://termportal.fao.org/faonocs/appl/'),
(1243, 163, 'TL', 'fr', 'Timor-Leste', 'la République démocratique du Timor-Leste', 'http://termportal.fao.org/faonocs/appl/'),
(1244, 163, 'TL', 'it', 'Timor-Leste', 'Repubblica democratica di Timor-Leste', 'http://termportal.fao.org/faonocs/appl/'),
(1245, 163, 'TL', 'zh', '东帝汶', '东帝汶民主共和国', 'http://termportal.fao.org/faonocs/appl/'),
(1246, 163, 'TL', 'ru', 'Тимор-Лешти', 'Демократическая Республика Тимор-Лешти', 'http://termportal.fao.org/faonocs/appl/'),
(1247, 165, 'TO', 'ar', 'تونغا', 'تونغا مملكة ', 'http://termportal.fao.org/faonocs/appl/'),
(1248, 165, 'TO', 'en', 'Tonga', 'the Kingdom of Tonga', 'http://termportal.fao.org/faonocs/appl/'),
(1249, 165, 'TO', 'es', 'Tonga', 'el Reino de Tonga', 'http://termportal.fao.org/faonocs/appl/'),
(1250, 165, 'TO', 'fr', 'Tonga', 'le Royaume des Tonga', 'http://termportal.fao.org/faonocs/appl/'),
(1251, 165, 'TO', 'it', 'Tonga', 'Regno di Tonga', 'http://termportal.fao.org/faonocs/appl/'),
(1252, 165, 'TO', 'zh', '汤 加', '汤加王国', 'http://termportal.fao.org/faonocs/appl/'),
(1253, 165, 'TO', 'ru', 'Тонга', 'Королевство Тонга', 'http://termportal.fao.org/faonocs/appl/'),
(1254, 166, 'TT', 'ar', 'وتوباغو ترينيداد ', 'وتوباغو ترينيداد جمهورية ', 'http://termportal.fao.org/faonocs/appl/'),
(1255, 166, 'TT', 'en', 'Trinidad and Tobago', 'the Republic of Trinidad and Tobago', 'http://termportal.fao.org/faonocs/appl/'),
(1256, 166, 'TT', 'es', 'Trinidad y Tabago', 'la República de Trinidad y Tabago', 'http://termportal.fao.org/faonocs/appl/'),
(1257, 166, 'TT', 'fr', 'Trinité-et-Tobago', 'la République de Trinité-et-Tobago', 'http://termportal.fao.org/faonocs/appl/'),
(1258, 166, 'TT', 'it', 'Trinidad e Tobago', 'Repubblica di Trinidad e Tobago', 'http://termportal.fao.org/faonocs/appl/'),
(1259, 166, 'TT', 'zh', '特立尼达和多巴哥', '特立尼达和多巴哥共和国', 'http://termportal.fao.org/faonocs/appl/'),
(1260, 166, 'TT', 'ru', 'Тринидад и Тобаго', 'Республика Тринидад и Тобаго', 'http://termportal.fao.org/faonocs/appl/'),
(1261, 167, 'TN', 'ar', 'تونس', 'الجمهورية التونسية ', 'http://termportal.fao.org/faonocs/appl/'),
(1262, 167, 'TN', 'en', 'Tunisia', 'the Republic of Tunisia', 'http://termportal.fao.org/faonocs/appl/'),
(1263, 167, 'TN', 'es', 'Túnez', 'la República de Túnez', 'http://termportal.fao.org/faonocs/appl/'),
(1264, 167, 'TN', 'fr', 'Tunisie', 'la République tunisienne', 'http://termportal.fao.org/faonocs/appl/'),
(1265, 167, 'TN', 'it', 'Tunisia', 'Repubblica tunisina', 'http://termportal.fao.org/faonocs/appl/'),
(1266, 167, 'TN', 'zh', '突尼斯', '突尼斯共和国', 'http://termportal.fao.org/faonocs/appl/'),
(1267, 167, 'TN', 'ru', 'Тунис', 'Тунисская Республика', 'http://termportal.fao.org/faonocs/appl/'),
(1268, 168, 'TR', 'ar', 'تركيا', 'الجمهورية التركية ', 'http://termportal.fao.org/faonocs/appl/'),
(1269, 168, 'TR', 'en', 'Turkey', 'the Republic of Turkey', 'http://termportal.fao.org/faonocs/appl/'),
(1270, 168, 'TR', 'es', 'Turquía', 'la República de Turquía', 'http://termportal.fao.org/faonocs/appl/'),
(1271, 168, 'TR', 'fr', 'Turquie', 'la République turque', 'http://termportal.fao.org/faonocs/appl/'),
(1272, 168, 'TR', 'it', 'Turchia', 'Repubblica di Turchia', 'http://termportal.fao.org/faonocs/appl/'),
(1273, 168, 'TR', 'zh', '土耳其', '土耳其共和国', 'http://termportal.fao.org/faonocs/appl/'),
(1274, 168, 'TR', 'ru', 'Турция', 'Турецкая Республика', 'http://termportal.fao.org/faonocs/appl/'),
(1275, 170, 'TV', 'ar', 'توفالو', 'توفالو', 'http://termportal.fao.org/faonocs/appl/'),
(1276, 170, 'TV', 'en', 'Tuvalu', 'Tuvalu', 'http://termportal.fao.org/faonocs/appl/'),
(1277, 170, 'TV', 'es', 'Tuvalu', 'Tuvalu', 'http://termportal.fao.org/faonocs/appl/'),
(1278, 170, 'TV', 'fr', 'Tuvalu', 'les Tuvalu', 'http://termportal.fao.org/faonocs/appl/'),
(1279, 170, 'TV', 'it', 'Tuvalu', 'Tuvalu', 'http://termportal.fao.org/faonocs/appl/'),
(1280, 170, 'TV', 'zh', '图瓦卢', '图瓦卢', 'http://termportal.fao.org/faonocs/appl/'),
(1281, 170, 'TV', 'ru', 'Тувалу', 'Тувалу', 'http://termportal.fao.org/faonocs/appl/'),
(1282, 193, 'TZ', 'ar', 'جمهورية تنزانيا المتحدة ', 'جمهورية تنزانيا المتحدة ', 'http://termportal.fao.org/faonocs/appl/'),
(1283, 193, 'TZ', 'en', 'United Republic of Tanzania', 'the United Republic of Tanzania', 'http://termportal.fao.org/faonocs/appl/'),
(1284, 193, 'TZ', 'es', 'República Unida de Tanzanía', 'la República Unida de Tanzanía', 'http://termportal.fao.org/faonocs/appl/'),
(1285, 193, 'TZ', 'fr', 'République-Unie de Tanzanie', 'la République-Unie de Tanzanie', 'http://termportal.fao.org/faonocs/appl/'),
(1286, 193, 'TZ', 'it', 'Repubblica unita di Tanzania', 'Repubblica unita di Tanzania', 'http://termportal.fao.org/faonocs/appl/'),
(1287, 193, 'TZ', 'zh', '坦桑尼亚联合共和国', '坦桑尼亚联合共和国', 'http://termportal.fao.org/faonocs/appl/'),
(1288, 193, 'TZ', 'ru', 'Объединенная Республика Танзания', 'Объединенная Республика Танзания', 'http://termportal.fao.org/faonocs/appl/'),
(1289, 171, 'UG', 'ar', 'أوغندا', 'جمهورية أوغندا ', 'http://termportal.fao.org/faonocs/appl/'),
(1290, 171, 'UG', 'en', 'Uganda', 'the Republic of Uganda', 'http://termportal.fao.org/faonocs/appl/'),
(1291, 171, 'UG', 'es', 'Uganda', 'la República de Uganda', 'http://termportal.fao.org/faonocs/appl/'),
(1292, 171, 'UG', 'fr', 'Ouganda', 'la République de l\'Ouganda', 'http://termportal.fao.org/faonocs/appl/'),
(1293, 171, 'UG', 'it', 'Uganda', 'Repubblica dell\'Uganda', 'http://termportal.fao.org/faonocs/appl/'),
(1294, 171, 'UG', 'zh', '乌干达', '乌干达共和国', 'http://termportal.fao.org/faonocs/appl/'),
(1295, 171, 'UG', 'ru', 'Уганда', 'Республика Уганда', 'http://termportal.fao.org/faonocs/appl/'),
(1296, 172, 'UA', 'ar', 'أوكرانيا', 'أوكرانيا', 'http://termportal.fao.org/faonocs/appl/'),
(1297, 172, 'UA', 'en', 'Ukraine', 'Ukraine', 'http://termportal.fao.org/faonocs/appl/'),
(1298, 172, 'UA', 'es', 'Ucrania', 'Ucrania', 'http://termportal.fao.org/faonocs/appl/'),
(1299, 172, 'UA', 'fr', 'Ukraine', 'l\'Ukraine', 'http://termportal.fao.org/faonocs/appl/'),
(1300, 172, 'UA', 'it', 'Ucraina', 'Ucraina', 'http://termportal.fao.org/faonocs/appl/'),
(1301, 172, 'UA', 'zh', '乌克兰', '乌克兰', 'http://termportal.fao.org/faonocs/appl/'),
(1302, 172, 'UA', 'ru', 'Украина', 'Украина', 'http://termportal.fao.org/faonocs/appl/'),
(1303, 174, 'UY', 'ar', 'أوروغواي', 'الشرقية أوروغواي جمهورية ', 'http://termportal.fao.org/faonocs/appl/'),
(1304, 174, 'UY', 'en', 'Uruguay', 'the Eastern Republic of Uruguay', 'http://termportal.fao.org/faonocs/appl/'),
(1305, 174, 'UY', 'es', 'Uruguay', 'la República Oriental del Uruguay', 'http://termportal.fao.org/faonocs/appl/'),
(1306, 174, 'UY', 'fr', 'Uruguay', 'la République orientale de l\'Uruguay', 'http://termportal.fao.org/faonocs/appl/'),
(1307, 174, 'UY', 'it', 'Uruguay', 'Repubblica orientale dell\'Uruguay', 'http://termportal.fao.org/faonocs/appl/'),
(1308, 174, 'UY', 'zh', '乌拉圭', '乌拉圭东岸共和国', 'http://termportal.fao.org/faonocs/appl/'),
(1309, 174, 'UY', 'ru', 'Уругвай', 'Восточная Республика Уругвай', 'http://termportal.fao.org/faonocs/appl/'),
(1310, 244, 'US', 'ar', 'الأمريكية المتحدة الولايات ', 'الأمريكية المتحدة الولايات ', 'http://termportal.fao.org/faonocs/appl/'),
(1311, 244, 'US', 'en', 'United States of America', 'the United States of America', 'http://termportal.fao.org/faonocs/appl/'),
(1312, 244, 'US', 'es', 'Estados Unidos de América', 'los Estados Unidos de América', 'http://termportal.fao.org/faonocs/appl/'),
(1313, 244, 'US', 'fr', 'États-Unis d\'Amérique', 'les États-Unis d\'Amérique', 'http://termportal.fao.org/faonocs/appl/'),
(1314, 244, 'US', 'it', 'Stati Uniti d`America', 'Stati Uniti d\'America', 'http://termportal.fao.org/faonocs/appl/'),
(1315, 244, 'US', 'zh', '美 国', '美利坚合众国', 'http://termportal.fao.org/faonocs/appl/'),
(1316, 244, 'US', 'ru', 'Соединенные Штаты Америки', 'Соединенные Штаты Америки', 'http://termportal.fao.org/faonocs/appl/'),
(1317, 175, 'UZ', 'ar', 'أوزبكستان', 'جمهورية أوزبكستان ', 'http://termportal.fao.org/faonocs/appl/'),
(1318, 175, 'UZ', 'en', 'Uzbekistan', 'the Republic of Uzbekistan', 'http://termportal.fao.org/faonocs/appl/'),
(1319, 175, 'UZ', 'es', 'Uzbekistán', 'la República de Uzbekistán', 'http://termportal.fao.org/faonocs/appl/'),
(1320, 175, 'UZ', 'fr', 'Ouzbékistan', 'la République d\'Ouzbékistan', 'http://termportal.fao.org/faonocs/appl/'),
(1321, 175, 'UZ', 'it', 'Uzbekistan', 'Repubblica dell\'Uzbekistan', 'http://termportal.fao.org/faonocs/appl/'),
(1322, 175, 'UZ', 'zh', '乌兹别克斯坦', '乌兹别克斯坦共和国', 'http://termportal.fao.org/faonocs/appl/'),
(1323, 175, 'UZ', 'ru', 'Узбекистан', 'Республика Узбекистан', 'http://termportal.fao.org/faonocs/appl/'),
(1324, 245, 'VA', 'ar', 'الكرسي الرسولي ', 'الكرسي الرسولي ', 'http://termportal.fao.org/faonocs/appl/'),
(1325, 245, 'VA', 'en', 'Holy See', 'Holy see', 'http://termportal.fao.org/faonocs/appl/'),
(1326, 245, 'VA', 'es', 'Santa Sede', 'la Santa Sede', 'http://termportal.fao.org/faonocs/appl/'),
(1327, 245, 'VA', 'fr', 'Saint-Siège', 'le Saint-Siège', 'http://termportal.fao.org/faonocs/appl/'),
(1328, 245, 'VA', 'it', 'Santa Sede', 'Santa Sede', 'http://termportal.fao.org/faonocs/appl/'),
(1329, 245, 'VA', 'zh', '教廷', '教廷', 'http://termportal.fao.org/faonocs/appl/'),
(1330, 245, 'VA', 'ru', 'Святой Престол', 'Святой Престол', 'http://termportal.fao.org/faonocs/appl/'),
(1331, 138, 'VC', 'ar', 'سانت فنسنت وجزر غرينادين ', 'سانت فنسنت وجزر غرينادين ', 'http://termportal.fao.org/faonocs/appl/'),
(1332, 138, 'VC', 'en', 'Saint Vincent and the Grenadines', 'Saint Vincent and the Grenadines', 'http://termportal.fao.org/faonocs/appl/'),
(1333, 138, 'VC', 'es', 'San Vicente y las Granadinas', 'San Vicente y las Granadinas', 'http://termportal.fao.org/faonocs/appl/'),
(1334, 138, 'VC', 'fr', 'Saint-Vincent-et-les Grenadines', 'Saint-Vincent-et-les Grenadines', 'http://termportal.fao.org/faonocs/appl/'),
(1335, 138, 'VC', 'it', 'Saint Vincent e Grenadine', 'Saint Vincent e Grenadine', 'http://termportal.fao.org/faonocs/appl/'),
(1336, 138, 'VC', 'zh', '圣文森特和格林纳丁斯', '圣文森特和格林纳丁斯', 'http://termportal.fao.org/faonocs/appl/'),
(1337, 138, 'VC', 'ru', 'Сент-Винсент и Гренадины', 'Сент-Винсент и Гренадины', 'http://termportal.fao.org/faonocs/appl/'),
(1338, 194, 'VE', 'ar', 'البوليفارية - جمهورية - فنزويلا ', 'البوليفارية فنزويلا جمهورية ', 'http://termportal.fao.org/faonocs/appl/'),
(1339, 194, 'VE', 'en', 'Venezuela (Bolivarian Republic of)', 'the Bolivarian Republic of Venezuela', 'http://termportal.fao.org/faonocs/appl/'),
(1340, 194, 'VE', 'es', 'Venezuela (República Bolivariana de)', 'la República Bolivariana de Venezuela', 'http://termportal.fao.org/faonocs/appl/'),
(1341, 194, 'VE', 'fr', 'Venezuela (République bolivarienne du)', 'la République bolivarienne du Venezuela', 'http://termportal.fao.org/faonocs/appl/'),
(1342, 194, 'VE', 'it', 'Venezuela (Repubblica bolivariana di)', 'Repubblica bolivariana di Venezuela', 'http://termportal.fao.org/faonocs/appl/'),
(1343, 194, 'VE', 'zh', '委内瑞拉 (玻利瓦尔共和国)', '委内瑞拉玻利瓦尔共和国', 'http://termportal.fao.org/faonocs/appl/'),
(1344, 194, 'VE', 'ru', 'Венесуэла (Боливарианская Республика)', 'Боливарианская Республика Венесуэла', 'http://termportal.fao.org/faonocs/appl/'),
(1345, 177, 'VN', 'ar', 'فييت نام ', 'جمهورية فييت نام الاشتراكية ', 'http://termportal.fao.org/faonocs/appl/'),
(1346, 177, 'VN', 'en', 'Viet Nam', 'the Socialist Republic of Viet Nam', 'http://termportal.fao.org/faonocs/appl/'),
(1347, 177, 'VN', 'es', 'Viet Nam', 'la República Socialista de Viet Nam', 'http://termportal.fao.org/faonocs/appl/'),
(1348, 177, 'VN', 'fr', 'Viet Nam', 'la République socialiste du Viet Nam', 'http://termportal.fao.org/faonocs/appl/'),
(1349, 177, 'VN', 'it', 'Vietnam', 'Repubblica socialista del Vietnam', 'http://termportal.fao.org/faonocs/appl/'),
(1350, 177, 'VN', 'zh', '越 南', '越南社会主义共和国', 'http://termportal.fao.org/faonocs/appl/'),
(1351, 177, 'VN', 'ru', 'Вьетнам', 'Социалистическая Республика Вьетнам', 'http://termportal.fao.org/faonocs/appl/'),
(1352, 176, 'VU', 'ar', 'فانواتو', 'جمهورية فانواتو ', 'http://termportal.fao.org/faonocs/appl/'),
(1353, 176, 'VU', 'en', 'Vanuatu', 'the Republic of Vanuatu', 'http://termportal.fao.org/faonocs/appl/'),
(1354, 176, 'VU', 'es', 'Vanuatu', 'la República de Vanuatu', 'http://termportal.fao.org/faonocs/appl/'),
(1355, 176, 'VU', 'fr', 'Vanuatu', 'la République de Vanuatu', 'http://termportal.fao.org/faonocs/appl/'),
(1356, 176, 'VU', 'it', 'Vanuatu', 'Repubblica di Vanuatu', 'http://termportal.fao.org/faonocs/appl/'),
(1357, 176, 'VU', 'zh', '瓦努阿图', '瓦努阿图共和国', 'http://termportal.fao.org/faonocs/appl/'),
(1358, 176, 'VU', 'ru', 'Вануату', 'Республика Вануату', 'http://termportal.fao.org/faonocs/appl/'),
(1359, 139, 'WS', 'ar', 'ساموا', 'المستقلة ساموا دولة ', 'http://termportal.fao.org/faonocs/appl/'),
(1360, 139, 'WS', 'en', 'Samoa', 'the Independent State of Samoa', 'http://termportal.fao.org/faonocs/appl/'),
(1361, 139, 'WS', 'es', 'Samoa', 'el Estado Independiente de Samoa', 'http://termportal.fao.org/faonocs/appl/'),
(1362, 139, 'WS', 'fr', 'Samoa', 'l\'État indépendant du Samoa', 'http://termportal.fao.org/faonocs/appl/'),
(1363, 139, 'WS', 'it', 'Samoa', 'Stato indipendente di Samoa', 'http://termportal.fao.org/faonocs/appl/'),
(1364, 139, 'WS', 'zh', '萨摩亚', '萨摩亚独立国', 'http://termportal.fao.org/faonocs/appl/'),
(1365, 139, 'WS', 'ru', 'Самоа', 'Независимое Государство Самоа', 'http://termportal.fao.org/faonocs/appl/'),
(1366, 178, 'YE', 'ar', 'اليمن', 'الجمهورية اليمنية ', 'http://termportal.fao.org/faonocs/appl/'),
(1367, 178, 'YE', 'en', 'Yemen', 'the Republic of Yemen', 'http://termportal.fao.org/faonocs/appl/'),
(1368, 178, 'YE', 'es', 'Yemen', 'la República del Yemen', 'http://termportal.fao.org/faonocs/appl/'),
(1369, 178, 'YE', 'fr', 'Yémen', 'la République du Yémen', 'http://termportal.fao.org/faonocs/appl/'),
(1370, 178, 'YE', 'it', 'Yemen', 'Repubblica dello Yemen', 'http://termportal.fao.org/faonocs/appl/'),
(1371, 178, 'YE', 'zh', '也 门', '也门共和国', 'http://termportal.fao.org/faonocs/appl/'),
(1372, 178, 'YE', 'ru', 'Йемен', 'Йеменская Республика', 'http://termportal.fao.org/faonocs/appl/'),
(1373, 152, 'ZA', 'ar', 'أفريقيا جنوب ', 'أفريقيا جنوب جمهورية ', 'http://termportal.fao.org/faonocs/appl/'),
(1374, 152, 'ZA', 'en', 'South Africa', 'the Republic of South Africa', 'http://termportal.fao.org/faonocs/appl/'),
(1375, 152, 'ZA', 'es', 'Sudáfrica', 'la República de Sudáfrica', 'http://termportal.fao.org/faonocs/appl/'),
(1376, 152, 'ZA', 'fr', 'Afrique du Sud', 'la République sud-africaine', 'http://termportal.fao.org/faonocs/appl/'),
(1377, 152, 'ZA', 'it', 'Sudafrica', 'Repubblica del Sudafrica', 'http://termportal.fao.org/faonocs/appl/'),
(1378, 152, 'ZA', 'zh', '南 非', '南非共和国', 'http://termportal.fao.org/faonocs/appl/'),
(1379, 152, 'ZA', 'ru', 'Южная Африка', 'Южно-Африканская Республика', 'http://termportal.fao.org/faonocs/appl/'),
(1380, 179, 'ZM', 'ar', 'زامبيا', 'جمهورية زامبيا ', 'http://termportal.fao.org/faonocs/appl/'),
(1381, 179, 'ZM', 'en', 'Zambia', 'the Republic of Zambia', 'http://termportal.fao.org/faonocs/appl/'),
(1382, 179, 'ZM', 'es', 'Zambia', 'la República de Zambia', 'http://termportal.fao.org/faonocs/appl/'),
(1383, 179, 'ZM', 'fr', 'Zambie', 'la République de Zambie', 'http://termportal.fao.org/faonocs/appl/'),
(1384, 179, 'ZM', 'it', 'Zambia', 'Repubblica dello Zambia', 'http://termportal.fao.org/faonocs/appl/'),
(1385, 179, 'ZM', 'zh', '赞比亚', '赞比亚共和国', 'http://termportal.fao.org/faonocs/appl/'),
(1386, 179, 'ZM', 'ru', 'Замбия', 'Республика Замбия', 'http://termportal.fao.org/faonocs/appl/'),
(1387, 180, 'ZW', 'ar', 'زمبابوي', 'جمهورية زمبابوي ', 'http://termportal.fao.org/faonocs/appl/'),
(1388, 180, 'ZW', 'en', 'Zimbabwe', 'the Republic of Zimbabwe', 'http://termportal.fao.org/faonocs/appl/'),
(1389, 180, 'ZW', 'es', 'Zimbabwe', 'la República de Zimbabwe', 'http://termportal.fao.org/faonocs/appl/'),
(1390, 180, 'ZW', 'fr', 'Zimbabwe', 'la République du Zimbabwe', 'http://termportal.fao.org/faonocs/appl/'),
(1391, 180, 'ZW', 'it', 'Zimbabwe', 'Repubblica dello Zimbabwe', 'http://termportal.fao.org/faonocs/appl/'),
(1392, 180, 'ZW', 'zh', '津巴布韦', '津巴布韦共和国', 'http://termportal.fao.org/faonocs/appl/'),
(1393, 180, 'ZW', 'ru', 'Зимбабве', 'Республика Зимбабве', 'http://termportal.fao.org/faonocs/appl/');

-- --------------------------------------------------------

--
-- Table structure for table `country_region`
--

CREATE TABLE `country_region` (
  `id` int(11) UNSIGNED NOT NULL,
  `country_id` int(11) UNSIGNED NOT NULL,
  `region_id` int(11) UNSIGNED NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_general_ci;

--
-- Dumping data for table `country_region`
--

INSERT INTO `country_region` (`id`, `country_id`, `region_id`) VALUES
(2, 1, 2),
(4, 2, 3),
(5, 3, 1),
(7, 4, 3),
(8, 5, 1),
(11, 6, 4),
(12, 7, 4),
(13, 8, 3),
(15, 9, 2),
(16, 10, 3),
(17, 11, 3),
(18, 12, 4),
(19, 13, 7),
(20, 14, 2),
(21, 15, 4),
(22, 16, 3),
(23, 17, 3),
(24, 18, 4),
(25, 19, 1),
(27, 20, 2),
(30, 21, 3),
(31, 22, 1),
(33, 23, 4),
(35, 24, 2),
(36, 25, 3),
(37, 26, 1),
(38, 27, 1),
(39, 28, 2),
(40, 29, 1),
(41, 30, 5),
(252, 30, 6),
(42, 31, 1),
(44, 32, 1),
(45, 33, 1),
(46, 34, 4),
(47, 35, 2),
(50, 36, 4),
(51, 37, 1),
(52, 38, 1),
(54, 39, 4),
(56, 40, 3),
(57, 41, 4),
(59, 42, 3),
(60, 43, 3),
(55, 44, 1),
(254, 45, 3),
(62, 45, 6),
(63, 46, 1),
(64, 47, 4),
(65, 48, 4),
(66, 49, 4),
(67, 50, 1),
(68, 51, 4),
(69, 52, 1),
(70, 53, 1),
(71, 54, 3),
(72, 55, 1),
(76, 56, 2),
(255, 57, 3),
(77, 57, 6),
(78, 58, 3),
(82, 59, 1),
(222, 60, 1),
(83, 61, 3),
(84, 62, 3),
(85, 63, 1),
(87, 64, 3),
(89, 65, 4),
(92, 66, 4),
(94, 67, 1),
(95, 68, 1),
(96, 69, 4),
(97, 70, 4),
(99, 71, 4),
(101, 72, 3),
(256, 73, 3),
(102, 73, 6),
(103, 74, 2),
(104, 75, 2),
(106, 76, 7),
(107, 77, 3),
(109, 78, 3),
(110, 79, 3),
(111, 80, 4),
(112, 81, 2),
(114, 82, 7),
(115, 83, 3),
(116, 84, 1),
(117, 85, 2),
(118, 86, 7),
(119, 87, 3),
(120, 88, 2),
(121, 89, 3),
(122, 90, 7),
(123, 91, 1),
(124, 92, 1),
(125, 93, 1),
(126, 94, 3),
(127, 95, 3),
(128, 96, 3),
(131, 97, 1),
(132, 98, 1),
(133, 99, 2),
(134, 100, 2),
(135, 101, 1),
(136, 102, 3),
(137, 103, 2),
(139, 104, 1),
(140, 105, 1),
(142, 106, 4),
(145, 107, 3),
(146, 108, 2),
(147, 109, 3),
(149, 110, 1),
(150, 111, 1),
(151, 112, 2),
(152, 113, 1),
(153, 114, 2),
(154, 115, 2),
(155, 116, 3),
(157, 117, 2),
(158, 118, 4),
(159, 119, 1),
(160, 120, 1),
(257, 121, 3),
(165, 121, 6),
(166, 122, 7),
(167, 123, 2),
(168, 124, 2),
(170, 125, 4),
(171, 126, 2),
(172, 127, 4),
(173, 128, 4),
(174, 129, 2),
(176, 130, 3),
(177, 131, 3),
(179, 132, 7),
(181, 133, 3),
(258, 134, 3),
(182, 134, 6),
(183, 135, 1),
(186, 136, 4),
(187, 137, 4),
(190, 138, 4),
(191, 139, 2),
(192, 140, 3),
(193, 141, 1),
(194, 142, 7),
(195, 143, 1),
(196, 144, 3),
(197, 145, 1),
(198, 146, 1),
(199, 147, 2),
(201, 148, 3),
(202, 149, 3),
(203, 150, 2),
(204, 151, 1),
(205, 152, 1),
(209, 153, 3),
(210, 154, 2),
(211, 155, 1),
(212, 156, 4),
(214, 157, 1),
(259, 158, 3),
(215, 158, 6),
(216, 159, 3),
(217, 160, 7),
(219, 161, 3),
(221, 162, 2),
(223, 163, 2),
(224, 164, 1),
(226, 165, 2),
(227, 166, 4),
(228, 167, 1),
(229, 168, 3),
(230, 169, 3),
(232, 170, 2),
(233, 171, 1),
(234, 172, 3),
(235, 173, 7),
(240, 174, 4),
(241, 175, 3),
(242, 176, 2),
(245, 177, 2),
(249, 178, 7),
(250, 179, 1),
(251, 180, 1),
(53, 181, 2),
(28, 182, 4),
(61, 183, 1),
(73, 184, 3),
(143, 185, 2),
(236, 186, 3),
(105, 187, 2),
(163, 188, 2),
(207, 189, 2),
(144, 190, 3),
(130, 191, 3),
(161, 192, 2),
(220, 193, 1),
(244, 194, 4),
(9, 195, 4),
(6, 197, 2),
(14, 198, 4),
(3, 199, 3),
(184, 200, 4),
(26, 201, 5),
(29, 202, 4),
(58, 205, 4),
(248, 207, 1),
(74, 208, 4),
(75, 209, 6),
(79, 210, 3),
(93, 211, 3),
(86, 212, 3),
(88, 213, 6),
(90, 214, 4),
(91, 216, 2),
(100, 217, 2),
(108, 219, 3),
(113, 221, 1),
(43, 222, 4),
(188, 223, 4),
(129, 224, 2),
(164, 225, 2),
(138, 226, 4),
(148, 227, 4),
(156, 228, 2),
(162, 229, 2),
(80, 230, 2),
(189, 231, 5),
(175, 232, 2),
(178, 233, 4),
(169, 234, 7),
(180, 235, 1),
(185, 236, 1),
(213, 237, 3),
(200, 238, 4),
(231, 239, 4),
(225, 241, 2),
(237, 244, 5),
(253, 244, 6),
(243, 245, 1),
(246, 246, 4),
(239, 247, 4),
(247, 248, 2),
(141, 249, 1),
(208, 250, 1);

-- --------------------------------------------------------

--
-- Table structure for table `demo_submissions`
--

CREATE TABLE `demo_submissions` (
  `id` int(11) NOT NULL,
  `reason` varchar(255) DEFAULT NULL,
  `full_name` varchar(255) NOT NULL,
  `location` varchar(255) DEFAULT NULL,
  `mobile_no` varchar(20) NOT NULL,
  `email` varchar(255) NOT NULL,
  `occupation` varchar(255) DEFAULT NULL,
  `message` text DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `demo_submissions`
--

INSERT INTO `demo_submissions` (`id`, `reason`, `full_name`, `location`, `mobile_no`, `email`, `occupation`, `message`, `created_at`) VALUES
(3, 'course', 'Kaavya', 'Trichy', '9843841405', 'kaavyashiva3678@gmail.com', 'Fresher', 'Details about digital marketing course', '2025-09-03 07:09:16'),
(4, 'internship', 'Babu', 'Trichy', '9600618795', 'babukarim786@gmail.com', 'business', 'plan to start business in DIGITAL MARKETING, need more knowledge social marketing side', '2025-09-03 14:25:23');

-- --------------------------------------------------------

--
-- Table structure for table `digitalmarketing`
--

CREATE TABLE `digitalmarketing` (
  `user_id` int(11) NOT NULL,
  `user_name` varchar(250) NOT NULL,
  `fname` varchar(250) NOT NULL,
  `email` varchar(250) NOT NULL,
  `phone` varchar(250) NOT NULL,
  `location` varchar(250) NOT NULL
) ENGINE=MyISAM DEFAULT CHARSET=latin1 COLLATE=latin1_swedish_ci;

--
-- Dumping data for table `digitalmarketing`
--

INSERT INTO `digitalmarketing` (`user_id`, `user_name`, `fname`, `email`, `phone`, `location`) VALUES
(0, 'meena', 'meenarajendran0201@gmail.com', 'raj', '5678986543', 'trichy'),
(0, 'meena', 'meenarajendran0201@gmail.com', 'jayam', '7564653423', 'trichy'),
(0, 'meena', 'meenarajendran0201@gmail.com', 'jhhkj', '7564653423', 'trichy'),
(0, 'meena', 'meenarajendran0201@gmail.com', 'jhhkj', '7564653423', 'trichy'),
(0, 'meena', 'meenarajendran0201@gmail.com', 'hfdjhjh', '7564653423', 'trichy'),
(0, 'meena', 'meenarajendran0201@gmail.com', 'fvjk', '7564653423', 'trichy'),
(0, 'meena', 'meenarajendran0201@gmail.com', 'fvjk', '7564653423', 'trichy'),
(0, 'meena', 'meenarajendran0201@gmail.com', 'vsvvhbh', '7564653423', 'trichy'),
(0, 'meena', 'meenarajendran0201@gmail.com', 'jayam', '5678986543', 'trichy'),
(0, 'meena', 'meenarajendran0201@gmail.com', 'jhhkj', '5467432367', 'trichy'),
(0, 'meena', 'meenarajendran0201@gmail.com', 'raj', '5467432367', 'trichy');

-- --------------------------------------------------------

--
-- Table structure for table `options`
--

CREATE TABLE `options` (
  `option_id` int(11) NOT NULL,
  `question_id` int(11) NOT NULL,
  `option_text` text NOT NULL,
  `is_correct` tinyint(1) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `options`
--

INSERT INTO `options` (`option_id`, `question_id`, `option_text`, `is_correct`) VALUES
(13, 1, 'Selling products', 0),
(14, 1, 'Promoting and delivering value to customers', 1),
(15, 1, 'Managing supply chains', 0),
(16, 1, 'All of the above', 0),
(17, 2, 'Advertising', 0),
(18, 2, 'Customer satisfaction', 1),
(19, 2, 'Cost reduction', 0),
(20, 2, 'Inventory management', 0),
(21, 3, 'Product', 0),
(22, 3, 'Price', 0),
(23, 3, 'People', 1),
(24, 3, 'Promotion', 0),
(25, 4, 'A random group of people', 0),
(26, 4, 'The group most likely to buy your product', 1),
(27, 4, 'Competitors', 0),
(28, 4, 'All people globally', 0),
(29, 5, 'Product concept', 0),
(30, 5, 'Selling concept', 0),
(31, 5, 'Marketing concept', 1),
(32, 5, 'Production concept', 0),
(33, 6, 'Selling products', 0),
(34, 6, 'Gathering information about consumer needs and preferences', 1),
(35, 6, 'Advertising campaigns', 0),
(36, 6, 'None of the above', 0),
(37, 7, 'Internal and external', 0),
(38, 7, 'Primary and secondary', 1),
(39, 7, 'Quantitative and qualitative', 0),
(40, 7, 'Statistical and analytical', 0),
(41, 8, 'SWOT analysis', 1),
(42, 8, 'CRM software', 0),
(43, 8, 'Product lifecycle', 0),
(44, 8, 'Financial reports', 0),
(45, 9, 'To create demographic profiles', 0),
(46, 9, 'To predict market growth', 0),
(47, 9, 'To understand target audience behavior and preferences', 1),
(48, 9, 'To calculate revenue', 0),
(49, 10, 'Surveys', 0),
(50, 10, 'Focus groups', 0),
(51, 10, 'Historical data review', 1),
(52, 10, 'Interviews', 0),
(53, 11, 'Advertising on TV', 0),
(54, 11, 'Creating a unique identity for a product or service', 1),
(55, 11, 'Offering discounts', 0),
(56, 11, 'Managing supply chains', 0),
(57, 12, 'The company’s name', 0),
(58, 12, 'The company\'s visual identity', 1),
(59, 12, 'A product line', 0),
(60, 12, 'A tagline', 0),
(61, 13, 'Reduces production costs', 0),
(62, 13, 'Ensures repeat customers', 1),
(63, 13, 'Eliminates competitors', 0),
(64, 13, 'Decreases market research needs', 0),
(65, 14, 'Logo design', 0),
(66, 14, 'Positive customer experiences', 1),
(67, 14, 'Packaging', 0),
(68, 14, 'Employee engagement', 0),
(69, 15, 'Increases sales directly', 0),
(70, 15, 'Communicates the essence of a brand', 1),
(71, 15, 'Represents company policies', 0),
(72, 15, 'Identifies competitors', 0),
(73, 16, 'To reduce costs', 0),
(74, 16, 'To increase brand awareness and drive sales', 1),
(75, 16, 'To limit competition', 0),
(76, 16, 'To eliminate customer complaints', 0),
(77, 17, 'Social media ads', 0),
(78, 17, 'TV commercials', 1),
(79, 17, 'Search engine marketing', 0),
(80, 17, 'Email campaigns', 0),
(81, 18, 'Permanent price cuts', 0),
(82, 18, 'Short-term incentives to encourage sales', 1),
(83, 18, 'A long-term advertising campaign', 0),
(84, 18, 'A form of market research', 0),
(85, 19, 'Launching a new product', 0),
(86, 19, 'Sponsoring a community event', 1),
(87, 19, 'Offering discounts', 0),
(88, 19, 'Creating TV commercials', 0),
(89, 20, 'To replace old products', 0),
(90, 20, 'To introduce a new product to the market', 1),
(91, 20, 'To reduce inventory levels', 0),
(92, 20, 'To train employees', 0),
(93, 21, 'A business financial plan', 0),
(94, 21, 'A company’s overall plan to attract and retain customers', 1),
(95, 21, 'A product distribution method', 0),
(96, 21, 'A pricing model', 0),
(97, 22, 'A product’s pricing strategy', 0),
(98, 22, 'A feature that differentiates a product from competitors', 1),
(99, 22, 'A sales technique', 0),
(100, 22, 'A promotional discount', 0),
(101, 23, 'A customer\'s decision-making process from awareness to purchase', 1),
(102, 23, 'A delivery route', 0),
(103, 23, 'A customer satisfaction survey', 0),
(104, 23, 'A company’s workflow', 0),
(105, 24, 'Placing products on shelves', 0),
(106, 24, 'Establishing a brand in the minds of consumers', 1),
(107, 24, 'Adjusting product prices', 0),
(108, 24, 'Managing supply chains', 0),
(109, 25, 'Revenue', 0),
(110, 25, 'Click-through rate', 0),
(111, 25, 'Return on investment (ROI)', 1),
(112, 25, 'Market share', 0),
(113, 26, 'The stages a product goes through from development to decline', 1),
(114, 26, 'A company\'s sales strategy', 0),
(115, 26, 'The duration of product manufacturing', 0),
(116, 26, 'The steps of market research', 0),
(117, 27, 'Setting high prices initially', 0),
(118, 27, 'Setting low prices to enter a competitive market', 1),
(119, 27, 'Offering discounts to loyal customers', 0),
(120, 27, 'Matching competitors’ prices', 0),
(121, 28, 'Charging high prices initially and lowering them over time', 1),
(122, 28, 'Offering products at the lowest possible cost', 0),
(123, 28, 'Setting prices based on competitors', 0),
(124, 28, 'None of the above', 0),
(125, 29, 'To reduce costs', 0),
(126, 29, 'To attract customers and protect the product', 1),
(127, 29, 'To compete on price', 0),
(128, 29, 'To simplify logistics', 0),
(129, 30, 'Standardizing products across markets', 0),
(130, 30, 'Making a product unique to stand out in the market', 1),
(131, 30, 'Lowering product prices', 0),
(132, 30, 'Eliminating product variations', 0);

-- --------------------------------------------------------

--
-- Table structure for table `questions`
--

CREATE TABLE `questions` (
  `question_id` int(11) NOT NULL,
  `question_text` text NOT NULL,
  `correct_option` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `questions`
--

INSERT INTO `questions` (`question_id`, `question_text`, `correct_option`) VALUES
(1, 'What is marketing?', 14),
(2, 'What is the primary goal of marketing?', 18),
(3, 'Which of the following is NOT a component of the 4 Ps of marketing?', 23),
(4, 'What is a target market?', 26),
(5, 'Which concept focuses on customer retention and satisfaction?', 31),
(6, 'What is market research?', 34),
(7, 'What are the two types of market research?', 38),
(8, 'Which tool is used for analyzing the internal and external environment?', 41),
(9, 'What is the purpose of customer personas in marketing?', 47),
(10, 'Which of the following is NOT a method of primary research?', 51),
(11, 'What is branding?', 54),
(12, 'What does a logo represent?', 58),
(13, 'What is the benefit of brand loyalty?', 62),
(14, 'Which element contributes to brand equity?', 66),
(15, 'What does a tagline do?', 70),
(16, 'What is the purpose of advertising?', 74),
(17, 'Which of the following is a traditional advertising method?', 78),
(18, 'What is a sales promotion?', 82),
(19, 'Which of the following is an example of public relations?', 86),
(20, 'What is the primary purpose of a product launch?', 90),
(21, 'What is a marketing strategy?', 94),
(22, 'What is a unique selling proposition (USP)?', 98),
(23, 'What is the customer journey?', 101),
(24, 'What is positioning in marketing?', 106),
(25, 'Which metric measures the profitability of a marketing campaign?', 111),
(26, 'What is the product lifecycle?', 113),
(27, 'What is penetration pricing?', 118),
(28, 'What is price skimming?', 121),
(29, 'What is the importance of packaging?', 125),
(30, 'What is meant by product differentiation?', 130);

-- --------------------------------------------------------

--
-- Table structure for table `quiz_attempts`
--

CREATE TABLE `quiz_attempts` (
  `attempt_id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `quiz_id` int(11) NOT NULL,
  `attempt_date` timestamp NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `quiz_attempts`
--

INSERT INTO `quiz_attempts` (`attempt_id`, `user_id`, `quiz_id`, `attempt_date`) VALUES
(1, 8, 8, '2025-01-10 11:31:12'),
(2, 38, 1, '2025-01-10 11:41:56');

-- --------------------------------------------------------

--
-- Table structure for table `quiz_results`
--

CREATE TABLE `quiz_results` (
  `result_id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `score` int(11) NOT NULL,
  `total_questions` int(11) NOT NULL,
  `submitted_at` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `quiz_results`
--

INSERT INTO `quiz_results` (`result_id`, `user_id`, `score`, `total_questions`, `submitted_at`) VALUES
(10, 38, 16, 30, '2025-01-10 11:41:56');

-- --------------------------------------------------------

--
-- Table structure for table `region`
--

CREATE TABLE `region` (
  `id` int(11) UNSIGNED NOT NULL,
  `name` varchar(32) DEFAULT NULL,
  `is_unep` tinyint(4) NOT NULL DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_general_ci;

--
-- Dumping data for table `region`
--

INSERT INTO `region` (`id`, `name`, `is_unep`) VALUES
(1, 'Africa', 1),
(2, 'Asia and the Pacific', 1),
(3, 'Europe', 1),
(4, 'Latin America and the Caribbean', 1),
(5, 'North America', 1),
(6, 'Polar: Arctic', 0),
(7, 'West Asia', 1);

-- --------------------------------------------------------

--
-- Table structure for table `reports`
--

CREATE TABLE `reports` (
  `id` int(11) NOT NULL,
  `username` varchar(200) NOT NULL,
  `password` varchar(500) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `reports`
--

INSERT INTO `reports` (`id`, `username`, `password`) VALUES
(1, 'dmteam', 'dmteam@123');

-- --------------------------------------------------------

--
-- Table structure for table `sample_stu`
--

CREATE TABLE `sample_stu` (
  `id` int(11) NOT NULL,
  `course` varchar(11) NOT NULL
) ENGINE=MyISAM DEFAULT CHARSET=latin1 COLLATE=latin1_swedish_ci;

--
-- Dumping data for table `sample_stu`
--

INSERT INTO `sample_stu` (`id`, `course`) VALUES
(1, 'iny'),
(1, 'asdf');

-- --------------------------------------------------------

--
-- Table structure for table `samp_app`
--

CREATE TABLE `samp_app` (
  `id` int(11) NOT NULL,
  `course` varchar(255) NOT NULL,
  `batch` varchar(255) NOT NULL,
  `duration` varchar(255) NOT NULL,
  `day` varchar(255) NOT NULL,
  `name` varchar(255) NOT NULL,
  `fname` varchar(255) NOT NULL,
  `gender` varchar(255) NOT NULL,
  `date` date NOT NULL,
  `age` varchar(255) NOT NULL,
  `blood` varchar(255) NOT NULL,
  `qualification` varchar(255) NOT NULL,
  `specify` varchar(255) NOT NULL,
  `ucs` varchar(255) NOT NULL,
  `stuspecify` varchar(255) NOT NULL,
  `country` varchar(255) NOT NULL,
  `number` varchar(255) NOT NULL,
  `state` varchar(255) NOT NULL,
  `mail` varchar(255) NOT NULL,
  `address` varchar(255) NOT NULL,
  `dis` varchar(255) NOT NULL,
  `pincode` varchar(255) NOT NULL,
  `work_status` varchar(255) NOT NULL,
  `c_name` varchar(255) NOT NULL,
  `sector` varchar(255) NOT NULL,
  `experience` varchar(255) NOT NULL
) ENGINE=MyISAM DEFAULT CHARSET=latin1 COLLATE=latin1_swedish_ci;

--
-- Dumping data for table `samp_app`
--

INSERT INTO `samp_app` (`id`, `course`, `batch`, `duration`, `day`, `name`, `fname`, `gender`, `date`, `age`, `blood`, `qualification`, `specify`, `ucs`, `stuspecify`, `country`, `number`, `state`, `mail`, `address`, `dis`, `pincode`, `work_status`, `c_name`, `sector`, `experience`) VALUES
(51, 'hgg', '2022', '6', 'Days', 'akaash', 'hgk', 'Male', '2022-02-03', '34', 'o+', 'Diploma', 'computer science', 'efrer', 'dhgg', 'Austria', '74578788767', 'Kaernten', 'valli@gmail.com', 'trichy', 'trichy', '244244', 'Not Working', 'none', 'none', 'none'),
(52, 'digital marketing', '4', '6', 'Days', 'images', 'hgk', 'Female', '2022-02-04', '34', 'O Negative', 'HSC', 'frf', 'ghjhg', 'dhgg', 'Algeria', '6567435654', 'El Bayadh', 'valli@gmail.com', 'trichy', 'trichy', '244244', 'Not Working', 'none', 'none', 'none'),
(53, 'digital marketing', '2023', '6', 'Days', 'valli', 'rajendran', 'Female', '2022-02-02', '24', 'O Positive', 'Postgraduate', 'computer science', 'src', 'tally', 'Belarus', '4567892312', 'Brestskaya (Brest)', 'valli@gmail.com', 'trichy', 'trichy', '244244', 'Not Working', 'none', 'none', 'none'),
(54, 'Digital Marketing', 'Evening Batch', '4pm - 5 pm', 'Months', 'Bindhiya', 'Rajendran', 'Female', '1994-06-05', '29 ', 'B Positive', 'Postgraduate', 'M. Com', 'Cauvery college for women', 'M. Phil', 'India', '7604882002', 'Karnataka', 'Sonysmart9465@gmail.com', 'SV reddy building, back to oyo townhouse hotel 159, Doddakanali', 'Bangalore', '560035', 'Not Working', 'none', 'none', 'none'),
(55, 'Digital Marketing', 'Evening Batch', '4pm - 5 pm', 'Months', 'Bindhiya', 'Rajendran', 'Female', '1994-06-05', '29 ', 'B Positive', 'Postgraduate', 'M. Com', 'Cauvery college for women', 'M. Phil', 'India', '7604882002', 'Karnataka', 'Sonysmart9465@gmail.com', 'SV reddy building, back to oyo townhouse hotel 159, Doddakanali', 'Bangalore', '560035', 'Not Working', 'none', 'none', 'none'),
(56, 'hytg', 'hg', 'gh', 'Days', 'hgthrt', 'gfhfg', 'Male', '2022-08-24', '546', 'A Negative', 'HSC', 'fghnf', 'fgh', 'fghngf', 'Australia', '43537567375', 'New South Wales', 'meenarajendran0201@gmail.com', 'fgjhh', 'fgjh', '5464', 'Not Working', 'none', 'none', 'none'),
(57, 'digital marketing', 'morning ', '45', 'Days', 'madhuvandhini c', 'Chandra sekar', 'Female', '1995-10-20', '26', 'B Positive', 'Undergraduate', 'BBA', 'Bharathidasan University', 'tally', 'India', '8438965548', 'Tamil Nadu', 'madhusekar.0307@mail.com', '2/32,keela street, Vengankudi,Mannachannallur', 'trichy', '621117', 'Not Working', 'none', 'none', 'none'),
(58, 'digital marketing', 'morning ', '45', 'Days', 'madhuvandhini c', 'Chandra sekar', 'Female', '1995-10-20', '26', 'B Positive', 'Undergraduate', 'BBA', 'Bharathidasan University', 'tally', 'India', '9566558398', 'Tamil Nadu', 'madhusekar.0307@mail.com', '2/32,keela street, Vengankudi,Mannachannallur', 'trichy', '621117', 'Not Working', 'none', 'none', 'none'),
(59, 'digital marketing', 'morning', '2 hours', 'Days', 'valli', 'rajendran', 'Female', '2023-05-17', '25', 'O Positive', 'Postgraduate', 'computer science', 'src', 'tally', 'India', '09791763904', 'Tamil Nadu', 'meenarajendran0201@gmail.com', 'Third floor,Tennur high road', 'trichy', '620017', 'Working', 'Jobbycart Technologies', 'webdeveloper', '3'),
(60, 'digital marketing', 'morning', 'gh', 'Days', 'Manoj Jeevagan', 'gfhfg', 'Male', '2023-05-18', '25', 'AB Positive', 'Postgraduate', 'computer science', 'madras', 'tally', 'India', '09791763904', 'Tamil Nadu', 'meenarajendran0201@gmail.com', 'Third floor,Tennur high road', 'trichy', '620017', 'Not Working', 'none', 'none', 'none'),
(61, 'master\'s in digital marketing', 'morning', '60', 'Days', 'Manoj Jeevagan', 'gfhfg', 'Male', '2023-05-26', '25', 'A Negative', 'Diploma', 'computer science', 'src', 'tally', 'India', '09791763904', 'Tamil Nadu', 'meenarajendran0201@gmail.com', 'Third floor,Tennur high road', 'trichy', '620017', 'Not Working', 'none', 'none', 'none'),
(62, 'master\'s in digital marketing', 'morning', '60', 'Days', 'Manoj Jeevagan', 'gfhfg', 'Male', '2023-05-19', '25', 'O Negative', 'Postgraduate', 'computer science', 'src', 'tally', 'India', '09791763904', 'Tamil Nadu', 'meenarajendran0201@gmail.com', 'Third floor,Tennur high road', 'trichy', '620017', 'Not Working', 'none', 'none', 'none'),
(63, 'master\'s in digital marketing', 'june', '60', 'Days', 'Manoj Jeevagan', 'gfhfg', 'Male', '2023-05-08', '25', 'B Positive', 'Postgraduate', 'computer science', 'src', 'tally', 'India', '09791763904', 'Tamil Nadu', 'meenarajendran0201@gmail.com', 'Third floor,Tennur high road', 'trichy', '620017', 'Not Working', 'none', 'none', 'none'),
(64, 'Master\'s in digital marketing ', 'morning ', '45', 'Days', 'madhuvandhini c', 'Chandra sekar', 'Female', '1995-02-10', '26', 'B Positive', 'Undergraduate', 'BBA', 'Bharathidasan University', 'tally', 'India', '8438965548', 'Tamil Nadu', 'madhusekar.0307@mail.com', '2/32,keela street, Vengankudi,Mannachannallur', 'trichy', '621117', 'Not Working', 'none', 'none', 'none'),
(65, 'Master\'s in Digital Marketing', 'Evening', '60', 'Days', 'Haja Kutbudeen', 'Sultan Salahudeen', 'Male', '1989-02-28', '34', 'O Positive', 'Postgraduate', 'Computer Applications', 'Madras University', 'Developer', 'India', '8925057930', 'Tamil Nadu', 'hajakutbudeen@gmail.com', 'No 1, Kamaraj Street North, Lalgudi', 'Trichy', '621601', 'Not Working', 'none', 'none', 'none');

-- --------------------------------------------------------

--
-- Table structure for table `stud`
--

CREATE TABLE `stud` (
  `sid` int(11) NOT NULL,
  `Name` varchar(150) NOT NULL
) ENGINE=MyISAM DEFAULT CHARSET=latin1 COLLATE=latin1_swedish_ci;

--
-- Dumping data for table `stud`
--

INSERT INTO `stud` (`sid`, `Name`) VALUES
(1, 'vbc');

-- --------------------------------------------------------

--
-- Table structure for table `stud_form`
--

CREATE TABLE `stud_form` (
  `id` int(11) NOT NULL,
  `studentid` varchar(11) NOT NULL,
  `course` varchar(500) NOT NULL,
  `batch` varchar(500) NOT NULL,
  `duration` varchar(500) NOT NULL,
  `image` varchar(500) NOT NULL,
  `name` varchar(500) NOT NULL,
  `fname` varchar(500) NOT NULL,
  `gender` varchar(500) NOT NULL,
  `occupation` varchar(500) NOT NULL,
  `date` varchar(500) NOT NULL,
  `age` varchar(500) NOT NULL,
  `blood` varchar(500) NOT NULL,
  `qualification` varchar(500) NOT NULL,
  `specify` varchar(500) NOT NULL,
  `ucs` varchar(500) NOT NULL,
  `mail` varchar(500) NOT NULL,
  `number` varchar(500) NOT NULL,
  `address` varchar(500) NOT NULL,
  `dis` varchar(500) NOT NULL,
  `state` varchar(500) NOT NULL,
  `country` varchar(500) NOT NULL,
  `pincode` varchar(500) NOT NULL,
  `sign` varchar(500) NOT NULL,
  `aadhar` varchar(500) NOT NULL,
  `aadharno` varchar(50) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=latin1 COLLATE=latin1_swedish_ci;

--
-- Dumping data for table `stud_form`
--

INSERT INTO `stud_form` (`id`, `studentid`, `course`, `batch`, `duration`, `image`, `name`, `fname`, `gender`, `occupation`, `date`, `age`, `blood`, `qualification`, `specify`, `ucs`, `mail`, `number`, `address`, `dis`, `state`, `country`, `pincode`, `sign`, `aadhar`, `aadharno`) VALUES
(8, '0', 'Diploma in Social Media Marketing', 'Morning', '30 Days', '', 'prasssanna', 'nagarajan', 'Male', 'Self - Employed', '1986-01-27', '36', 'AB Positive', 'Undergraduate', '', '', 'pecocs.pecocs@gmail.com', '8015567237', 'p 58 4th cross 1st main road ramlinganagar', 'trichy', 'Tamil Nadu', 'India', '620003', '', '', ''),
(9, '0', 'Master\'s In Digital Marketing', 'Morning', '60 Days', '', 'Mohamed Riyazudeen', 'M.Raffiuddeen', 'Male', 'Self - Employed', '1995-06-12', '27', ' none', 'Undergraduate', 'BE Mechanical', 'Mam College of engineering ', 'affiliateriyazudeen@gmail.com', '7010083423', '39/9A innamdhar thoopu tennur', 'trichy ', 'Tamil Nadu', 'India', '620017', '', '', ''),
(10, '0', 'Master\'s In Digital Marketing', 'Morning', '60 Days', '', 'Kalaipriya P', 'Pitchai M', 'Female', 'Working', '2001-10-25', '21', 'A1 Positive', 'Undergraduate', 'BBA', 'Bishp Heber College', 'dharmakalai541@gmail.com', '6379719072', '23c, Mahalakshmi Puram, K.K.Nagar', 'Trichy', 'Tamil Nadu', 'India', '620021', '', '', ''),
(11, '0', 'Master\'s In Digital Marketing', 'Morning', '60 Days', '', 'JEYAKUMAR', 'JAYARAMAN', 'Male', 'Self - Employed', '1987-05-19', '36', 'B Positive', 'Undergraduate', 'B.E MECHANICAL', 'RAJA RAJESWARI ENGINEERING COLLEGE CHENNAI', 'j9940405040@gmail.com', '9940405040', '1862 JAMAL HUSSAIN NAGAR 5TH STREET', 'THANJAVUR', 'Tamil Nadu', 'India', '613006', '', '', ''),
(12, '0', 'Master\'s In Digital Marketing', 'Morning', '60 Days', '', 'puspasri.R', 'Ramalingam.P', 'Female', 'Student', '2005-05-19', '20', 'A Positive', 'Undergraduate', 'B.COM Computer application', 'cauvery college for women', 'puspasrimpr@gmail.com', '7010862190', '101,nathamangudi,lalgudi,trichy', 'triichy', 'Tamil Nadu', 'India', '617112', '', '', ''),
(13, '0', 'Master\'s In Digital Marketing', 'Morning', '60 Days', '', 'Bhuvaneshwari', 'Prathapan S', 'Female', 'Student', '1999-10-09', '23', 'O Positive', 'Undergraduate', 'B.com Computer Applications', 'K.G College of Arts and Science', 'bhuvanainymartdigital@gmail.com', '9597631487', '7/61/E1 Cauvery Nagar, Indian Bank Opp, Kulithalai', 'Karur', 'Tamil Nadu', 'India', '639001', '', '', ''),
(14, '0', 'Master\'s In Digital Marketing', 'Afternoon', '60 Days', '', 'M. Balaprasanna', 'S. Manoharan', 'Male', 'Student', '', '19', 'O Positive', 'Undergraduate', 'Information technology', 'St Joseph college autonomous trichy', 'Prasannabala108@gmail.com', '7708907720', 'No:7rajappa nagar east ariyamangalam trichy-10', 'Trichy', 'Tamil Nadu', 'India', '620010', '', '', ''),
(15, '0', 'Master\'s In Digital Marketing', 'Afternoon', '30 Days', '', 'K.RUBEN JERMIA ROY', 'R.KULANDAI RAJ', 'Male', 'Student', '', '19', 'B Positive', 'Undergraduate', 'BCA ', 'st.joseph college autonomous trichy', 'rubenroy2546@gmail.com', '6374665370', '14,thoopu street irudhayapuram palakarai ', 'trichy', 'Tamil Nadu', 'India', '620001', '', '', ''),
(16, '0', 'Master\'s In Digital Marketing', 'Afternoon', '30 Days', '', 'K.RUBEN JERMIA ROY', 'R.KULANDAI RAJ', 'Male', 'Student', '', '19', 'B Positive', 'Undergraduate', 'BCA ', 'st.joseph college autonomous trichy', 'rubenroy2546@gmail.com', '6374665370', '14,thoopu street irudhayapuram palakarai ', 'trichy', 'Tamil Nadu', 'India', '620001', '', '', ''),
(17, '0', 'Internship', 'Morning', '15 Days', '', 'Sneha k', 'Kamaraj v', 'Female', 'Student', '', '20', 'O Positive', 'Postgraduate', '', 'Bharatiar University postgraduate research centre', 'snehakamaraj70@gmail.com', '6379472849', 'Alathur mimisal (post)', 'Pudukkottai', 'Tamil Nadu', 'India', '614621', '', '', ''),
(18, '0', 'Internship', 'Morning', '15 Days', '', 'Sneha k', 'Kamaraj v', 'Female', 'Student', '', '20', 'O Positive', 'Postgraduate', '', 'Bharatiar University postgraduate research centre', 'snehakamaraj70@gmail.com', '6379472849', 'Alathur mimisal (post)', 'Pudukkottai', 'Tamil Nadu', 'India', '614621', '', '', ''),
(19, '0', 'Internship', 'Morning', '15 Days', '', 'Sneha k', 'Kamaraj v', 'Female', 'Student', '', '20', 'O Positive', 'Postgraduate', '', 'Bharatiar University postgraduate research centre', 'snehakamaraj70@gmail.com', '6379472849', 'Alathur mimisal (post)', 'Pudukkottai', 'Tamil Nadu', 'India', '614621', '', '', ''),
(30, '0', 'Master\'s In Digital Marketing', 'Evening', '60 Days', '', 'Joshika.M', 'Manikandan.M', 'Female', 'Student', '2004-07-04', '18', 'O Positive', 'Undergraduate', '', '', 'joshimani0407@gmail.com', '9443551915', 'TF2, muthu castle,2nd ext, ammamandapam, srirangam,Trichy', 'Trichy', 'Tamil Nadu', 'India', '620006', '', '', ''),
(31, '0', 'Master\'s In Digital Marketing', 'Morning', '60 Days', '', 'shanthini.A', 'Anantha krishnan', 'Female', 'Student', '2003-03-13', '20', 'B Positive', 'Qualification', '', '', 'shanthinimsd03@gmail.com', '9865171891', 'A.Shanthini D/O A.Anantha krishnan PARUTHI THOTTAM(ST), MANNACHANALLUR(TK) ,TRICHY(DT).', 'Tiruchirappalli', 'Tamil Nadu', 'India', '621 009', '', '', ''),
(32, '0', 'Master\'s In Digital Marketing', 'Evening', '60 Days', '', 'SACHIN BHARATH ', 'BASKARAN', 'Male', 'Working', '1992-03-13', '31', 'B Positive', 'Undergraduate', 'BACHELOR OF ENGINEERING-MECHANICAL', 'ANNA UNIVERSITY', 'sachin92mar@gmail.com', '09003888803', 'thirumudivakkam', 'TAMILNADU', 'Tamil Nadu', 'India', '600044', '', '', ''),
(33, '0', 'Master\'s In Digital Marketing', 'Evening', '15 Days', '', 'Dinesh Kumar', 'dinesh', 'Male', 'Working', '1990-08-09', '32', 'B Positive', 'Undergraduate', '', 'Anna University ', 'tekdinu@gmail.com', '9600363683', 'Woraiyour', 'trichy', 'Tamil Nadu', 'India', '620003', '', '', ''),
(34, '0', 'Master\'s In Digital Marketing', 'Morning', '60 Days', '', 'YOHENDRAN ', 'Thangavel ', 'Male', 'Self - Employed', '', '', ' none', 'Diploma', '', '', 'yohendran.t@gmail.com', '8220420372', 'Unniyur ', 'Trichy ', 'Tamil Nadu', 'India', '621207', '', '', ''),
(35, '0', 'Master\'s In Digital Marketing', 'Morning', '60 Days', '', 'YOHENDRAN ', 'Thangavel ', 'Male', 'Self - Employed', '', '', ' none', 'Diploma', '', '', 'yohendran.t@gmail.com', '8220420372', 'Unniyur ', 'Trichy ', 'Tamil Nadu', 'India', '621207', '', '', ''),
(36, '0', 'Master\'s In Digital Marketing', 'Morning', '60 Days', '', 'YOHENDRAN ', 'Thangavel ', 'Male', 'Self - Employed', '', '', ' none', 'Diploma', '', '', 'yohendran.t@gmail.com', '8220420372', 'Unniyur ', 'Trichy ', 'Tamil Nadu', 'India', '621207', '', '', ''),
(38, '0', 'Master\'s In Digital Marketing', 'none', '60 Days', '', 'Mohamed Abdulla', '', 'Male', 'Student', '2001-07-28', '22', 'O Positive', 'Undergraduate', '', 'Jamal Mohamed College', 'abdullamydeen2001@gmail.com', '7695819533', 'Samayapuram', 'Tiruchirappalli', 'Tamil Nadu', 'India', '621112', '', '', ''),
(41, '0', 'Master\'s In Digital Marketing', 'Morning', '60 Days', '', 'Pooja', 'Sri', 'Female', 'Student', '2002-11-09', '21', 'O Positive', 'Undergraduate', '', '', 'pjas2023s@gmail.com', '9385502895', 'Ayodhya Complex, Head Office : No.17, C3, 3rd Floor, Thennur High Rd', 'trichy', 'Tamil Nadu', 'India', '620011', '', '', ''),
(42, '0', 'Master\'s In Digital Marketing', 'Evening', '60 Days', '', 'Sahaya Ramya Mol S', '', 'Female', 'Student', '1994-07-02', '', ' none', 'Postgraduate', 'M.Sc. Digital Marketing ', 'Teesside University ', 'ramyavishal622@gmail.com', '07384053668', '45', 'Middlesbrough ', 'North Yorkshire', 'United Kingdom', 'TS1 3DP', '', '', ''),
(43, '0', 'Internship', 'Morning', '60 Days', '', 'DEESILVA LEVIS S', 'Stephen Raj', 'Male', 'none', '1999-02-18', '', 'O Positive', 'Postgraduate', 'MBA-FINANCE', 'Bharathidasan University', 'deesilvacr@gmail.com', '6383054934', '124 Udhayanagar Pullambadi Lalgudi Tk', 'Tiruchirappalli', 'Tamil Nadu', 'India', '621711', '', '', ''),
(44, '0', 'Master\'s In Digital Marketing', 'Afternoon', '60 Days', '', 'Bhagam Priya', '', 'none', 'none', '', '', ' none', 'none', '', '', 'bhagampriya12@gmail.com', '6381329782', '114 North Street,seedevimangalam(po),trichy(Dt)', 'Perambalur ', 'Select Country First', '-1', '621109', '', '', ''),
(45, '0', 'Master\'s In Digital Marketing', 'Evening', '60 Days', '', 'Sureka S', '', 'Female', 'none', '', '', ' none', 'Undergraduate', 'Mathematics and Computer Science', 'SASTRA UNIVERSITY', 'sureka2kala.25@gmail.com', '9003587579', '77A/1 SVN Pillai Street, Opposite AMARON PITSHOP', 'Kanchipuram', 'Tamil Nadu', 'India', '631502', '', '', ''),
(46, '0', 'Master\'s In Digital Marketing', 'Evening', '60 Days', '', 'Madhanraj', 'Selvaraj ', 'Male', 'Working', '1996-11-30', '27', 'A Positive', 'Undergraduate', '', 'Bharathithasan University nmc', 'madhanraj848905@gmail.com', '8489050636', 'A08 pragathi layout Bangalore ', 'Bangalore ', 'Karnataka', 'India', '560037', '', '', ''),
(47, '0', 'Master\'s In Digital Marketing', 'Evening', '60 Days', '', 'S Gowtham', 'K.T.Senthil kumar', 'Male', 'Working', '2001-11-07', '21', 'O Negative', 'Undergraduate', 'BBA', 'St.josephs college ', 'sgowtham0711@gmail.com', '+919500507129', 'No, 8b/17, sathiram back street, kulithalai', 'Karur', 'Tamil Nadu', 'India', '639104', '', '', ''),
(48, '0', 'Diploma in Social Media Marketing', 'Afternoon', '30 Days', '', 'Muthulavanya', 'V.Veerachamy', 'Female', 'Business', '', '', ' none', 'none', '', '', 'varshalavs2007@gmail.com', '7845564704', 'Kanageswari Nivas,Palani Road,Aathumedu,Vedasandur', 'DINDIGUL', 'Tamil Nadu', 'India', '624710', '', '', ''),
(49, '0', 'Master\'s In Digital Marketing', 'Afternoon', '60 Days', '', 'Manoj jeevagan ', 'Jeevagan', 'Male', 'Business', '1991-02-03', '33', 'AB Negative', 'Undergraduate', 'Bba', 'Bharathi', 'manoj.acumen@gmail.com', '9791763904', 'Chennai', 'Eryub', 'Al Minufiyah', 'Egypt', '78t88', '', '', ''),
(50, '0', 'Master\'s In Digital Marketing', 'Afternoon', '60 Days', '', 'Mohamed Irfan ', 'Mohamed farook ', 'Male', 'Working', '2002-06-20', '21', 'B Positive', 'Undergraduate', 'B.com', 'Annai College of arts and science ', 'Mohamedirfanfarook2@gmail.com', '9344285274', '6/77,Mariyamman koil street, Lalpet', 'Cuddalore ', 'Tamil Nadu', 'India', '608303', '', '', ''),
(51, '0', 'Internship', 'Evening', '30 Days', '', 'Asheen Rakshana', '', 'Female', 'none', '2004-09-27', '19', 'A Positive', 'Undergraduate', '', 'Periyar Maniammai Institute of Science and Technology ', 'asheenrakshana04@gmail.com', '6384109540', '19, Attumandhai Muslim street,Keelavasal,Thanjavur', 'Thanjavur', 'Tamil Nadu', 'India', '613001', '', '', ''),
(52, '0', 'Workshop', 'Evening', '15 Days', '', 'Akash R ', 'Raviraj ', 'Male', 'Student', '1998-09-17', '25', 'O Positive', 'Undergraduate', 'BCA', 'Jamal Mohammad college ', 'akashdpharm@gmail.com', '9361444814', '4/42, 2nd Floor,5th Street', 'Trichy ', 'Tamil Nadu', 'India', '620021', '', '', ''),
(53, '0', 'Master\'s In Digital Marketing', 'Afternoon', '60 Days', '', 'Mukesh Kumar ', 'Thangarasu', 'Male', 'Self - Employed', '1998-06-04', '25', 'O Positive', 'Undergraduate', 'EEE', 'Government College of engineering salem', 'mukeshkrish4@gmail.com', '9944227636', 'Nangavalli', 'Salem', 'Tamil Nadu', 'India', '636454', '', '', ''),
(54, '0', 'Master\'s In Digital Marketing', 'Morning', '30 Days', '', 'Punitha P', 'Perumal', 'Female', 'Student', '1999-06-02', '25', 'O Positive', 'Postgraduate', 'Physics ', 'Shrimati Indira Gandhi college for women', 'punithaperumalvml@gmail.com', '9789318859', '7/16 Nehru Street Ponmalaipatti ', 'Trichy', 'Tamil Nadu', 'India', '620004', '', '', ''),
(55, '0', 'Master\'s In Digital Marketing', 'Evening', '60 Days', '', 'Reksaa Iswaraya', 'Roy thanga pandian', 'Female', 'Self - Employed', '1990-11-08', '33', 'O Positive', 'none', '', '', 'reksaa@gmail.com', '08870730371', 'No.12, 2 cross, Suriya gandhi nagar', 'Pondicherry', 'Pondicherry', 'India', '605003', '', '', ''),
(56, '0', 'Master\'s In Digital Marketing', 'Morning', '15 Days', '', 'Naveen', '', 'none', 'none', '', '', ' none', 'none', '', '', 'naveenraja405@gmail.com', '9578077667', 'No 35 vairam nagar thanjavur', 'Thanjavur', 'Tamil Nadu', 'India', '613006', '', '', ''),
(57, '0', 'Master\'s In Digital Marketing', 'Evening', '60 Days', '', 'Sasi', 'Nagarajan', 'Female', 'none', '1991-07-11', '32', 'AB Positive', 'Postgraduate', '', '', 'sasi.n791@gmail.com', '888323072', 'S11,Sri Sai Paradise apartment, Manikandan street', 'Chennai', 'Tamil Nadu', 'India', '600063', '', '', ''),
(59, '0', 'Master\'s In Digital Marketing', 'Evening', '15 Days', '', 'THEECHANA.D.R', 'RANGARAJ.D', 'Female', 'Student', '2003-04-18', '20', ' none', 'Postgraduate', 'MASTERS IN BUSINESS ADMINISTRATION', 'SASTRA DEEMED TO BE UNIVERSITY', 'theechana.r@gmail.com', '9444008821', '2c,good luck apartments', 'tiruchirapalli', 'Tamil Nadu', 'India', '620002', '', '', ''),
(60, '0', 'Full Stack Digital Marketing ', 'Afternoon', '60 Days', '', 'Rahima ', 'Ibrahim ', 'Female', 'Business', '1992-07-20', '32', 'O Positive', 'Diploma', '', '', 'rahimaakhil1992@gmail .com', '9344278993', '4,tneb colony ,ambattur', 'Chennai', 'Tamil Nadu', 'India', '600053', '', '', ''),
(61, '0', 'Master\'s In Digital Marketing', 'Evening', '60 Days', '', 'G.sangari', 'Ganesan', 'Female', 'Student', '2006-06-10', '18', 'AB Positive', 'none', '', 'Coimbatore institute of engineering and technology ', 'sangariganesansangariganesan@gmail.com', '8438436382', '2/313,panankur,alandhuraiyarkattalai,sundakudi(post)', 'Ariyalur ', 'Tamil Nadu', 'India', '621704', '', '', ''),
(62, '0', 'Master\'s In Digital Marketing', 'Morning', '120 Days', '', 'ayisha', 'hajanijamudeen', 'Female', 'Student', '2003-12-18', '20', 'B Positive', 'Undergraduate', 'BBA', 'Deen college', 'ashunique02@gmail.com', '9488220968', '23 malayan street mayiladuthurai', 'mayiladuthurai', 'Tamil Nadu', 'India', '609801', '', '', ''),
(63, '0', 'Master\'s In Digital Marketing', 'Evening', '60 Days', '', 'Nishadevi ', 'Thulasidharan', 'Female', 'none', '', '', ' none', 'none', '', '', 'sreeja.pranav88@gmail.com', '8807217180', 'VS Nagar, Bharat green City Avenue ', 'Trichy ', 'Tamil Nadu', 'India', '620013', '', '', ''),
(64, '0', 'Full Stack Digital Marketing ', 'Morning', '15 Days', '', 'Gopalan ', 'Subramanian ', 'Male', 'Working', '1988-04-18', '36', 'B Positive', 'Undergraduate', 'BE', 'Anna University ', 'gopalan.1988@gmail.com', '8939885500', '3/246 kaliyamman kovil street pallankoil Thiruthuraipoondi ', 'Thiruvarur ', 'Tamil Nadu', 'India', '614715', '', '', ''),
(320, 'STUDENT5262', 'Masters In Digital Marketing', 'Evening', '90 Days', 'uploads/66829adcb5a6a4.05965266.jpg', 'Alagurajathi', 'Krishnan ', 'Female', 'Working', '2000-07-05', '24', 'A Positive', 'Undergraduate', 'BBA ', 'Alagappa govt arts college ', 'alagurajathi7@gmail.com', '9597648512', 'No 15, cinema theatre street, kandanur', 'Sivaganga ', 'Tamil Nadu', 'India', '630104', 'uploads/66829adcb6cb30.63690342.jpg', 'uploads/66829adcb7ea13.36581503.jpg', '673776362210'),
(321, 'STUDENT5262', 'Masters In Digital Marketing', 'Evening', '90 Days', 'uploads/66829aefb7c088.26900628.jpg', 'Alagurajathi', 'Krishnan ', 'Female', 'Working', '2000-07-05', '24', 'A Positive', 'Undergraduate', 'BBA ', 'Alagappa govt arts college ', 'alagurajathi7@gmail.com', '9597648512', 'No 15, cinema theatre street, kandanur', 'Sivaganga ', 'Tamil Nadu', 'India', '630104', 'uploads/66829aefb91474.23357034.jpg', 'uploads/66829aefba7546.53056556.jpg', '673776362210'),
(408, 'ORD20240712', 'Masters In Digital Marketing', 'Evening', '90 Days', 'uploads/66911ad31ca819.92987950.jpg', 'RAVI VARMAN K', 'KUMARESAN S', 'Male', 'Working', '1998-05-09', '25', 'O Positive', 'Postgraduate', 'BE MECHANICAL ENGINEERING', 'ANNA UNIVERSITY', 'ravigayu0926@gmail.com', '6369177114', '5/148 kulumani samutheram street ', 'trichy', 'Tamil Nadu', 'India', '639103', 'uploads/66911ad31cf156.67535821.jpg', 'uploads/66911ad31d0e92.37931628.jpg', '968080406935'),
(409, 'ORD20240808', 'Masters In Digital Marketing', 'Evening', '90 Days', 'uploads/66b45973817755.07962311.jpeg', 'ARSHATH J', 'JALALUDEEN ', 'Male', 'Self - Employed', '2004-01-21', '21', 'O Positive', 'Undergraduate', '', '', 'Arshathap5@gmail.com', '6379403587', 'No 327 hajiyar nagar kalpakkam', 'Chengalpattu', 'Tamil Nadu', 'India', '603102', 'uploads/66b45973822cf5.79576870.jpeg', 'uploads/66b45973825234.40136752.png', '809444458620'),
(410, 'ORD20240913', 'Masters In Digital Marketing', 'Afternoon', '90 Days', 'uploads/66e3d7fc2ecae3.77897820.jpg', 'V. Krishnaveni ', 'M. Mani', 'Female', 'Self - Employed', '1989-05-10', '34', 'A1 Positive', 'Undergraduate', 'B. E computer Science ', 'J. J College of engg., and technology ', 'aadhvi1304@gmail.com', '9344166685', 'No243,kattupatty, vegupatti, ponnamaravathi ', 'Pudukottai', 'Tamil Nadu', 'India', '622407', 'uploads/66e3d7fc2f1289.95170108.jpg', 'uploads/66e3d7fc303ae7.22868379.jpg', '6200 0767 8863'),
(412, 'ORD20240930', 'Masters In Digital Marketing', 'Afternoon', '120 Days', 'uploads/66fa4137168065.39106065.jpeg', 'Praisoodan', 'Manimaran', 'Male', 'Self - Employed', '1997-09-12', '27', 'B Positive', 'Undergraduate', 'Mechanical engineering ', 'Dhanalakshmi Srinivasan Institute Of technology ', 'praveen12prai@gmail.com', '9942126912', '38/3 Puthu street,samayapuram', 'Trichy ', 'Tamil Nadu', 'India', '621112', 'uploads/66fa4137173cb3.69056615.jpg', 'uploads/66fa4137175a77.99280044.jpg', '618562004592'),
(415, 'ORD20241004', 'Masters In Digital Marketing', 'Evening', '120 Days', 'uploads/66ff9322847aa5.52504223.jpg', 'Afzal bagath A', 'Althaf hussain ', 'Male', 'Student', '2001-01-28', '23', 'B Positive', 'Undergraduate', '', '', 'afzalfagath@gmail.com', '9629536732', '84, Anbu nagar, 5th cross, Crawford, Trichy.', 'Tiruchirapalli ', 'Tamil Nadu', 'India', '620012', 'uploads/66ff932284c516.61804192.jpg', 'uploads/66ff9322850562.65572450.', '554790529864'),
(416, 'ORD20241004', 'Masters In Digital Marketing', 'Evening', 'Duration', 'uploads/66ff9362497d65.54801246.jpg', 'Afzal bagath A', 'Althaf hussain ', 'Male', 'Student', '2001-01-28', '23', 'B Positive', 'Undergraduate', '', '', 'afzalfagath@gmail.com', '9629536732', '84, Anbu nagar, 5th cross, Crawford, Trichy.', 'Tiruchirapalli ', 'Select Country First', 'India', '620012', 'uploads/66ff936249ce43.47330259.jpg', 'uploads/66ff93624a12b1.48464500.', '554790529864'),
(419, 'ORD20241007', 'Masters In Digital Marketing', 'Morning', '120 Days', 'uploads/67036b6346a226.81600298.jpg', 'Jerome Manoj ', 'Ayyappan ', 'Male', 'Student', '2003-06-03', '21', 'O Positive', 'Undergraduate', '', 'St.Joseph\'s College ', 'rexvpja@gmail.com', '9751554729', 'Anthoniyar Kovil , Malaiyappanpatti , Batlagundu ', 'Dindugul ', 'Tamil Nadu', 'India', '624202', 'uploads/67036b6346cba8.36548438.jpg', 'uploads/67036b6347c1a3.52972180.jpg', '220585772554'),
(420, 'ORD20241007', 'Masters In Digital Marketing', 'Morning', '120 Days', 'uploads/67036f1ec22da1.33959692.jpg', 'vasantha kumar', 'selvaraj', 'Male', 'Working', '1988-10-03', '36', 'O Positive', 'Undergraduate', '', '', 'vasanthakumar03@gmail.com', '9789813533', 'no 8,Arasu colony, north extension,edamalaipattipudur', 'Tiruchirapppalli', 'Tamil Nadu', 'India', '620012', 'uploads/67036f1ec28060.43324698.jpg', 'uploads/67036f1ec29e46.12390862.jpeg', '829067585596'),
(421, 'ORD20241007', 'Masters In Digital Marketing', 'Evening', '120 Days', 'uploads/6703baf125ec46.32171743.jpg', 'Afzal Bagath', 'Althaf hussain', 'Male', 'Student', '2001-01-28', '23', 'B Positive', 'Undergraduate', '', '', 'afzalfagath@gmail.com', '9629536732', '84,anbu nagar 5th street,crawford', 'Tiruchirappalli', 'Tamil Nadu', 'India', '620012', 'uploads/6703baf1263924.02315348.jpg', 'uploads/6703baf1267031.35260012.jpg', '554790529864'),
(422, 'ORD20241007', 'Masters In Digital Marketing', 'Evening', '120 Days', 'uploads/6703e9d331c151.52372618.jpg', 'AHAMED FAAYIZ ', 'MOHAMED ABDUL KADER ', 'Male', 'Student', '2004-03-06', '20', 'AB Positive', 'Undergraduate', 'Bcom', 'Jamal mohamed college ', 'ahamedfaayiz72@gmail.com', '8754306679', 'Prasuraman,peruntheru,Katcheri Rd,Edalakudy,agasteeswaram, kanyakumari', 'Kanyakumari ', 'Tamil Nadu', 'India', '629002', 'uploads/6703e9d3320f87.46780728.jpg', 'uploads/6703e9d3322b57.22584891.jpg', '319414375969'),
(423, 'ORD20241010', 'Masters In Digital Marketing', 'Afternoon', '120 Days', 'uploads/67077e7a968551.15143877.jpg', 'Jeya vishwa', 'Perumal ', 'Male', 'Student', '2000-04-08', '24', 'B Positive', 'Undergraduate', '', 'Madurai kamarajar university ', 'vishwabai0816@gmail.com', '7550229044', '60/19 Sree Ramapuram rayar thoppu sri rangam, Trichy', 'Trichy ', 'Tamil Nadu', 'India', '620006', 'uploads/67077e7a972051.19552517.jpg', 'uploads/67077e7a97e2b6.99051144.jpg', '608210022593'),
(424, 'ORD20241010', 'Masters In Digital Marketing', 'Afternoon', 'Duration', 'uploads/67077ebb2df8e9.81035561.jpg', 'Jeya vishwa', 'Perumal ', 'Male', 'Student', '2000-04-08', '24', 'B Positive', 'Undergraduate', '', 'Madurai kamarajar university ', 'vishwabai0816@gmail.com', '7550229044', '60/19 Sree Ramapuram rayar thoppu sri rangam, Trichy', 'Trichy ', 'Select Country First', 'India', '620006', 'uploads/67077ebb2ed432.13104320.jpg', 'uploads/67077ebb2fc6c6.23642536.jpg', '608210022593'),
(425, 'ORD20241014', 'Masters In Digital Marketing', 'Afternoon', '120 Days', 'uploads/670d00dd253b03.58888132.jpeg', 'Manimekalai R', 'Ramar M', 'Female', 'Self - Employed', '1996-03-10', '28', 'B Positive', 'Postgraduate', 'M.Sc Software Engineering ', 'Periyar Maniammai University ', 'rmanimekalai96@gmail.com', '9047887371', '4 Isravel lane Bodinayakanur ', 'Theni ', 'Tamil Nadu', 'India', '625513', 'uploads/670d00dd259218.33321497.jpeg', 'uploads/670d00dd263254.18520394.jpeg', '222597976596'),
(426, 'ORD20241014', 'Full Stack Digital Marketing', 'Evening', '120 Days', 'uploads/670d0342a556d8.28120629.jpg', 'Ms Mohammad niyas ', 'Salim badusha ', 'Male', 'Student', '2004-04-16', '20', 'A Positive', 'Undergraduate', '', 'Jamal Mohammad ', 'mohammadniyasfell@gmail.com', '7904446432', 'Old court road opposite BSNL office gudalur', 'The Nilgiris ', 'Tamil Nadu', 'India', '643212', 'uploads/670d0342a57f39.98169881.jpg', 'uploads/670d0342a59e26.48594864.jpg', '789396847994'),
(427, 'ORD20241014', 'Masters In Digital Marketing', 'Afternoon', '120 Days', 'uploads/670ddb2eb00388.42990810.jpeg', 'Manimekalai R', 'Ramar M', 'Female', 'Self - Employed', '1996-03-10', '28', 'B Positive', 'Postgraduate', 'M.Sc Software Engineering ', 'Periyar Maniammai University ', 'rmanimekalai96@gmail.com', '9047887371', '4 Isravel lane Bodinayakanur ', 'Theni ', 'Tamil Nadu', 'India', '625513', 'uploads/670ddb2eb049d2.09065808.jpeg', 'uploads/670ddb2eb0f824.77849898.jpeg', '222597976596'),
(431, 'ORD20241230', 'Masters In Digital Marketing', 'Morning', '120 Days', 'uploads/6772521a99c3b5.68679266.jpg', 'Syed idhris', 'Syed Murthuza Hussain ', 'Male', 'Student', '2002-02-21', '22', 'O Positive', 'HSC', '', '', 'idhrissyed2@gmail.com', '7868087224', 'No.15, teachers colony, manipallam road ', 'Pudukkottai ', 'Tamil Nadu', 'India', '622001', 'uploads/6772521a9a5771.79626205.jpg', 'uploads/6772521a9ab173.07493731.jpg', '900070003568'),
(432, 'ORD20250102', 'Masters In Digital Marketing', 'Evening', '120 Days', 'uploads/67763f2b2f90a8.23173561.jpg', 'Madheshwaran N', 'Natarajan A', 'Male', 'Student', '2002-05-20', '22', 'A Positive', 'Postgraduate', '', 'SASTRA Deemed university ', 'madheshnatraj2002@gmail.com', '9360828647', '23/6a pudhu chetty Street, Mannachanallur, Trichy ', 'Trichy ', 'Tamil Nadu', 'India', '621005', 'uploads/67763f2b2fcd80.80048634.jpg', 'uploads/67763f2b2ffc46.98635282.jpg', '448052891530'),
(433, 'ORD20250102', 'Masters In Digital Marketing', 'Morning', '120 Days', 'uploads/6776569f552034.64472375.jpeg', 'M.SIVASANGARI ', 'MARIAPPAN ', 'Female', 'Self - Employed', '1995-08-10', '29', 'B Positive', 'Diploma', 'Architectural assistantship', 'Periyar centenary polytechnic college ', 'imsiva1095@gmail.com', '7094803588', '3, Thamarai illam,Kamarajar nagar', 'Kulithalai ', 'Tamil Nadu', 'India', '639104', 'uploads/6776569f555636.67174016.jpg', 'uploads/6776569f55f7f4.55489358.jpg', '467593906360'),
(434, 'ORD20250102', 'Masters In Digital Marketing', 'Afternoon', '120 Days', 'uploads/6776591346b332.95922198.jpeg', 'M.SIVASANGARI ', 'M.MARIAPPAN ', 'Female', 'Self - Employed', '1995-08-10', '29', 'B Positive', 'Diploma', 'Architectural assistantship', 'Periyar centenary polytechnic college ', 'imsiva1095@gmail.com', '7094803588', '3, Kamarajar nagar', 'Kulithalai ', 'Tamil Nadu', 'India', '639104', 'uploads/6776591346ed32.71548207.jpg', 'uploads/6776591347a612.71897230.jpg', '467593906360'),
(435, 'ORD20250102', 'Masters In Digital Marketing', 'Morning', '120 Days', 'uploads/6776c4b6288e30.51977526.jpg', 'ASHWIN KUMAAR TJ ', 'Thiruvaimoliraj GB', 'Male', 'Student', '2002-09-24', '22', 'O Positive', 'Undergraduate', '', '', 'Ashwin7797@gmail.com', '6379899945', 'Srirangam ', 'Trichy ', 'Tamil Nadu', 'India', '607001', 'uploads/6776c4b628e806.68070929.jpg', 'uploads/6776c4b6290665.34734772.', '967869330327'),
(436, 'ORD20250102', 'Masters In Digital Marketing', 'Morning', '120 Days', 'uploads/6776c4c1995724.15030807.jpg', 'ASHWIN KUMAAR TJ ', 'Thiruvaimoliraj GB', 'Male', 'Student', '2002-09-24', '22', 'O Positive', 'Undergraduate', '', '', 'Ashwin7797@gmail.com', '6379899945', 'Srirangam ', 'Trichy ', 'Tamil Nadu', 'India', '607001', 'uploads/6776c4c1998af0.80661679.jpg', 'uploads/6776c4c199af23.97186125.', '967869330327'),
(437, 'ORD20250102', 'Masters In Digital Marketing', 'Morning', '120 Days', 'uploads/6776c4cb5d2dc1.06570269.jpg', 'ASHWIN KUMAAR TJ ', 'Thiruvaimoliraj GB', 'Male', 'Student', '2002-09-24', '22', 'O Positive', 'Undergraduate', '', '', 'Ashwin7797@gmail.com', '6379899945', 'Srirangam ', 'Trichy ', 'Tamil Nadu', 'India', '607001', 'uploads/6776c4cb5d68a5.77833812.jpg', 'uploads/6776c4cb5d8781.03353017.', '967869330327'),
(438, 'ORD20250102', 'Masters In Digital Marketing', 'Morning', '120 Days', 'uploads/6776c4d1da38c6.45100757.jpg', 'ASHWIN KUMAAR TJ ', 'Thiruvaimoliraj GB', 'Male', 'Student', '2002-09-24', '22', 'O Positive', 'Undergraduate', '', '', 'Ashwin7797@gmail.com', '6379899945', 'Srirangam ', 'Trichy ', 'Tamil Nadu', 'India', '607001', 'uploads/6776c4d1da6062.35847913.jpg', 'uploads/6776c4d1da77e3.80063680.', '967869330327'),
(439, 'ORD20250103', 'Masters In Digital Marketing', 'Morning', '120 Days', 'uploads/67776224b857e5.05265834.jpg', 'Ashwin Kumaar TJ ', 'Thiruvaimoliraj GB', 'Male', 'Student', '2002-09-24', '22', 'O Positive', 'Undergraduate', '', '', 'Ashwin7797@gmail.com', '6379899945', 'Srirangam ', 'Trichy ', 'Tamil Nadu', 'India', '620006', 'uploads/67776224b8ddd9.90922564.jpg', 'uploads/67776224b8f6f2.26805397.', '967869330327'),
(440, 'ORD20250103', 'Masters In Digital Marketing', 'Evening', '120 Days', 'uploads/6777750321c482.05610549.jpg', 'M.Gayathri', 'Manikandan', 'Female', 'Self - Employed', '1989-06-15', '35', 'O Positive', 'Diploma', 'Diploma in Computer Networking ', 'Nachimuthu Polytechnic College, Pollachi', 'gayathri.nptc@gmail.com', '9677732238', '251,Pudhu colony, Balamanallur, Pollachi', 'Coimbatore', 'Tamil Nadu', 'India', '642003', 'uploads/67777503227935.01953958.jpg', 'uploads/67777503231f71.74431833.jpg', '765498539109'),
(441, 'ORD20250103', 'Masters In Digital Marketing', 'Evening', '120 Days', 'uploads/6777e7488aaf98.01273660.jpg', 'Abinaya ', 'Ramesh', 'Female', 'Working', '2002-07-12', '22', 'B Positive', 'Undergraduate', 'B. Sc', 'SASTRA University', 'Abinayar041@gmail.com', '9025944764', '1/106, south street, Thediyur, Erravanchery', 'Thiruvarur', 'Tamil Nadu', 'India', '609501', 'uploads/6777e7488cc957.63761678.jpg', 'uploads/6777e7488ceac1.32572811.jpg', '770184769263'),
(442, 'ORD20250110', 'Masters In Digital Marketing', 'Evening', '120 Days', 'uploads/6780d29db3cdd7.73063523.jpg', 'Harini Velmurugan', 'Velmurugan ', 'Female', 'Working', '2003-07-28', '21', 'A Positive', 'Undergraduate', 'B.design in footwear development.', 'Fddi institute,chennai.', 'harinisweety59@gmail.com', '8610441981', '83 plat form no, Nehru Nagar, talukka office backside, punnambalayam, manachanallur, trichy.', 'Trichy', 'Tamil Nadu', 'India', '621009', 'uploads/6780d29db567a4.73322133.jpg', 'uploads/6780d29db6b384.72515956.jpg', '824562450453'),
(443, 'ORD20250304', 'Masters In Digital Marketing', 'Evening', '120 Days', 'uploads/67c71f1b8c78c9.81640712.jpg', 'Veera kumar', 'Marutharaj ', 'Male', 'Working', '2001-02-09', '24', 'AB Positive', 'Postgraduate', '', 'Bishop Heber college ', 'veerakumarbot18nct.ac.in@gmail.com', '6383859175', '2/103 Pothapatti (Po) Mohavanur (North) Manapparai (Tk) Trichy (Dt)', 'Tiruchirapalli ', 'Tamil Nadu', 'India', '621302', 'uploads/67c71f1b8dab02.69339239.jpg', 'uploads/67c71f1b8eae54.70883008.jpg', '7752 3357 0481'),
(444, 'ORD20250331', 'Diploma in Social Media Marketing', 'Evening', '45 Days', 'uploads/67ea59b48a1ca9.74804238.jpg', 'T.Vinitha', 'A.Thanabal', 'Female', 'Working', '1998-07-27', '26', 'O Positive', 'Postgraduate', 'Chemistry ', '', 'vinibala1998@gmail.com', '9585739588', '4/255,nadukadu, kuravapulam, vedaranyam,', 'Nagapattinam ', 'Tamil Nadu', 'India', '614808', 'uploads/67ea59b48a5ff1.66569420.jpg', 'uploads/67ea59b48a7711.16372465.jpg', '651147109039'),
(445, 'ORD20250403', 'Masters In Digital Marketing', 'Morning', '120 Days', 'uploads/67ee8fe1467802.76086269.jpg', 'Nirmala devi', 'Prabahar', 'Female', 'Working', '2002-05-26', '22 years', 'B Positive', 'Undergraduate', 'Fashion technology ', 'Shrimati Indira Gandhi college ', 'nddpss@gmail.com', '7708465361', 'No 13, pillaiyar Kovil Street , sanjeevi nagar, Trichy ', 'Trichy ', 'Tamil Nadu', 'India', '620002', 'uploads/67ee8fe14786e8.21661974.jpg', 'uploads/67ee8fe147dea6.65362671.jpg', '805263018771'),
(446, 'ORD20250409', 'Masters In Digital Marketing', 'Morning', '120 Days', 'uploads/67f6731f561e93.59191190.jpg', 'Divya lakshmi Bose', 'Bose A', 'Female', 'Student', '2002-12-30', '21', 'O Positive', 'Postgraduate', '', 'Alagappa Institute of management ', 'divyalakshmi301202@gmail.com', '09597782497', 'Alagar Kovil Main Road,s.kodikulam,k.pudur', 'Madurai ', 'Tamil Nadu', 'India', '625007', 'uploads/67f6731f565d71.76210993.jpg', 'uploads/67f6731f5698b3.26220598.png', '261951766701'),
(447, 'ORD20250409', 'Masters In Digital Marketing', 'Morning', 'Duration', 'uploads/67f673434b30a4.55862218.jpg', 'Divya lakshmi Bose', 'Bose A', 'Female', 'Student', '2002-12-30', '21', 'O Positive', 'Postgraduate', '', 'Alagappa Institute of management ', 'divyalakshmi301202@gmail.com', '9597782497', 'Alagar Kovil Main Road,s.kodikulam,k.pudur', 'Madurai ', 'Select Country First', 'India', '625007', 'uploads/67f673434b6070.05285873.jpg', 'uploads/67f673434b8477.43014560.png', '261951766701'),
(448, 'ORD20250524', 'Masters In Digital Marketing', 'Evening', '120 Days', 'uploads/6831a0ed1a0596.95247909.jpg', 'Krithik Kumar R', 'Ramesh C', 'Male', 'Student', '2004-08-11', '20', 'B Positive', 'Undergraduate', 'Commerce', 'National College ', 'krithikkumar2004@gmail.com', '7708172946', 'No1 Kurunji Street 5th Main Road', 'Trichy', 'Tamil Nadu', 'India', '620003', 'uploads/6831a0ed1a2dd8.10945999.jpg', 'uploads/6831a0ed1a4751.91076922.png', '904384987166'),
(449, 'ORD20250601', 'Masters In Digital Marketing', 'Morning', '120 Days', 'uploads/683c50ba8eed60.41580350.jpg', 'S.Asmath', 'S.Sizar Ali', 'Female', 'Student', '2004-10-30', '20', 'O Positive', 'Undergraduate', 'B.sc Information Technology ', '', 'asmathsizarali0@gmail.com', '6384895114', '56c , Ammaiyappa saw mill Timbers opposite,  Salem Main Road, chinnasalem, Amsakulam ', 'Kallakurichi ', 'Tamil Nadu', 'India', '606 202', 'uploads/683c50ba8f22e0.35854938.jpg', 'uploads/683c50ba8f4df2.87094233.jpg', '6545 6845 4305 '),
(450, 'ORD20250606', 'Masters In Digital Marketing', 'Evening', '120 Days', 'uploads/6842eac9e6ce52.11404137.jpg', 'Padmapriya ', 'Balaji ', 'Female', 'Self - Employed', '1988-04-28', '37', 'O Positive', 'Undergraduate', '', '', 'priyabalaji.jiya@gmail.com', '9958876123', 'G3, Navanammi Lavender, Sampigehalli, Jakkur ', 'Bangalore ', 'Karnataka', 'India', '560064', 'uploads/6842eac9e744e1.62457892.jpg', 'uploads/6842eac9e81ad8.24539159.jpg', '466421583305'),
(451, 'ORD20250607', 'Masters In Digital Marketing', 'Morning', '120 Days', 'uploads/6843d49a8c5554.78628416.jpg', 'Nithiya Roopini K ', 'Krishnan V', 'Female', 'Student', '2005-09-10', '19', 'B Positive', 'Undergraduate', '', 'Holy Cross College ', 'nithyanithya80433@gmail.com', '8056380782', 'No. 7(1) Manthoppu first street, Karumandapam Trichy -1', 'Trichy', 'Tamil Nadu', 'India', '620001', 'uploads/6843d49a8c8965.26260319.jpg', 'uploads/6843d49a8ca3d8.97739651.jpg', '234953749298'),
(452, 'ORD20250607', 'Masters In Digital Marketing', 'Morning', '120 Days', 'uploads/6843d6161ab007.78071337.jpg', 'Monika.S', 'Sundharajan.P', 'Female', 'Student', '2004-12-03', '20', 'B Positive', 'Undergraduate', '', 'Holy cross college ', 'mmonika93501@gmail.com', '8300640632', '12Archana nagar, gopal Mahal opposite, Mannachanallur, Trichy.', 'Trichy', 'Tamil Nadu', 'India', '621005', 'uploads/6843d6161ad503.89382139.jpg', 'uploads/6843d6161ae6a5.83501285.jpg', '481788829628'),
(453, 'ORD20250609', 'Masters In Digital Marketing', 'Morning', '120 Days', 'uploads/6846e76b2713e1.67603401.jpg', 'R.Praveen Kumar', 'C.Rajendran ', 'Male', 'Student', '2003-10-30', '22', 'O Positive', 'Postgraduate', '', 'National college , Thiruchirapalli ', 'praveen.30102003@gmail.com', '6379872815', '37, ponnagaram , Dindigul road, manapparai.', 'Thiruchirapalli', 'Tamil Nadu', 'India', '621306', 'uploads/6846e76b275ec4.86534716.jpg', 'uploads/6846e76b27aa40.61059016.jpg', '319905104311'),
(454, 'ORD20250611', 'Masters In Digital Marketing', 'Morning', '120 Days', 'uploads/684950b5f22dd1.81338399.jpg', 'KISHORE NATHAN S', 'SUBRAMANI R', 'Male', 'Student', '2004-08-01', '20', 'O Positive', 'Undergraduate', '', 'BISHOP HEBER COLLAGE ', 'nskishore6@gmail.com', '9894923933', 'no 4 chellaiy amman Kovil Street ', 'Trichy ', 'Tamil Nadu', 'India', '620011', 'uploads/684950b5f26cf8.54115601.jpg', 'uploads/684950b5f28533.09171896.jpg', '503441307027'),
(455, 'ORD20250622', 'Masters In Digital Marketing', 'Morning', '120 Days', 'uploads/6858101c32ccf3.76401762.jpg', 'Janani M', 'Muthukumarasamy ', 'Female', 'Student', '2005-12-09', '19', 'B Positive', 'Undergraduate', '', '', 'jananij029@gmail.com', '6374204380', '2/26,Naidu Street, Anikuthichan Post, Andimadam Taluk, Ariyalur District.', 'Ariyalur', 'Tamil Nadu', 'India', '621803', 'uploads/6858101c32fa47.97162321.jpg', 'uploads/6858101c331165.73066800.jpg', '241268960697'),
(456, 'ORD20250723', 'Masters In Digital Marketing', 'Afternoon', '120 Days', 'uploads/688067a834c1f6.79225694.jpg', 'Midhuna. N', 'Nagendran. B', 'Female', 'Student', '2005-07-10', '20', 'B Positive', 'Undergraduate', '', 'Holy cross college Trichy ', 'midhuna3888@gmail.com', '6379212621', '64,west street Melur srirangam Trichy ', 'Trichy ', 'Tamil Nadu', 'India', '620006', 'uploads/688067a8350104.21780619.jpg', 'uploads/688067a8357632.22581497.jpg', '448766938263'),
(457, 'ORD20250723', 'Masters In Digital Marketing', 'Afternoon', '120 Days', 'uploads/68806975175e05.21483840.jpg', 'Midhuna. N', 'Nagendran. B', 'Female', 'Student', '2005-07-10', '20', 'B Positive', 'Undergraduate', 'BBA ', 'Holy cross college Trichy ', 'midhuna3888@gmail.com', '6379212621', '64,west street Melur srirangam Trichy ', 'Trichy ', 'Tamil Nadu', 'India', '620006', 'uploads/68806975178ea3.20014764.jpg', 'uploads/68806975180273.28896685.jpg', '448766938263'),
(458, 'ORD20250811', 'Masters In Digital Marketing', 'Morning', '120 Days', 'uploads/6899c6ba2ca3a6.53800374.jpg', 'Santhiya M', 'A.Muthamilselvan', 'Female', 'Student', '2005-07-06', '20', 'O Positive', 'Undergraduate', 'BBA', 'Seethalakshmi Ramaswami College', 'santhiyam988@gmail.com', '7824944073', 'Middle Street, Maruvathur (po), Kunnam(tk), Perambalur(dt)..', 'Perambalur', 'Tamil Nadu', 'India', '621708', 'uploads/6899c6ba2cdbc0.41779950.jpg', 'uploads/6899c6ba2cf651.33131346.jpg', '3132 8222 0359'),
(459, 'ORD20250811', 'Masters In Digital Marketing', 'Morning', '120 Days', 'uploads/6899c721db9743.94749648.jpg', 'Santhiya M', 'A.Muthamilselvan', 'Female', 'Student', '2005-07-06', '20', 'O Positive', 'Undergraduate', 'BBA', 'Seethalakshmi Ramaswami College', 'santhiyam988@gmail.com', '7824944073', 'Middle Street, Maruvathur (po), Kunnam(tk), Perambalur(dt)..', 'Perambalur', 'Tamil Nadu', 'India', '621708', 'uploads/6899c721dbb798.34102786.jpg', 'uploads/6899c721dbcc94.20129134.jpg', '3132 8222 0359'),
(460, 'ORD20250811', 'Masters In Digital Marketing', 'Morning', '120 Days', 'uploads/6899dfbc99daa3.16540591.jpg', 'Santhiya M', 'A.Muthamilselvan', 'Female', 'Student', '2005-07-06', '20', 'O Positive', 'Undergraduate', 'BBA', 'Seethalakshmi Ramaswami College', 'santhiyam988@gmail.com', '7824944073', 'Middle Street, Maruvathur (po), Kunnam(tk), Perambalur(dt)..', 'Perambalur', 'Tamil Nadu', 'India', '621708', 'uploads/6899dfbc9a1e74.25139548.jpg', 'uploads/6899dfbc9a31b4.85697746.jpg', '3132 8222 0359'),
(461, 'ORD20250811', 'Masters In Digital Marketing', 'Morning', '120 Days', 'uploads/6899e02971ef87.36828455.jpg', 'Santhiya M', 'A.Muthamilselvan', 'Female', 'Student', '2005-07-06', '20', 'O Positive', 'Undergraduate', 'BBA', 'Seethalakshmi Ramaswami College', 'santhiyam988@gmail.com', '7824944073', 'Middle Street, Maruvathur (po), Kunnam(tk), Perambalur(dt)..', 'Perambalur', 'Tamil Nadu', 'India', '621708', 'uploads/6899e029721859.35764186.jpg', 'uploads/6899e029723977.16248827.jpg', '3132 8222 0359'),
(462, 'ORD20250812', 'Masters In Digital Marketing', 'Morning', '120 Days', 'uploads/689b093c6121d5.13348947.jpg', 'Santhiya M', 'A.Muthamilselvan', 'Female', 'Student', '2005-07-06', '20', 'O Positive', 'Undergraduate', 'BBA', 'Seethalakshmi Ramaswami College', 'santhiyam988@gmail.com', '7824944073', 'Middle Street, Maruvathur (po), Kunnam(tk), Perambalur(dt)..', 'Perambalur', 'Tamil Nadu', 'India', '621708', 'uploads/689b093c616470.87079525.jpg', 'uploads/689b093c617962.94268834.jpg', '3132 8222 0359'),
(463, 'ORD20250812', 'Masters In Digital Marketing', 'Morning', '120 Days', 'uploads/689b0d55ef71b3.85036552.jpg', 'Santhiya M', 'A.Muthamilselvan', 'Female', 'Student', '2005-07-06', '20', 'O Positive', 'Undergraduate', 'BBA', 'Seethalakshmi Ramaswami College', 'santhiyam988@gmail.com', '7824944073', 'Middle Street, Maruvathur (po), Kunnam(tk), Perambalur(dt)..', 'Perambalur', 'Tamil Nadu', 'India', '621708', 'uploads/689b0d55ef8a84.43590634.jpg', 'uploads/689b0d55efa443.33303382.jpg', '3132 8222 0359'),
(464, 'ORD20250813', 'Masters In Digital Marketing', 'Afternoon', '120 Days', 'uploads/689c5a2451f204.25002831.png', 'Test mail from inymart technical team', 'vcvxc', 'Male', 'Student', '2008-12-24', 'cx', 'AB Negative', 'Diploma', 'xcz', 'xcz', 'inymart@gmail.com', 'zxZxz', '17, C3, 3rd Floor, Ayodhya Complex, Tennur High Road,Trichy-620017, TamilNadu, India.', 'zX', 'Aruba', 'Aruba', 'zx', 'uploads/689c5a2452b2c5.85888203.png', 'uploads/689c5a2453ac22.51895866.png', 'zxZx'),
(465, 'ORD20250813', 'Diploma in Social Media Marketing', 'Morning', '45 Days', 'uploads/689c5c718d7d89.19368480.png', 'Test mail from inymart technical team', 'ajith', 'Male', 'Working', '2008-12-23', 'cx', 'A1 Positive', 'Undergraduate', 'zX', 'zxczx', 'inymart@gmail.com', '9877746235', '17, C3, 3rd Floor, Ayodhya Complex, Tennur High Road,Trichy-620017, TamilNadu, India.', 'trichy', 'Ashmore and Cartier Island', 'Ashmore and Cartier Island', '620017', 'uploads/689c5c718e6679.24443963.png', 'uploads/689c5c718f36a4.98832465.png', '336542753276634'),
(466, 'ORD20250814', 'Masters In Digital Marketing', 'Afternoon', '120 Days', 'uploads/689dd707b50192.28307998.png', 'Test mail from inymart technical team', 'dsfsd', 'Male', 'Self - Employed', '2008-12-17', 'cx', 'B Positive', 'Diploma', '', '', 'ajithdeveloper03@gmail.com', '9877756415', '17, C3, 3rd Floor, Ayodhya Complex, Tennur High Road,Trichy-620017, TamilNadu, India.', 'trichy', 'Tamil Nadu', 'India', '620017', 'uploads/689dd707b56c54.81738856.jpg', 'uploads/689dd707b5af18.72862343.jpg', '336542753276634'),
(467, 'ORD20250814', 'Masters In Digital Marketing', 'Morning', '120 Days', 'uploads/689dd8c0e0eec0.69043288.jpg', 'madhuvandhini', 'chandrasekar ', 'Female', 'Working', '1995-10-20', '29', 'B Positive', 'Undergraduate', 'BBA', 'BDu', 'madhusekar.0307@mail.com', '9566558398', '2/32, south street , samayapuram', 'trichy', 'Tamil Nadu', 'India', '621112', 'uploads/689dd8c0e10fc1.49456514.jpg', 'uploads/689dd8c0e1b0a5.92742175.jpg', '313282220359'),
(468, 'ORD20250814', 'Masters In Digital Marketing', 'Morning', '120 Days', 'uploads/689ddae6b842d6.25984187.png', 'Inymart technical team', 'dsfsd', 'Male', 'Self - Employed', '2008-12-08', '22', 'AB Negative', 'Diploma', '', '', 'ajithdeveloper03@gmail.com', '6583759455', '17, C3, 3rd Floor, Ayodhya Complex, Tennur High Road,Trichy-620017, TamilNadu, India.', 'trichy', 'Tamil Nadu', 'India', '620017', 'uploads/689ddae6b897d2.45118581.jpg', 'uploads/689ddae6b8dec6.08828260.jpg', '336542753276634'),
(469, 'ORD20250814', 'Masters In Digital Marketing', 'Morning', '120 Days', 'uploads/689ddc0600b8b2.73572012.png', 'Inymart technical team', 'dsfsd', 'Male', 'Self - Employed', '2008-12-08', '22', 'AB Negative', 'Diploma', '', '', 'ajithdeveloper03@gmail.com', '6583759455', '17, C3, 3rd Floor, Ayodhya Complex, Tennur High Road,Trichy-620017, TamilNadu, India.', 'trichy', 'Tamil Nadu', 'India', '620017', 'uploads/689ddc060116e1.83708614.jpg', 'uploads/689ddc06015fa4.62165919.jpg', '336542753276634'),
(470, 'ORD20250814', 'Diploma in Social Media Marketing', 'Afternoon', '45 Days', 'uploads/689ddc4993dd35.72729301.png', 'Inymart technical team', 'ajith', 'Female', 'Student', '2008-12-18', '22', 'A Negative', 'Diploma', '', '', 'ajithdeveloper03@gmail.com', '6577784356', '17, C3, 3rd Floor, Ayodhya Complex, Tennur High Road,Trichy-620017, TamilNadu, India.', 'trichy', 'Tamil Nadu', 'India', '620017', 'uploads/689ddc49943e65.78301981.jpg', 'uploads/689ddc499484c2.25512439.jpg', '336542753276634'),
(471, 'ORD20250814', 'Diploma in Social Media Marketing', 'Afternoon', '45 Days', 'uploads/689ddc7a3148a9.04253127.png', 'Inymart technical team', 'ajith', 'Female', 'Student', '2008-12-18', '22', 'A Negative', 'Diploma', '', '', 'ajithdeveloper03@gmail.com', '6577784356', '17, C3, 3rd Floor, Ayodhya Complex, Tennur High Road,Trichy-620017, TamilNadu, India.', 'trichy', 'Tamil Nadu', 'India', '620017', 'uploads/689ddc7a31bc21.80297470.jpg', 'uploads/689ddc7a3213d5.51425060.jpg', '336542753276634'),
(472, 'ORD20250814', 'Masters In Digital Marketing', 'Evening', '120 Days', 'uploads/689ddd29001321.77265503.jpg', 'egdf', 'fdgdf', 'Male', 'Student', '2008-12-19', '22', 'A Negative', 'HSC', '', '', 'ajithdeveloper03@gmail.com', '8765534134', 'Tennur high road', 'trichy', 'Tamil Nadu', 'India', '620017', 'uploads/689ddd29008125.11021056.jpg', 'uploads/689ddd2900f2c0.64105882.jpg', '336542753276634'),
(473, 'ORD20250814', 'Masters In Digital Marketing', 'Morning', 'Duration', 'uploads/689ddd6629edf0.10270471.png', 'egdf', 'ajith', 'Male', 'Student', '2008-12-11', '22', 'AB Negative', 'HSC', '', '', 'inymart@gmail.com', '654545444', 'Tennur high road', 'trichy', 'Select Country First', 'India', '620017', 'uploads/689ddd662a5cd4.32317868.jpg', 'uploads/689ddd662a8fa3.05753135.jpg', '336542753276634'),
(474, 'ORD20250816', 'Masters In Digital Marketing', 'Morning', '120 Days', 'uploads/68a013548e9733.71591233.jpg', 'Santhiya M', 'A.Muthamilselvan', 'Female', 'Student', '2005-07-06', '20', 'O Positive', 'Undergraduate', 'BBA', 'Seethalakshmi Ramaswami College', 'santhiyam988@gmail.com', '7824944073', 'Middle Street, Maruvathur (po), Kunnam(tk), Perambalur(dt)..', 'Perambalur', 'Tamil Nadu', 'India', '621708', 'uploads/68a013548ec937.40715184.jpg', 'uploads/68a013548ee0f2.93092473.jpg', '3132 8222 0359'),
(475, 'ORD20250818', 'Diploma in Social Media Marketing', 'Morning', '45 Days', 'uploads/68a2b55360ce27.24934756.png', 'Inymart technical team', 'ajith', 'Female', 'Self - Employed', '2008-12-11', '22', 'O Positive', 'Diploma', '', '', 'inymart@gmail.com', '324324234232', '17, C3, 3rd Floor, Ayodhya Complex, Tennur High Road,Trichy-620017, TamilNadu, India.', 'trichy', 'Tamil Nadu', 'India', '620017', 'uploads/68a2b553612963.77796079.png', 'uploads/68a2b553615e96.88707985.png', '336542753276634'),
(476, 'ORD20250818', 'Diploma in Social Media Marketing', 'Afternoon', '45 Days', 'uploads/68a2b5ceae8484.13093305.png', 'Test mail from inymart technical team', 'ajith', 'Male', 'Self - Employed', '2008-12-08', '22', 'A Positive', 'HSC', '', '', 'ajithdeveloper03@gmail.com', '56432456332', 'Tennur high road', 'trichy', 'Tamil Nadu', 'India', '620017', 'uploads/68a2b5ceaebb18.72820613.png', 'uploads/68a2b5ceaee879.40761377.png', '336542753276634'),
(477, 'ORD20250818', 'Masters In Digital Marketing', 'Morning', '120 Days', 'uploads/68a2b78973ff02.61803227.png', 'Test mail from inymart technical team', 'ajith', 'Male', 'Self - Employed', '2008-12-18', '22', 'AB Negative', 'HSC', '', '', 'ajithdeveloper03@gmail.com', '6583564442', 'Tennur high road', 'trichy', 'Tamil Nadu', 'India', '620017', 'uploads/68a2b789742e91.95382206.png', 'uploads/68a2b789744960.24448309.png', '336542753276634'),
(478, 'ORD20250819', 'Masters In Digital Marketing', 'Afternoon', '120 Days', 'uploads/68a479eeac56d0.75097965.jpg', 'Swathi S R ', 'Sankar ', 'Female', 'Student', '2003-08-05', '22', 'A1 Positive', 'Undergraduate', 'Commerce ', 'Cauvery college for women (Autonomous)', 'swathisankarr055@gmail.com', '8072656751', 'New street, Valuthiyur, Aathikudi ', 'Tiruchirappalli', 'Tamil Nadu', 'India', '621702', 'uploads/68a479eeaca970.85457885.jpg', 'uploads/68a479eeacfcd4.53041144.jpg', '891424355492'),
(479, 'ORD20250819', 'Masters In Digital Marketing', 'Afternoon', '120 Days', 'uploads/68a47b48903901.10493584.jpg', 'Swathi S R ', 'Sankar k', 'Female', 'Student', '2003-08-05', '22', 'A1 Positive', 'Undergraduate', 'Commerce ', 'Cauvery college for women (Autonomous)', 'swathisankarr055@gmail.com', '8072656751', 'New street, Valuthiyur, Aathikudi ', 'Tiruchirappalli', 'Tamil Nadu', 'India', '621702', 'uploads/68a47b48907198.07996510.jpg', 'uploads/68a47b4890af89.48327170.jpg', '891424355492'),
(480, 'ORD20250819', 'Masters In Digital Marketing', 'Evening', 'Duration', 'uploads/68a4a0cf31ca51.92093140.jpg', 'R.Dharanidharan', 'Rengasamy.p', 'Male', 'Working', '2004-03-10', '21', 'O Positive', 'Undergraduate', 'Commerce ', 'Bishop hever college, (Bharathidasan University)', '103dharanidharan@gmail.com', '7358880703', '64/2 south vandikara street woraiyur', 'Trichy', 'Select Country First', 'India', '620003', 'uploads/68a4a0cf3216a5.45736773.jpg', 'uploads/68a4a0cf324265.65793661.jpg', '694040392240'),
(481, 'ORD20250819', 'Masters In Digital Marketing', 'Afternoon', 'Duration', 'uploads/68a4a6df959a80.19087781.jpg', 'C.Abi', 'N.Chandrasekaran', 'Female', 'Student', '2005-06-02', '20', 'A Positive', 'Undergraduate', 'Commerce ', 'Meenakshi Chandrasekaran arts and science college ', 'Shaabi940@gmail.com', '7639398211', '115/3 samiyappa nagar, thiruthuraipoondi ', 'Thiruvarur district ', 'Select Country First', 'India', '614713', 'uploads/68a4a6df973901.90309693.jpg', 'uploads/68a4a6df984103.70352719.jpg', '6049 5401 8283 '),
(482, 'ORD20250819', 'Masters In Digital Marketing', 'Afternoon', 'Duration', 'uploads/68a4a6f7397229.38044622.jpg', 'C.Abi', 'N.Chandrasekaran', 'Female', 'Student', '2005-06-02', '20', 'A Positive', 'Undergraduate', 'Commerce ', 'Meenakshi Chandrasekaran arts and science college ', 'Shaabi940@gmail.com', '7639398211', '115/3 samiyappa nagar, thiruthuraipoondi ', 'Thiruvarur district ', 'Select Country First', 'India', '614713', 'uploads/68a4a6f73abb03.50549560.jpg', 'uploads/68a4a6f73b9a72.28296650.jpg', '6049 5401 8283 '),
(483, 'ORD20250825', 'Masters In Digital Marketing', 'Afternoon', '120 Days', 'uploads/68ac3f72990023.53412735.jpg', 'Vithya', 'Thangaraj', 'Female', 'Student', '2001-02-28', '24', 'O Positive', 'Undergraduate', '', 'Indra Gandhi college, Trichy', 'vithyamohanraj2001@gmail.com', '8438787930', 'Mysore ', 'Mysore', 'Karnataka', 'India', '570016', 'uploads/68ac3f72994998.10335348.jpg', 'uploads/68ac3f72997203.51636942.jpg', '699264881160'),
(484, 'ORD20250825', 'Masters In Digital Marketing', 'Afternoon', '120 Days', 'uploads/68ac3ffa0cb600.97434020.jpg', 'Vithya ', 'Thangaraj ', 'Female', 'Student', '2001-02-28', '24', 'O Positive', 'Undergraduate', '', 'Indra Gandhi college, Trichy ', 'vithyamohanraj2001@gmail.com', '8438787930', 'Mysore ', 'Mysore ', 'Tamil Nadu', 'India', '570016', 'uploads/68ac3ffa0ce5b9.39579951.jpg', 'uploads/68ac3ffa0d1240.06158473.jpg', '699264881160'),
(485, 'ORD20250825', 'Masters In Digital Marketing', 'Afternoon', '120 Days', 'uploads/68ac40db991614.07097606.jpg', 'Vithya ', 'Thangaraj ', 'Female', 'Student', '2001-02-28', '24', 'O Positive', 'Undergraduate', '', 'Indra Gandhi college, Trichy', 'vithyamohanraj2001@gmail.com', '8438787930', 'Pugalur', 'Karur', 'Karnataka', 'India', '639113', 'uploads/68ac40db994e19.35892772.jpg', 'uploads/68ac40db997d46.66322890.jpg', '699264881160'),
(486, 'INYM-202509', 'Workshop', 'Morning Batch', '15 days', '/home/u508480125/domains/inymartacademy.com/public_html/new/api/Uploads/68b6725db405a2.57910648.png', 'Test mail from inymart technical team', 'dsfsd', 'Male', 'dssf', '2025-09-20', '33', 'B-', 'Master\\\'s', '', 'ssdfds', 'ajithdeveloper03@gmail.com', '6382759455', 'dsfsd', 'Kangra', 'Himachal Pradesh', 'India', '620017', '/home/u508480125/domains/inymartacademy.com/public_html/new/api/Uploads/68b6725db42bb5.57979893.png', '/home/u508480125/domains/inymartacademy.com/public_html/new/api/Uploads/68b6725db44937.79825253.png', '123456789098');
INSERT INTO `stud_form` (`id`, `studentid`, `course`, `batch`, `duration`, `image`, `name`, `fname`, `gender`, `occupation`, `date`, `age`, `blood`, `qualification`, `specify`, `ucs`, `mail`, `number`, `address`, `dis`, `state`, `country`, `pincode`, `sign`, `aadhar`, `aadharno`) VALUES
(487, 'INYM-202509', 'Workshop', 'Morning Batch', '15 days', '/home/u508480125/domains/inymartacademy.com/public_html/new/api/Uploads/68b672625f4366.62050255.png', 'Test mail from inymart technical team', 'dsfsd', 'Male', 'dssf', '2025-09-20', '33', 'B-', 'Master\\\'s', '', 'ssdfds', 'ajithdeveloper03@gmail.com', '6382759455', 'dsfsd', 'Kangra', 'Himachal Pradesh', 'India', '620017', '/home/u508480125/domains/inymartacademy.com/public_html/new/api/Uploads/68b672625f7e81.17660161.png', '/home/u508480125/domains/inymartacademy.com/public_html/new/api/Uploads/68b672625fa850.28189427.png', '123456789098'),
(488, 'INYM-202509', 'Masters in Digital Marketing', 'Morning Batch', '120 days', '/home/u508480125/domains/inymartacademy.com/public_html/new/api/Uploads/68b676f0422364.95499342.png', 'Test mail from inymart technical team', 'ajith', 'Male', 'asdd', '2025-09-25', '21', 'B-', 'Other', 'xcz', 'zxczx', 'ajithdeveloper03@gmail.com', '6382759455', 'sadadasd', 'Senapati', 'Manipur', 'India', '620017', '/home/u508480125/domains/inymartacademy.com/public_html/new/api/Uploads/68b676f0424832.35249541.png', '/home/u508480125/domains/inymartacademy.com/public_html/new/api/Uploads/68b676f0426a28.65295099.png', '123456789098'),
(489, 'INYM-202509', 'Masters in Digital Marketing', 'Morning Batch', '120 days', '/home/u508480125/domains/inymartacademy.com/public_html/new/api/Uploads/68b67b5c3e0914.15736109.jpg', 'Test mail from inymart technical team', 'dsfsd', 'Male', 'ssdfsdf', '2025-09-25', '23', 'AB-', 'Other', 'vxcxc', 'zxczx', 'ajithdeveloper03@gmail.com', '6382759455', 'dfsddfsd', 'Damoh', 'Madhya Pradesh', 'India', '620017', '/home/u508480125/domains/inymartacademy.com/public_html/new/api/Uploads/68b67b5c3e55d9.54964170.jpg', '/home/u508480125/domains/inymartacademy.com/public_html/new/api/Uploads/68b67b5c3ea694.90988660.jpg', '123456789098'),
(490, 'INYM-202509', 'Masters in Digital Marketing', 'Afternoon Batch', '120 days', '/home/u508480125/domains/inymartacademy.com/public_html/api/Uploads/68b6e515eff7d8.25817408.png', 'Test mail from inymart technical team', 'ajith', 'Male', 'developer', '2025-09-01', '87', 'B+', 'High School', '', 'xcz', 'admin@inymart.in', '6382759455', 'nmmcb', 'Ariyalur', 'Tamil Nadu', 'India', '620017', '/home/u508480125/domains/inymartacademy.com/public_html/api/Uploads/68b6e515f04247.57392934.png', '/home/u508480125/domains/inymartacademy.com/public_html/api/Uploads/68b6e515f07831.79226568.png', '123456789098');

-- --------------------------------------------------------

--
-- Table structure for table `stud_reg`
--

CREATE TABLE `stud_reg` (
  `S_Id` int(11) NOT NULL,
  `Course` varchar(250) NOT NULL,
  `Batch` varchar(150) NOT NULL,
  `Duration` varchar(250) NOT NULL,
  `Name` varchar(150) NOT NULL,
  `Fname` varchar(250) NOT NULL,
  `Gender` varchar(150) NOT NULL,
  `DOB` date NOT NULL,
  `Age` varchar(150) NOT NULL,
  `Blood_Group` varchar(250) NOT NULL,
  `qualification` varchar(250) NOT NULL,
  `Quali_Spfy` varchar(250) NOT NULL,
  `UCS` varchar(250) NOT NULL,
  `Add_Quali` varchar(250) NOT NULL,
  `Phone_No` varchar(250) NOT NULL,
  `Email` varchar(250) NOT NULL,
  `Address` varchar(250) NOT NULL,
  `Pincode` varchar(250) NOT NULL,
  `District` varchar(250) NOT NULL,
  `Cmpy_Name` varchar(250) NOT NULL,
  `Sector` varchar(250) NOT NULL,
  `Experience` varchar(250) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=latin1 COLLATE=latin1_swedish_ci;

--
-- Dumping data for table `stud_reg`
--

INSERT INTO `stud_reg` (`S_Id`, `Course`, `Batch`, `Duration`, `Name`, `Fname`, `Gender`, `DOB`, `Age`, `Blood_Group`, `qualification`, `Quali_Spfy`, `UCS`, `Add_Quali`, `Phone_No`, `Email`, `Address`, `Pincode`, `District`, `Cmpy_Name`, `Sector`, `Experience`) VALUES
(18, 'fhdjh', '4', '7-Months', 'banu', 'raj', 'Female', '2020-09-03', '23', 'o', 'Diploma', 'meq', 'src', 'cs', '677564653423', 'valli@gmail.com', 'fbdhjhd', '765476', 'trichy', 'fgjh', 'ghthjk', '7'),
(19, 'fhdjh', '5', '7-Days', 'meena', 'raj', 'Female', '2020-09-01', '23', 'o', 'Diploma', 'meq', 'ig', 'cs', '677564653423', 'kavi@gmail.com', 'fbdhjhd', '765476', 'trichy', 'fgjh', 'bfgjkjk', '7'),
(20, 'cs', '7', '8', 'valli', 'raj', 'female', '2020-10-15', '45', 'o', 'msc', 'cs', 'src', 'tally', '6789765432', 'valli@gmail.com', 'trichy', '657894', 'trichy', '', '', '');

-- --------------------------------------------------------

--
-- Table structure for table `sunrise_submissions`
--

CREATE TABLE `sunrise_submissions` (
  `id` int(11) NOT NULL,
  `name` varchar(255) NOT NULL,
  `location` varchar(255) DEFAULT NULL,
  `mobile` varchar(20) NOT NULL,
  `email` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `user_id` int(11) NOT NULL,
  `fname` varchar(200) NOT NULL,
  `lname` varchar(200) NOT NULL,
  `dob` varchar(200) NOT NULL,
  `mobile` varchar(200) NOT NULL,
  `email` varchar(200) NOT NULL,
  `location` varchar(1000) NOT NULL,
  `college` varchar(500) NOT NULL,
  `department` varchar(500) NOT NULL,
  `password` varchar(500) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`user_id`, `fname`, `lname`, `dob`, `mobile`, `email`, `location`, `college`, `department`, `password`) VALUES
(8, 'ajith', 'ajith', '19-07-2003', '3246457', '456@gmail.com', 'gihg', 'gh', 'g', '$2y$10$n34SPPqJ1lUZEbP4nS3K2OOoBsLTRQdQAoTLBKb8rpb.yuC80DzWu'),
(10, 'ajith', 'ajith', '19-07-2003', '1231231232', '678@gmail.com', 'trichy', 'dfgdg', 'dfgfd', '$2y$10$7av7GX.HerWqv78B9Qk7He4g5fX4M8.mkKQa7KpKO7c7r0SccVhse'),
(15, 'Deen', 'J', '09-10-2002', '06379771421', 'jdeenmohamed08@gmail.com', 'Trichy', 'Jmc', 'B. Com', '$2y$10$bwKsNw/pf6LV/0BiLdJyJOvuljdwA1QtLTvYPCy.q5oDzLZjqai5S'),
(17, 'Meera', 'Sampath', '09.5.2009', '9384346564', 'meerasampath1803@gmail.com', 'Tiruchirappalli,Tamil Nadu', 'Holy Cross', 'BBA', '123'),
(18, 'Aruna', 'Sss', '56.7.9', '58231947', 'meerasampathkumar@outlook.com', 'Tiruchirappalli,Tamil Nadu', 'holy cross', 'BBA', '$2y$10$e.jXMeO0EJRu5Ht7EbgcYehYxMLmVGEkZJo0i0uY1BmuDuWeR66By'),
(19, 'Sathya', 'Priya', '09.02.2003', '9965413492', 'sathyap0810@gmail.com', 'Trichy', 'Cauvery College', 'Commerce', '$2y$10$WTvoNsQjrPErVuR76okDMeOC93U.ibmBPuSBPgVwWnkaKJ1s8Zps2'),
(20, 'Meera', 'inymart', '09.02.2003', '08438965548', 'meerainymart45@gmail.com', 'Trichy', 'Cauvery College', 'Commerce', '$2y$10$Zcmxo62FjR9LZIUBv7oOZ.3jnuOYGeQjrbC0lPRSwZNt1Unj9udMe'),
(21, 'ajith', 'ajith', '19-07-2003', '1234567890', '567@gmail.com', 'trichy', 'bca', 'fca', '$2y$10$uDOtwLwNKbraE7H/DXqzAeWqijfeb48BlzYvdo/iyToKEk7Fqrl8W'),
(22, 'B. Mohamed', 'Royaz', '02/11/2004', '9952788864', 'mohamedriyaz02112004@gmail.com', 'Trichy', 'Jamal Mohamed autonomous college', 'BBA', '$2y$10$uTVBs8UMrSh.ClVMf7LfvenNu8uHRG/0p3v0szEom6MleR983Etom'),
(23, 'N.abdul', 'Azees', '31032004', '9597889009', 'abdulazeescr4@gmail.com', 'Koothanallur', 'Jamal Mohamed college', 'B.com', '$2y$10$dFFjfhh8A.a00idhjku8zOwqfJxw1QHda5DfGdxAEbJqgGNB9CJWm'),
(24, 'Kishore', 'S', '16/09/2005', '7598971054', 'samkishore16@gmail.com', 'Musiri', 'Selvam art\'s and science college', 'Computer science', '$2y$10$z9xwDIS503qQ4/Jy236qOu2kxposBdKF9ou8au3fQXisPCpxoLpy2'),
(25, 'Naveen', 'C', '2004/10/17', '6383238089', 'naveenspidey49@gmail.com', 'Musiri', 'Kongunadu College of Engineering and Technology', 'Electronics and communication engineering', '$2y$10$gnE5m/jHXo49eNP4SNxFOOql16t5oE.yDCPTUwJI7QZqDXcTw4t5G'),
(26, 'Vimal', 'Raj', '06/06/2005', '8015201003', 'vimalprithivi16@gmail.com', 'Musiri', 'Jamal Mohammad College Trichy', 'BA History', '$2y$10$6GAdgbNT/rO1BnYpwPKWnOudimPoK0261fxW6XRnkFoMjaxVZ9vLq'),
(27, 'Mohammed Absar', 'S', '01/12/2004', '6369820643', 'mohammed3absar@gmail.com', 'Trichy', 'Jamal Mohamed College', 'B. Com', '$2y$10$ha0qAypIYDt0CyVdjiIJweMyEvD.AaUIvNyVf.LMNOnmWHsqDhWJG'),
(28, 'Bhuvaneswari', 'Padmanaban', '02.02.2002', '9842999887', 'buvanipaddu@gmail.com', 'trichy', 'National college', 'msc.computer science', '$2y$10$AGKBK6QkBgDBFzI.5X8iv.tr5JWEpvtBva9KXmhZAMSJNarCi6hIK'),
(31, 'Mohamed Suhaib Kazura M.I.F', 'Kazura', '25/07/2003', '8870942507', 'mhdsuhaib25@gmail.com', 'Trichy', 'Jamal Mohamed College', 'BBA', '$2y$10$xLcGqHbHTnFiMT30YMxmleAjOSVP5UbDB1E.zsb81JiaKNpLKZem2'),
(32, 'Mohamed', 'Kasim', '09.06.2005', '6382344002', 'mohamedkasim2005trichy@gmail.com', 'Trichy', 'Jamal mohamed Collage', 'BBA', '$2y$10$/H67wL5t2kVLfeAjJQLTNeJal6OiVvOcszSSePAevpIQwKosKBBUi'),
(33, 'Sheik Fayaz', 'Mohamed', '28.03.2005', '9789130459', 'sheikfayazmohamed@gmail.com', 'Trichy', 'Jamal mohamed college', 'BBA', '$2y$10$Wz2DYvtiQv/BPE74jqT8WOtmCOPOH0auoRo8zQkpnRzXiZqKht1n2'),
(34, 'MOHAMMED', 'ASIK', '11.04.2004', '6385642292', 'ashikmohamed5846@gmail.com', 'Musiri', 'JAMAL MOHAMED COLLEGE', 'BBA', '$2y$10$rIvy4W6qmX6/CAEuZ40lyORH5PJR.0M16BcSCVis4zbZKsjLiSzDy'),
(35, 'Mohamed', 'Suhail', '12/12/2004', '7358202101', 'suhailmohamed01500@gmail.com', 'Mahalakshmi nagar, trichy', 'Jamal Mohamed College', 'BBA', '$2y$10$l2h5qd6qnVMJsLY5U/bcLOkA27W1vKBXhFuGZRWlDME1U9ejPIGTm'),
(36, 'Gayathri', 'M', '15/06/1989', '9677732238', 'gayathri.nptc@gmail.com', 'Ramanathapuram District', 'Nachimuthu Polytechnic College, Pollachi', 'Diploma in Computer Networking', '$2y$10$y1whSlu.4JjauGQpYXSnme.TAA0tH3Rg4reoCbyAKgNNPCdOax5Na'),
(37, 'ajith', 'ajith', '19-07-2003', '564444', 'qwe@gmail.com', 'dfsdf', 'dfgfdg', 'fdg', '$2y$10$ptjglXTVsF9FIikq.bQzk.ey5nmRpGEUa/i13nem2gufa/DZZqslK'),
(38, 'ajith', 'ajith', '19-07-2003', '64534354', '098@gmail.com', 'trichy', 'dfgfdg', 'fdg', '$2y$10$mT1a.qABQYsJQxqQZ6GQOeLtMJ2jZuHf3j5GS4Czv7UCOiLt4mbua');

-- --------------------------------------------------------

--
-- Table structure for table `user_answers`
--

CREATE TABLE `user_answers` (
  `answer_id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `question_id` int(11) NOT NULL,
  `selected_option_id` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `user_scores`
--

CREATE TABLE `user_scores` (
  `score_id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `score` int(11) NOT NULL,
  `submitted_at` timestamp NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Indexes for dumped tables
--

--
-- Indexes for table `contact_submissions`
--
ALTER TABLE `contact_submissions`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `country`
--
ALTER TABLE `country`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `idx_countries_name` (`name`),
  ADD UNIQUE KEY `idx_countries_code3l` (`code3l`),
  ADD UNIQUE KEY `idx_countries_code2l` (`code2l`);

--
-- Indexes for table `country_db`
--
ALTER TABLE `country_db`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `country_name`
--
ALTER TABLE `country_name`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `UNIQUE_code2l_language` (`code2l`,`language`),
  ADD KEY `fk_country_name__country_idx` (`code2l`),
  ADD KEY `fk_country_name_country_idx` (`country_id`);

--
-- Indexes for table `country_region`
--
ALTER TABLE `country_region`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `country_id` (`country_id`,`region_id`),
  ADD KEY `fk_country_region__region_idx` (`region_id`);

--
-- Indexes for table `demo_submissions`
--
ALTER TABLE `demo_submissions`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `options`
--
ALTER TABLE `options`
  ADD PRIMARY KEY (`option_id`),
  ADD KEY `question_id` (`question_id`);

--
-- Indexes for table `questions`
--
ALTER TABLE `questions`
  ADD PRIMARY KEY (`question_id`);

--
-- Indexes for table `quiz_attempts`
--
ALTER TABLE `quiz_attempts`
  ADD PRIMARY KEY (`attempt_id`),
  ADD UNIQUE KEY `user_quiz_unique` (`user_id`,`quiz_id`);

--
-- Indexes for table `quiz_results`
--
ALTER TABLE `quiz_results`
  ADD PRIMARY KEY (`result_id`),
  ADD KEY `user_id` (`user_id`);

--
-- Indexes for table `region`
--
ALTER TABLE `region`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `reports`
--
ALTER TABLE `reports`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `samp_app`
--
ALTER TABLE `samp_app`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `stud`
--
ALTER TABLE `stud`
  ADD PRIMARY KEY (`sid`);

--
-- Indexes for table `stud_form`
--
ALTER TABLE `stud_form`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `stud_reg`
--
ALTER TABLE `stud_reg`
  ADD PRIMARY KEY (`S_Id`);

--
-- Indexes for table `sunrise_submissions`
--
ALTER TABLE `sunrise_submissions`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`user_id`);

--
-- Indexes for table `user_answers`
--
ALTER TABLE `user_answers`
  ADD PRIMARY KEY (`answer_id`),
  ADD KEY `user_id` (`user_id`),
  ADD KEY `question_id` (`question_id`),
  ADD KEY `selected_option_id` (`selected_option_id`);

--
-- Indexes for table `user_scores`
--
ALTER TABLE `user_scores`
  ADD PRIMARY KEY (`score_id`),
  ADD KEY `user_id` (`user_id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `contact_submissions`
--
ALTER TABLE `contact_submissions`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `country`
--
ALTER TABLE `country`
  MODIFY `id` int(11) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=251;

--
-- AUTO_INCREMENT for table `country_db`
--
ALTER TABLE `country_db`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=253;

--
-- AUTO_INCREMENT for table `country_name`
--
ALTER TABLE `country_name`
  MODIFY `id` int(11) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=1394;

--
-- AUTO_INCREMENT for table `country_region`
--
ALTER TABLE `country_region`
  MODIFY `id` int(11) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=260;

--
-- AUTO_INCREMENT for table `demo_submissions`
--
ALTER TABLE `demo_submissions`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `options`
--
ALTER TABLE `options`
  MODIFY `option_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=133;

--
-- AUTO_INCREMENT for table `questions`
--
ALTER TABLE `questions`
  MODIFY `question_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=61;

--
-- AUTO_INCREMENT for table `quiz_attempts`
--
ALTER TABLE `quiz_attempts`
  MODIFY `attempt_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `quiz_results`
--
ALTER TABLE `quiz_results`
  MODIFY `result_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=11;

--
-- AUTO_INCREMENT for table `region`
--
ALTER TABLE `region`
  MODIFY `id` int(11) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT for table `reports`
--
ALTER TABLE `reports`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `samp_app`
--
ALTER TABLE `samp_app`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=66;

--
-- AUTO_INCREMENT for table `stud`
--
ALTER TABLE `stud`
  MODIFY `sid` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `stud_form`
--
ALTER TABLE `stud_form`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=491;

--
-- AUTO_INCREMENT for table `stud_reg`
--
ALTER TABLE `stud_reg`
  MODIFY `S_Id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=21;

--
-- AUTO_INCREMENT for table `sunrise_submissions`
--
ALTER TABLE `sunrise_submissions`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `user_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=39;

--
-- AUTO_INCREMENT for table `user_answers`
--
ALTER TABLE `user_answers`
  MODIFY `answer_id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `user_scores`
--
ALTER TABLE `user_scores`
  MODIFY `score_id` int(11) NOT NULL AUTO_INCREMENT;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `country_name`
--
ALTER TABLE `country_name`
  ADD CONSTRAINT `fk_country_name__country` FOREIGN KEY (`country_id`) REFERENCES `country` (`id`) ON DELETE NO ACTION ON UPDATE NO ACTION;

--
-- Constraints for table `country_region`
--
ALTER TABLE `country_region`
  ADD CONSTRAINT `fk_country_region__country` FOREIGN KEY (`country_id`) REFERENCES `country` (`id`) ON DELETE NO ACTION ON UPDATE NO ACTION,
  ADD CONSTRAINT `fk_country_region__region` FOREIGN KEY (`region_id`) REFERENCES `region` (`id`) ON DELETE NO ACTION ON UPDATE NO ACTION;

--
-- Constraints for table `options`
--
ALTER TABLE `options`
  ADD CONSTRAINT `options_ibfk_1` FOREIGN KEY (`question_id`) REFERENCES `questions` (`question_id`);

--
-- Constraints for table `quiz_results`
--
ALTER TABLE `quiz_results`
  ADD CONSTRAINT `quiz_results_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`);

--
-- Constraints for table `user_answers`
--
ALTER TABLE `user_answers`
  ADD CONSTRAINT `user_answers_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`) ON DELETE CASCADE,
  ADD CONSTRAINT `user_answers_ibfk_2` FOREIGN KEY (`question_id`) REFERENCES `questions` (`question_id`) ON DELETE CASCADE,
  ADD CONSTRAINT `user_answers_ibfk_3` FOREIGN KEY (`selected_option_id`) REFERENCES `options` (`option_id`) ON DELETE CASCADE;

--
-- Constraints for table `user_scores`
--
ALTER TABLE `user_scores`
  ADD CONSTRAINT `user_scores_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
