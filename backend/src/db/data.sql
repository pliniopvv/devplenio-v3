-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: localhost:3306
-- Tempo de geração: 18/12/2023 às 22:03
-- Versão do servidor: 5.7.44-log-cll-lve
-- Versão do PHP: 8.1.25

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Banco de dados: `devpleniocom_db01`
--

-- --------------------------------------------------------

--
-- Estrutura para tabela `portfolio`
--

CREATE TABLE `portfolio` (
  `id` int(11) NOT NULL,
  `nome` varchar(255) NOT NULL,
  `site` varchar(255) NOT NULL,
  `descricao` varchar(255) NOT NULL,
  `imagem` varchar(255) NOT NULL,
  `create_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `update_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

--
-- Despejando dados para a tabela `portfolio`
--

INSERT INTO `portfolio` (`id`, `nome`, `site`, `descricao`, `imagem`, `create_at`, `update_at`) VALUES
(1, 'GerOfícios', 'DESKTOP', 'Sistema feito em Java/Swing para emissão de ofícios para o escritório em que trabalhava.', '1654377264555-GerOficios-principal.png', '2022-06-04 18:14:24', '2022-06-04 18:14:24'),
(2, 'PvvInmet', 'DESKTOP', 'Sistema para download de informações meteorológicas das estações automáticas do INMET.', '1654377319530-pvvinmet-principal.PNG', '2022-06-04 18:15:19', '2022-06-04 18:15:19'),
(3, 'QseCapa', 'DESKTOP', 'Sistema desenvolvido para a confecção de capas para relatórios do escritório QSE Consultoria.', '1654377449405-QseCapa-aparencia.PNG', '2022-06-04 18:17:29', '2022-06-04 18:17:29'),
(4, 'PagTrativa', 'DESKTOP', 'Ao ter a oportunidade de trabalhar como Analista de Atendimento do PagSeguro, a rotina se baseava em analisar as dificuldades em solucionar os problemas dos Operadores de Atendimento com o material fornecido e locupletar as lacunas do material afim de concluir o atendimento iniciado. Esta rotina exigia a emissao de uma grande quantidade de disparos de e-mails com informac¸oes e solicitações para dar continuidade ao atendimento afim de poder cumprir com o tempo informado ao cliente na ponta. Para a realização desta tarefa foi desenvolvido o sistema abaixo em Python, afim de realizar a rotina de maneira mais agil.', '1702947341380-pagtrativa.png', '2023-12-18 21:55:41', '2023-12-18 21:55:41');

--
-- Índices para tabelas despejadas
--

--
-- Índices de tabela `portfolio`
--
ALTER TABLE `portfolio`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT para tabelas despejadas
--

--
-- AUTO_INCREMENT de tabela `portfolio`
--
ALTER TABLE `portfolio`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;