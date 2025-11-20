/*M!999999\- enable the sandbox mode */ 
-- MariaDB dump 10.19-11.8.3-MariaDB, for Win64 (AMD64)
--
-- Host: localhost    Database: ifn_pi
-- ------------------------------------------------------
-- Server version	11.8.3-MariaDB

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*M!100616 SET @OLD_NOTE_VERBOSITY=@@NOTE_VERBOSITY, NOTE_VERBOSITY=0 */;

--
-- Table structure for table `auditoria`
--

DROP TABLE IF EXISTS `auditoria`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `auditoria` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `tabla` varchar(50) DEFAULT NULL,
  `accion` enum('INSERT','UPDATE','DELETE') DEFAULT NULL,
  `registro_id` int(11) DEFAULT NULL,
  `usuario` varchar(100) DEFAULT NULL,
  `fecha` datetime DEFAULT current_timestamp(),
  `descripcion` text DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `auditoria`
--

LOCK TABLES `auditoria` WRITE;
/*!40000 ALTER TABLE `auditoria` DISABLE KEYS */;
set autocommit=0;
INSERT INTO `auditoria` VALUES
(1,'usuarios','INSERT',1,'wavila@gmail.com','2025-11-09 20:22:58','Nuevo usuario creado'),
(2,'usuarios','INSERT',2,'ehd2@gmail.com','2025-11-09 20:38:21','Nuevo usuario creado'),
(3,'usuarios','INSERT',3,'ehd1@gmail.com','2025-11-09 20:56:27','Nuevo usuario creado');
/*!40000 ALTER TABLE `auditoria` ENABLE KEYS */;
UNLOCK TABLES;
commit;

--
-- Table structure for table `brigadas`
--

DROP TABLE IF EXISTS `brigadas`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `brigadas` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `codigo` varchar(20) NOT NULL,
  `fecha_creacion` datetime DEFAULT current_timestamp(),
  `fecha_finalizacion` date NOT NULL,
  `estado` enum('activa','finalizada') DEFAULT 'activa',
  PRIMARY KEY (`id`),
  UNIQUE KEY `codigo` (`codigo`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `brigadas`
--

LOCK TABLES `brigadas` WRITE;
/*!40000 ALTER TABLE `brigadas` DISABLE KEYS */;
set autocommit=0;
/*!40000 ALTER TABLE `brigadas` ENABLE KEYS */;
UNLOCK TABLES;
commit;
/*!50003 SET @saved_cs_client      = @@character_set_client */ ;
/*!50003 SET @saved_cs_results     = @@character_set_results */ ;
/*!50003 SET @saved_col_connection = @@collation_connection */ ;
/*!50003 SET character_set_client  = utf8mb4 */ ;
/*!50003 SET character_set_results = utf8mb4 */ ;
/*!50003 SET collation_connection  = utf8mb4_uca1400_ai_ci */ ;
/*!50003 SET @saved_sql_mode       = @@sql_mode */ ;
/*!50003 SET sql_mode              = 'STRICT_TRANS_TABLES,ERROR_FOR_DIVISION_BY_ZERO,NO_AUTO_CREATE_USER,NO_ENGINE_SUBSTITUTION' */ ;
DELIMITER ;;
/*!50003 CREATE*/ /*!50017 DEFINER=`root`@`localhost`*/ /*!50003 TRIGGER before_insert_brigadas
BEFORE INSERT ON brigadas
FOR EACH ROW
BEGIN
  
  IF NEW.codigo IS NULL OR NEW.codigo = '' THEN
    SET NEW.codigo = CONCAT('BRG-', DATE_FORMAT(NOW(), '%Y%m%d%H%i%s'));
  END IF;
END */;;
DELIMITER ;
/*!50003 SET sql_mode              = @saved_sql_mode */ ;
/*!50003 SET character_set_client  = @saved_cs_client */ ;
/*!50003 SET character_set_results = @saved_cs_results */ ;
/*!50003 SET collation_connection  = @saved_col_connection */ ;
/*!50003 SET @saved_cs_client      = @@character_set_client */ ;
/*!50003 SET @saved_cs_results     = @@character_set_results */ ;
/*!50003 SET @saved_col_connection = @@collation_connection */ ;
/*!50003 SET character_set_client  = utf8mb4 */ ;
/*!50003 SET character_set_results = utf8mb4 */ ;
/*!50003 SET collation_connection  = utf8mb4_uca1400_ai_ci */ ;
/*!50003 SET @saved_sql_mode       = @@sql_mode */ ;
/*!50003 SET sql_mode              = 'STRICT_TRANS_TABLES,ERROR_FOR_DIVISION_BY_ZERO,NO_AUTO_CREATE_USER,NO_ENGINE_SUBSTITUTION' */ ;
DELIMITER ;;
/*!50003 CREATE*/ /*!50017 DEFINER=`root`@`localhost`*/ /*!50003 TRIGGER before_update_brigadas
BEFORE UPDATE ON brigadas
FOR EACH ROW
BEGIN
  
  IF NEW.fecha_finalizacion IS NOT NULL AND OLD.fecha_finalizacion IS NULL THEN
    SET NEW.estado = 'finalizada';
  END IF;
END */;;
DELIMITER ;
/*!50003 SET sql_mode              = @saved_sql_mode */ ;
/*!50003 SET character_set_client  = @saved_cs_client */ ;
/*!50003 SET character_set_results = @saved_cs_results */ ;
/*!50003 SET collation_connection  = @saved_col_connection */ ;

--
-- Table structure for table `cobertura`
--

DROP TABLE IF EXISTS `cobertura`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `cobertura` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `subparcela_id` int(11) NOT NULL,
  `codigo` varchar(10) NOT NULL,
  `porcentaje` decimal(5,2) NOT NULL CHECK (`porcentaje` >= 0 and `porcentaje` <= 100),
  `tipo_cobertura` varchar(100) NOT NULL,
  `fecha_registro` datetime DEFAULT current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `codigo` (`codigo`),
  KEY `subparcela_id` (`subparcela_id`),
  CONSTRAINT `cobertura_ibfk_1` FOREIGN KEY (`subparcela_id`) REFERENCES `subparcela` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `cobertura`
--

LOCK TABLES `cobertura` WRITE;
/*!40000 ALTER TABLE `cobertura` DISABLE KEYS */;
set autocommit=0;
/*!40000 ALTER TABLE `cobertura` ENABLE KEYS */;
UNLOCK TABLES;
commit;
/*!50003 SET @saved_cs_client      = @@character_set_client */ ;
/*!50003 SET @saved_cs_results     = @@character_set_results */ ;
/*!50003 SET @saved_col_connection = @@collation_connection */ ;
/*!50003 SET character_set_client  = utf8mb4 */ ;
/*!50003 SET character_set_results = utf8mb4 */ ;
/*!50003 SET collation_connection  = utf8mb4_uca1400_ai_ci */ ;
/*!50003 SET @saved_sql_mode       = @@sql_mode */ ;
/*!50003 SET sql_mode              = 'STRICT_TRANS_TABLES,ERROR_FOR_DIVISION_BY_ZERO,NO_AUTO_CREATE_USER,NO_ENGINE_SUBSTITUTION' */ ;
DELIMITER ;;
/*!50003 CREATE*/ /*!50017 DEFINER=`root`@`localhost`*/ /*!50003 TRIGGER before_insert_cobertura
BEFORE INSERT ON cobertura
FOR EACH ROW
BEGIN
  
  IF NEW.porcentaje < 0 OR NEW.porcentaje > 100 THEN
    SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'El porcentaje debe estar entre 0 y 100';
  END IF;
END */;;
DELIMITER ;
/*!50003 SET sql_mode              = @saved_sql_mode */ ;
/*!50003 SET character_set_client  = @saved_cs_client */ ;
/*!50003 SET character_set_results = @saved_cs_results */ ;
/*!50003 SET collation_connection  = @saved_col_connection */ ;

--
-- Table structure for table `conglomerado`
--

DROP TABLE IF EXISTS `conglomerado`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `conglomerado` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `codigo` varchar(10) DEFAULT NULL,
  `departamento_id` int(11) DEFAULT NULL,
  `municipio_id` int(11) DEFAULT NULL,
  `latitud` decimal(10,6) NOT NULL,
  `longitud` decimal(10,6) NOT NULL,
  `altitud` decimal(8,2) DEFAULT NULL,
  `fecha_creacion` datetime DEFAULT current_timestamp(),
  `fecha_aprobacion` datetime DEFAULT NULL,
  `estado` enum('pendiente','aprobado','rechazado') DEFAULT 'pendiente',
  PRIMARY KEY (`id`),
  UNIQUE KEY `codigo` (`codigo`),
  KEY `fk_conglomerado_departamento` (`departamento_id`),
  KEY `fk_conglomerado_municipio` (`municipio_id`),
  CONSTRAINT `fk_conglomerado_departamento` FOREIGN KEY (`departamento_id`) REFERENCES `departamento` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_conglomerado_municipio` FOREIGN KEY (`municipio_id`) REFERENCES `municipio` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `conglomerado`
--

LOCK TABLES `conglomerado` WRITE;
/*!40000 ALTER TABLE `conglomerado` DISABLE KEYS */;
set autocommit=0;
/*!40000 ALTER TABLE `conglomerado` ENABLE KEYS */;
UNLOCK TABLES;
commit;
/*!50003 SET @saved_cs_client      = @@character_set_client */ ;
/*!50003 SET @saved_cs_results     = @@character_set_results */ ;
/*!50003 SET @saved_col_connection = @@collation_connection */ ;
/*!50003 SET character_set_client  = utf8mb4 */ ;
/*!50003 SET character_set_results = utf8mb4 */ ;
/*!50003 SET collation_connection  = utf8mb4_uca1400_ai_ci */ ;
/*!50003 SET @saved_sql_mode       = @@sql_mode */ ;
/*!50003 SET sql_mode              = 'STRICT_TRANS_TABLES,ERROR_FOR_DIVISION_BY_ZERO,NO_AUTO_CREATE_USER,NO_ENGINE_SUBSTITUTION' */ ;
DELIMITER ;;
/*!50003 CREATE*/ /*!50017 DEFINER=`root`@`localhost`*/ /*!50003 TRIGGER before_insert_conglomerado
BEFORE INSERT ON conglomerado
FOR EACH ROW
BEGIN
  IF NEW.codigo IS NULL OR NEW.codigo = '' THEN
    SET NEW.codigo = CONCAT('CNG-', DATE_FORMAT(NOW(), '%Y%m%d%H%i%s'));
  END IF;
END */;;
DELIMITER ;
/*!50003 SET sql_mode              = @saved_sql_mode */ ;
/*!50003 SET character_set_client  = @saved_cs_client */ ;
/*!50003 SET character_set_results = @saved_cs_results */ ;
/*!50003 SET collation_connection  = @saved_col_connection */ ;

--
-- Table structure for table `conglomerados`
--

DROP TABLE IF EXISTS `conglomerados`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `conglomerados` (
  `id_conglomerado` int(11) NOT NULL AUTO_INCREMENT,
  `nombre` varchar(100) NOT NULL,
  `departamento` varchar(100) DEFAULT NULL,
  `municipio` varchar(100) DEFAULT NULL,
  `vereda` varchar(100) DEFAULT NULL,
  `latitud` decimal(10,7) NOT NULL,
  `longitud` decimal(10,7) NOT NULL,
  `altitud` decimal(8,2) DEFAULT NULL,
  `fecha_creacion` date DEFAULT NULL,
  `descripcion` text DEFAULT NULL,
  PRIMARY KEY (`id_conglomerado`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `conglomerados`
--

LOCK TABLES `conglomerados` WRITE;
/*!40000 ALTER TABLE `conglomerados` DISABLE KEYS */;
set autocommit=0;
/*!40000 ALTER TABLE `conglomerados` ENABLE KEYS */;
UNLOCK TABLES;
commit;

--
-- Table structure for table `departamento`
--

DROP TABLE IF EXISTS `departamento`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `departamento` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `nombre` varchar(100) NOT NULL,
  `codigo` varchar(20) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `codigo` (`codigo`)
) ENGINE=InnoDB AUTO_INCREMENT=34 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `departamento`
--

LOCK TABLES `departamento` WRITE;
/*!40000 ALTER TABLE `departamento` DISABLE KEYS */;
set autocommit=0;
INSERT INTO `departamento` VALUES
(1,'ANTIOQUIA','05'),
(2,'ATLÁNTICO','08'),
(3,'BOGOTÁ, D.C.','11'),
(4,'BOLÍVAR','13'),
(5,'BOYACÁ','15'),
(6,'CALDAS','17'),
(7,'CAQUETÁ','18'),
(8,'CAUCA','19'),
(9,'CESAR','20'),
(10,'CÓRDOBA','23'),
(11,'CUNDINAMARCA','25'),
(12,'CHOCÓ','27'),
(13,'HUILA','41'),
(14,'LA GUAJIRA','44'),
(15,'MAGDALENA','47'),
(16,'META','50'),
(17,'NARIÑO','52'),
(18,'NORTE DE SANTANDER','54'),
(19,'QUINDÍO','63'),
(20,'RISARALDA','66'),
(21,'SANTANDER','68'),
(22,'SUCRE','70'),
(23,'TOLIMA','73'),
(24,'VALLE DEL CAUCA','76'),
(25,'ARAUCA','81'),
(26,'CASANARE','85'),
(27,'PUTUMAYO','86'),
(28,'ARCHIPIÉLAGO DE SAN ANDRÉS, PROVIDENCIA Y SANTA CATALINA','88'),
(29,'AMAZONAS','91'),
(30,'GUAINÍA','94'),
(31,'GUAVIARE','95'),
(32,'VAUPÉS','97'),
(33,'VICHADA','99');
/*!40000 ALTER TABLE `departamento` ENABLE KEYS */;
UNLOCK TABLES;
commit;

--
-- Table structure for table `individuo`
--

DROP TABLE IF EXISTS `individuo`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `individuo` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `subparcela_id` int(11) NOT NULL,
  `codigo` varchar(20) NOT NULL,
  `nombre` varchar(100) NOT NULL,
  `posicion` varchar(50) NOT NULL,
  `diametro` decimal(5,2) NOT NULL,
  `altura` decimal(5,2) NOT NULL,
  `dano_biologico` varchar(150) DEFAULT NULL,
  `fecha_registro` datetime DEFAULT current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `codigo` (`codigo`),
  KEY `subparcela_id` (`subparcela_id`),
  CONSTRAINT `individuo_ibfk_1` FOREIGN KEY (`subparcela_id`) REFERENCES `subparcela` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `individuo`
--

LOCK TABLES `individuo` WRITE;
/*!40000 ALTER TABLE `individuo` DISABLE KEYS */;
set autocommit=0;
/*!40000 ALTER TABLE `individuo` ENABLE KEYS */;
UNLOCK TABLES;
commit;
/*!50003 SET @saved_cs_client      = @@character_set_client */ ;
/*!50003 SET @saved_cs_results     = @@character_set_results */ ;
/*!50003 SET @saved_col_connection = @@collation_connection */ ;
/*!50003 SET character_set_client  = utf8mb4 */ ;
/*!50003 SET character_set_results = utf8mb4 */ ;
/*!50003 SET collation_connection  = utf8mb4_uca1400_ai_ci */ ;
/*!50003 SET @saved_sql_mode       = @@sql_mode */ ;
/*!50003 SET sql_mode              = 'STRICT_TRANS_TABLES,ERROR_FOR_DIVISION_BY_ZERO,NO_AUTO_CREATE_USER,NO_ENGINE_SUBSTITUTION' */ ;
DELIMITER ;;
/*!50003 CREATE*/ /*!50017 DEFINER=`root`@`localhost`*/ /*!50003 TRIGGER before_insert_individuo
BEFORE INSERT ON individuo
FOR EACH ROW
BEGIN
  IF NEW.codigo IS NULL OR NEW.codigo = '' THEN
    SET NEW.codigo = CONCAT('IND-', DATE_FORMAT(NOW(), '%Y%m%d%H%i%s'));
  END IF;

  IF NEW.diametro <= 0 THEN
    SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'El diámetro debe ser mayor a 0';
  END IF;
END */;;
DELIMITER ;
/*!50003 SET sql_mode              = @saved_sql_mode */ ;
/*!50003 SET character_set_client  = @saved_cs_client */ ;
/*!50003 SET character_set_results = @saved_cs_results */ ;
/*!50003 SET collation_connection  = @saved_col_connection */ ;

--
-- Table structure for table `miembros_brigada`
--

DROP TABLE IF EXISTS `miembros_brigada`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `miembros_brigada` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `brigada_id` int(11) NOT NULL,
  `usuario_id` int(11) NOT NULL,
  `rol_id` int(11) NOT NULL,
  `fecha_asignacion` datetime DEFAULT current_timestamp(),
  PRIMARY KEY (`id`),
  KEY `brigada_id` (`brigada_id`),
  KEY `usuario_id` (`usuario_id`),
  KEY `rol_id` (`rol_id`),
  CONSTRAINT `miembros_brigada_ibfk_1` FOREIGN KEY (`brigada_id`) REFERENCES `brigadas` (`id`) ON DELETE CASCADE,
  CONSTRAINT `miembros_brigada_ibfk_2` FOREIGN KEY (`usuario_id`) REFERENCES `usuarios` (`id`) ON DELETE CASCADE,
  CONSTRAINT `miembros_brigada_ibfk_3` FOREIGN KEY (`rol_id`) REFERENCES `rol` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `miembros_brigada`
--

LOCK TABLES `miembros_brigada` WRITE;
/*!40000 ALTER TABLE `miembros_brigada` DISABLE KEYS */;
set autocommit=0;
/*!40000 ALTER TABLE `miembros_brigada` ENABLE KEYS */;
UNLOCK TABLES;
commit;
/*!50003 SET @saved_cs_client      = @@character_set_client */ ;
/*!50003 SET @saved_cs_results     = @@character_set_results */ ;
/*!50003 SET @saved_col_connection = @@collation_connection */ ;
/*!50003 SET character_set_client  = utf8mb4 */ ;
/*!50003 SET character_set_results = utf8mb4 */ ;
/*!50003 SET collation_connection  = utf8mb4_uca1400_ai_ci */ ;
/*!50003 SET @saved_sql_mode       = @@sql_mode */ ;
/*!50003 SET sql_mode              = 'STRICT_TRANS_TABLES,ERROR_FOR_DIVISION_BY_ZERO,NO_AUTO_CREATE_USER,NO_ENGINE_SUBSTITUTION' */ ;
DELIMITER ;;
/*!50003 CREATE*/ /*!50017 DEFINER=`root`@`localhost`*/ /*!50003 TRIGGER before_insert_miembros_brigada
BEFORE INSERT ON miembros_brigada
FOR EACH ROW
BEGIN
  
  IF EXISTS (
    SELECT 1 FROM miembros_brigada 
    WHERE brigada_id = NEW.brigada_id AND usuario_id = NEW.usuario_id
  ) THEN
    SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'El usuario ya pertenece a esta brigada';
  END IF;
END */;;
DELIMITER ;
/*!50003 SET sql_mode              = @saved_sql_mode */ ;
/*!50003 SET character_set_client  = @saved_cs_client */ ;
/*!50003 SET character_set_results = @saved_cs_results */ ;
/*!50003 SET collation_connection  = @saved_col_connection */ ;

--
-- Table structure for table `municipio`
--

DROP TABLE IF EXISTS `municipio`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `municipio` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `nombre` varchar(100) NOT NULL,
  `codigo` varchar(20) NOT NULL,
  `departamento_codigo` varchar(20) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `codigo` (`codigo`),
  KEY `departamento_codigo` (`departamento_codigo`),
  CONSTRAINT `municipio_ibfk_1` FOREIGN KEY (`departamento_codigo`) REFERENCES `departamento` (`codigo`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=1049 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `municipio`
--

LOCK TABLES `municipio` WRITE;
/*!40000 ALTER TABLE `municipio` DISABLE KEYS */;
set autocommit=0;
INSERT INTO `municipio` VALUES
(1,'MEDELLÍN','05001','05'),
(2,'ABEJORRAL','05002','05'),
(3,'ABRIAQUÍ','05004','05'),
(4,'ALEJANDRÍA','05021','05'),
(5,'AMAGÁ','05030','05'),
(6,'AMALFI','05031','05'),
(7,'ANDES','05034','05'),
(8,'ANGELÓPOLIS','05036','05'),
(9,'ANGOSTURA','05038','05'),
(10,'ANORÍ','05040','05'),
(11,'SANTA FÉ DE ANTIOQUIA','05042','05'),
(12,'ANZÁ','05044','05'),
(13,'APARTADÓ','05045','05'),
(14,'ARBOLETES','05051','05'),
(15,'ARGELIA','05055','05'),
(16,'ARMENIA','05059','05'),
(17,'BARBOSA','05079','05'),
(18,'BELMIRA','05086','05'),
(19,'BELLO','05088','05'),
(20,'BETANIA','05091','05'),
(21,'BETULIA','05093','05'),
(22,'CIUDAD BOLÍVAR','05101','05'),
(23,'BRICEÑO','05107','05'),
(24,'BURITICÁ','05113','05'),
(25,'CÁCERES','05120','05'),
(26,'CAICEDO','05125','05'),
(27,'CALDAS','05129','05'),
(28,'CAMPAMENTO','05134','05'),
(29,'CAÑASGORDAS','05138','05'),
(30,'CARACOLÍ','05142','05'),
(31,'CARAMANTA','05145','05'),
(32,'CAREPA','05147','05'),
(33,'EL CARMEN DE VIBORAL','05148','05'),
(34,'CAROLINA','05150','05'),
(35,'CAUCASIA','05154','05'),
(36,'CHIGORODÓ','05172','05'),
(37,'CISNEROS','05190','05'),
(38,'COCORNÁ','05197','05'),
(39,'CONCEPCIÓN','05206','05'),
(40,'CONCORDIA','05209','05'),
(41,'COPACABANA','05212','05'),
(42,'DABEIBA','05234','05'),
(43,'DONMATÍAS','05237','05'),
(44,'EBÉJICO','05240','05'),
(45,'EL BAGRE','05250','05'),
(46,'ENTRERRÍOS','05264','05'),
(47,'ENVIGADO','05266','05'),
(48,'FREDONIA','05282','05'),
(49,'FRONTINO','05284','05'),
(50,'GIRALDO','05306','05'),
(51,'GIRARDOTA','05308','05'),
(52,'GÓMEZ PLATA','05310','05'),
(53,'GRANADA','05313','05'),
(54,'GUADALUPE','05315','05'),
(55,'GUARNE','05318','05'),
(56,'GUATAPÉ','05321','05'),
(57,'HELICONIA','05347','05'),
(58,'HISPANIA','05353','05'),
(59,'ITAGÜÍ','05360','05'),
(60,'ITUANGO','05361','05'),
(61,'JARDÍN','05364','05'),
(62,'JERICÓ','05368','05'),
(63,'LA CEJA','05376','05'),
(64,'LA ESTRELLA','05380','05'),
(65,'LA PINTADA','05390','05'),
(66,'LA UNIÓN','05400','05'),
(67,'LIBORINA','05411','05'),
(68,'MACEO','05425','05'),
(69,'MARINILLA','05440','05'),
(70,'MONTEBELLO','05467','05'),
(71,'MURINDÓ','05475','05'),
(72,'MUTATÁ','05480','05'),
(73,'NARIÑO','05483','05'),
(74,'NECOCLÍ','05490','05'),
(75,'NECHÍ','05495','05'),
(76,'OLAYA','05501','05'),
(77,'PEÑOL','05541','05'),
(78,'PEQUE','05543','05'),
(79,'PUEBLORRICO','05576','05'),
(80,'PUERTO BERRÍO','05579','05'),
(81,'PUERTO NARE','05585','05'),
(82,'PUERTO TRIUNFO','05591','05'),
(83,'REMEDIOS','05604','05'),
(84,'RETIRO','05607','05'),
(85,'RIONEGRO','05615','05'),
(86,'SABANALARGA','05628','05'),
(87,'SABANETA','05631','05'),
(88,'SALGAR','05642','05'),
(89,'SAN ANDRÉS DE CUERQUÍA','05647','05'),
(90,'SAN CARLOS','05649','05'),
(91,'SAN FRANCISCO','05652','05'),
(92,'SAN JERÓNIMO','05656','05'),
(93,'SAN JOSÉ DE LA MONTAÑA','05658','05'),
(94,'SAN JUAN DE URABÁ','05659','05'),
(95,'SAN LUIS','05660','05'),
(96,'SAN PEDRO DE LOS MILAGROS','05664','05'),
(97,'SAN PEDRO DE URABÁ','05665','05'),
(98,'SAN RAFAEL','05667','05'),
(99,'SAN ROQUE','05670','05'),
(100,'SAN VICENTE FERRER','05674','05'),
(101,'SANTA BÁRBARA','05679','05'),
(102,'SANTA ROSA DE OSOS','05686','05'),
(103,'SANTO DOMINGO','05690','05'),
(104,'EL SANTUARIO','05697','05'),
(105,'SEGOVIA','05736','05'),
(106,'SONSÓN','05756','05'),
(107,'SOPETRÁN','05761','05'),
(108,'TÁMESIS','05789','05'),
(109,'TARAZÁ','05790','05'),
(110,'TARSO','05792','05'),
(111,'TITIRIBÍ','05809','05'),
(112,'TOLEDO','05819','05'),
(113,'TURBO','05837','05'),
(114,'URAMITA','05842','05'),
(115,'URRAO','05847','05'),
(116,'VALDIVIA','05854','05'),
(117,'VALPARAÍSO','05856','05'),
(118,'VEGACHÍ','05858','05'),
(119,'VENECIA','05861','05'),
(120,'VIGÍA DEL FUERTE','05873','05'),
(121,'YALÍ','05885','05'),
(122,'YARUMAL','05887','05'),
(123,'YOLOMBÓ','05890','05'),
(124,'YONDÓ','05893','05'),
(125,'ZARAGOZA','05895','05'),
(126,'BARRANQUILLA','08001','08'),
(127,'BARANOA','08078','08'),
(128,'CAMPO DE LA CRUZ','08137','08'),
(129,'CANDELARIA','08141','08'),
(130,'GALAPA','08296','08'),
(131,'JUAN DE ACOSTA','08372','08'),
(132,'LURUACO','08421','08'),
(133,'MALAMBO','08433','08'),
(134,'MANATÍ','08436','08'),
(135,'PALMAR DE VARELA','08520','08'),
(136,'PIOJÓ','08549','08'),
(137,'POLONUEVO','08558','08'),
(138,'PONEDERA','08560','08'),
(139,'PUERTO COLOMBIA','08573','08'),
(140,'REPELÓN','08606','08'),
(141,'SABANAGRANDE','08634','08'),
(142,'SABANALARGA','08638','08'),
(143,'SANTA LUCÍA','08675','08'),
(144,'SANTO TOMÁS','08685','08'),
(145,'SOLEDAD','08758','08'),
(146,'SUAN','08770','08'),
(147,'TUBARÁ','08832','08'),
(148,'USIACURÍ','08849','08'),
(149,'CARTAGENA DE INDIAS','13001','13'),
(150,'ACHÍ','13006','13'),
(151,'ALTOS DEL ROSARIO','13030','13'),
(152,'ARENAL','13042','13'),
(153,'ARJONA','13052','13'),
(154,'ARROYOHONDO','13062','13'),
(155,'BARRANCO DE LOBA','13074','13'),
(156,'CALAMAR','13140','13'),
(157,'CANTAGALLO','13160','13'),
(158,'CICUCO','13188','13'),
(159,'CLEMENCIA','13222','13'),
(160,'CÓRDOBA','13212','13'),
(161,'EL CARMEN DE BOLÍVAR','13244','13'),
(162,'EL GUAMO','13248','13'),
(163,'EL PEÑÓN','13268','13'),
(164,'HATILLO DE LOBA','13300','13'),
(165,'MAGANGUÉ','13430','13'),
(166,'MAHATES','13433','13'),
(167,'MARGARITA','13440','13'),
(168,'MARÍA LA BAJA','13442','13'),
(169,'MONTECRISTO','13458','13'),
(170,'SANTA CRUZ DE MOMPOX','13468','13'),
(171,'MORALES','13473','13'),
(172,'NOROSÍ','13490','13'),
(173,'PINILLOS','13549','13'),
(174,'REGIDOR','13580','13'),
(175,'RÍO VIEJO','13600','13'),
(176,'SAN CRISTÓBAL','13620','13'),
(177,'SAN ESTANISLAO','13647','13'),
(178,'SAN FERNANDO','13650','13'),
(179,'SAN JACINTO','13654','13'),
(180,'SAN JACINTO DEL CAUCA','13655','13'),
(181,'SAN JUAN NEPOMUCENO','13657','13'),
(182,'SAN MARTÍN DE LOBA','13667','13'),
(183,'SAN PABLO','13670','13'),
(184,'SANTA CATALINA','13673','13'),
(185,'SANTA ROSA','13683','13'),
(186,'SANTA ROSA DEL SUR','13688','13'),
(187,'SIMITÍ','13744','13'),
(188,'SOPLAVIENTO','13760','13'),
(189,'TALAIGUA NUEVO','13780','13'),
(190,'TIQUISIO','13810','13'),
(191,'TURBACO','13836','13'),
(192,'TURBANA','13838','13'),
(193,'VILLANUEVA','13873','13'),
(194,'ZAMBRANO','13894','13'),
(195,'BOGOTÁ, D.C.','11001','11'),
(196,'TUNJA','15001','15'),
(197,'ALMEIDA','15022','15'),
(198,'AQUITANIA','15047','15'),
(199,'ARCABUCO','15051','15'),
(200,'BELÉN','15087','15'),
(201,'BERBEO','15090','15'),
(202,'BETÉITIVA','15092','15'),
(203,'BOAVITA','15097','15'),
(204,'BOYACÁ','15104','15'),
(205,'BRICEÑO','15106','15'),
(206,'BUENAVISTA','15109','15'),
(207,'BUSBANZÁ','15114','15'),
(208,'CALDAS','15131','15'),
(209,'CAMPOHERMOSO','15135','15'),
(210,'CERINZA','15162','15'),
(211,'CHINAVITA','15172','15'),
(212,'CHIQUINQUIRÁ','15176','15'),
(213,'CHISCAS','15180','15'),
(214,'CHITA','15183','15'),
(215,'CHITARAQUE','15185','15'),
(216,'CHIVATÁ','15187','15'),
(217,'CIÉNEGA','15189','15'),
(218,'CÓMBITA','15204','15'),
(219,'COPER','15212','15'),
(220,'CORRALES','15215','15'),
(221,'COVARACHÍA','15218','15'),
(222,'CUBARÁ','15223','15'),
(223,'CUCAITA','15224','15'),
(224,'CUÍTIVA','15226','15'),
(225,'CHÍQUIZA','15232','15'),
(226,'CHIVOR','15236','15'),
(227,'DUITAMA','15238','15'),
(228,'EL COCUY','15244','15'),
(229,'EL ESPINO','15248','15'),
(230,'FIRAVITOBA','15272','15'),
(231,'FLORESTA','15276','15'),
(232,'GACHANTIVÁ','15293','15'),
(233,'GÁMEZA','15296','15'),
(234,'GARAGOA','15299','15'),
(235,'GUACAMAYAS','15317','15'),
(236,'GUATEQUE','15322','15'),
(237,'GUAYATÁ','15325','15'),
(238,'GÜICÁN DE LA SIERRA','15332','15'),
(239,'IZA','15362','15'),
(240,'JENESANO','15367','15'),
(241,'JERICÓ','15368','15'),
(242,'LABRANZAGRANDE','15377','15'),
(243,'LA CAPILLA','15380','15'),
(244,'LA VICTORIA','15401','15'),
(245,'MANIZALES','17001','17'),
(246,'AGUADAS','17013','17'),
(247,'ANSERMA','17042','17'),
(248,'ARANZAZU','17050','17'),
(249,'BELALCÁZAR','17088','17'),
(250,'CHINCHINÁ','17174','17'),
(251,'FILADELFIA','17272','17'),
(252,'LA DORADA','17380','17'),
(253,'LA MERCED','17388','17'),
(254,'MANZANARES','17433','17'),
(255,'MARMATO','17442','17'),
(256,'MARQUETALIA','17444','17'),
(257,'MARULANDA','17446','17'),
(258,'NEIRA','17486','17'),
(259,'NORCASIA','17495','17'),
(260,'PÁCORA','17513','17'),
(261,'PALESTINA','17524','17'),
(262,'PENSILVANIA','17541','17'),
(263,'RIOSUCIO','17614','17'),
(264,'RISARALDA','17616','17'),
(265,'SALAMINA','17653','17'),
(266,'SAMANÁ','17662','17'),
(267,'SAN JOSÉ','17665','17'),
(268,'SUPÍA','17777','17'),
(269,'VICTORIA','17867','17'),
(270,'VILLAMARÍA','17873','17'),
(271,'VITERBO','17877','17'),
(272,'FLORENCIA','18001','18'),
(273,'ALBANIA','18029','18'),
(274,'BELÉN DE LOS ANDAQUÍES','18094','18'),
(275,'CARTAGENA DEL CHAIRÁ','18150','18'),
(276,'CURILLO','18205','18'),
(277,'EL DONCELLO','18247','18'),
(278,'EL PAUJÍL','18256','18'),
(279,'LA MONTAÑITA','18410','18'),
(280,'MILÁN','18460','18'),
(281,'MORELIA','18479','18'),
(282,'PUERTO RICO','18592','18'),
(283,'SAN JOSÉ DEL FRAGUA','18610','18'),
(284,'SAN VICENTE DEL CAGUÁN','18753','18'),
(285,'SOLANO','18756','18'),
(286,'SOLITA','18785','18'),
(287,'VALPARAÍSO','18860','18'),
(288,'POPAYÁN','19001','19'),
(289,'ALMAGUER','19022','19'),
(290,'ARGELIA','19050','19'),
(291,'BALBOA','19075','19'),
(292,'BOLÍVAR','19100','19'),
(293,'BUENOS AIRES','19110','19'),
(294,'CAJIBÍO','19130','19'),
(295,'CALDONO','19137','19'),
(296,'CALOTO','19142','19'),
(297,'CORINTO','19212','19'),
(298,'EL TAMBO','19256','19'),
(299,'FLORENCIA','19290','19'),
(300,'GUACHENÉ','19300','19'),
(301,'GUAPI','19318','19'),
(302,'INZÁ','19355','19'),
(303,'JAMBALÓ','19364','19'),
(304,'LA SIERRA','19392','19'),
(305,'LA VEGA','19397','19'),
(306,'LÓPEZ DE MICAY','19418','19'),
(307,'MERCADERES','19450','19'),
(308,'MIRANDA','19455','19'),
(309,'MORALES','19473','19'),
(310,'PADILLA','19513','19'),
(311,'PÁEZ','19517','19'),
(312,'PATÍA','19532','19'),
(313,'PIAMONTE','19533','19'),
(314,'PIENDAMÓ - TUNÍA','19548','19'),
(315,'PUERTO TEJADA','19573','19'),
(316,'PURACÉ','19585','19'),
(317,'ROSAS','19622','19'),
(318,'SAN SEBASTIÁN','19693','19'),
(319,'SANTANDER DE QUILICHAO','19698','19'),
(320,'SANTA ROSA','19701','19'),
(321,'SILVIA','19743','19'),
(322,'SOTARÁ PAISPAMBA','19760','19'),
(323,'SUÁREZ','19780','19'),
(324,'SUCRE','19785','19'),
(325,'TIMBÍO','19807','19'),
(326,'TIMBIQUÍ','19809','19'),
(327,'TORIBÍO','19821','19'),
(328,'TOTORÓ','19824','19'),
(329,'VILLA RICA','19845','19'),
(330,'VALLEDUPAR','20001','20'),
(331,'AGUACHICA','20011','20'),
(332,'AGUSTÍN CODAZZI','20013','20'),
(333,'ASTREA','20032','20'),
(334,'BECERRIL','20045','20'),
(335,'BOSCONIA','20060','20'),
(336,'CHIMICHAGUA','20175','20'),
(337,'CHIRIGUANÁ','20178','20'),
(338,'CURUMANÍ','20228','20'),
(339,'EL COPEY','20238','20'),
(340,'EL PASO','20250','20'),
(341,'GAMARRA','20295','20'),
(342,'GONZÁLEZ','20310','20'),
(343,'LA GLORIA','20383','20'),
(344,'LA JAGUA DE IBIRICO','20400','20'),
(345,'MANAURE BALCÓN DEL CESAR','20443','20'),
(346,'PAILITAS','20517','20'),
(347,'PELAYA','20550','20'),
(348,'PUEBLO BELLO','20570','20'),
(349,'RÍO DE ORO','20614','20'),
(350,'LA PAZ','20621','20'),
(351,'SAN ALBERTO','20710','20'),
(352,'SAN DIEGO','20750','20'),
(353,'SAN MARTÍN','20770','20'),
(354,'TAMALAMEQUE','20787','20'),
(355,'MONTERÍA','23001','23'),
(356,'AYAPEL','23068','23'),
(357,'BUENAVISTA','23079','23'),
(358,'CANALETE','23090','23'),
(359,'CERETÉ','23162','23'),
(360,'CHIMÁ','23168','23'),
(361,'CHINÚ','23182','23'),
(362,'CIÉNAGA DE ORO','23189','23'),
(363,'COTORRA','23300','23'),
(364,'LA APARTADA','23350','23'),
(365,'LORICA','23417','23'),
(366,'LOS CÓRDOBAS','23419','23'),
(367,'MOMIL','23464','23'),
(368,'MONTELÍBANO','23466','23'),
(369,'MOÑITOS','23500','23'),
(370,'PLANETA RICA','23555','23'),
(371,'PUEBLO NUEVO','23570','23'),
(372,'PUERTO ESCONDIDO','23574','23'),
(373,'PUERTO LIBERTADOR','23580','23'),
(374,'PURÍSIMA DE LA CONCEPCIÓN','23586','23'),
(375,'SAHAGÚN','23660','23'),
(376,'SAN ANDRÉS DE SOTAVENTO','23670','23'),
(377,'SAN ANTERO','23672','23'),
(378,'SAN BERNARDO DEL VIENTO','23675','23'),
(379,'SAN CARLOS','23678','23'),
(380,'SAN JOSÉ DE URÉ','23682','23'),
(381,'SAN PELAYO','23686','23'),
(382,'TIERRALTA','23807','23'),
(383,'TUCHÍN','23815','23'),
(384,'VALENCIA','23855','23'),
(385,'AGUA DE DIOS','25001','25'),
(386,'ALBÁN','25019','25'),
(387,'ANAPOIMA','25035','25'),
(388,'ANOLAIMA','25040','25'),
(389,'ARBELÁEZ','25053','25'),
(390,'BELTRÁN','25086','25'),
(391,'BITUIMA','25095','25'),
(392,'BOJACÁ','25099','25'),
(393,'CABRERA','25120','25'),
(394,'CACHIPAY','25123','25'),
(395,'CAJICÁ','25126','25'),
(396,'CAPARRAPÍ','25148','25'),
(397,'CÁQUEZA','25151','25'),
(398,'CARMEN DE CARUPA','25154','25'),
(399,'CHAGUANÍ','25168','25'),
(400,'CHÍA','25175','25'),
(401,'CHIPAQUE','25178','25'),
(402,'CHOACHÍ','25181','25'),
(403,'CHOCONTÁ','25183','25'),
(404,'COGUA','25200','25'),
(405,'COTA','25214','25'),
(406,'CUCUNUBÁ','25224','25'),
(407,'EL COLEGIO','25245','25'),
(408,'EL PEÑÓN','25258','25'),
(409,'EL ROSAL','25260','25'),
(410,'FACATATIVÁ','25269','25'),
(411,'FÓMEQUE','25279','25'),
(412,'FOSCA','25281','25'),
(413,'FUNZA','25286','25'),
(414,'FÚQUENE','25288','25'),
(415,'FUSAGASUGÁ','25290','25'),
(416,'GACHALÁ','25293','25'),
(417,'GACHANCIPÁ','25295','25'),
(418,'GACHETÁ','25297','25'),
(419,'GAMA','25299','25'),
(420,'GIRARDOT','25307','25'),
(421,'GRANADA','25312','25'),
(422,'GUACHETÁ','25317','25'),
(423,'GUADUAS','25320','25'),
(424,'GUASCA','25322','25'),
(425,'GUATAQUÍ','25324','25'),
(426,'GUATAVITA','25326','25'),
(427,'GUAYABAL DE SÍQUIMA','25328','25'),
(428,'GUAYABETAL','25335','25'),
(429,'GUTIÉRREZ','25339','25'),
(430,'JERUSALÉN','25368','25'),
(431,'JUNÍN','25372','25'),
(432,'LA CALERA','25377','25'),
(433,'LA MESA','25386','25'),
(434,'LA PALMA','25394','25'),
(435,'LA PEÑA','25398','25'),
(436,'LA VEGA','25402','25'),
(437,'LENGUAZAQUE','25407','25'),
(438,'MACHETÁ','25426','25'),
(439,'MADRID','25430','25'),
(440,'MANTA','25436','25'),
(441,'MEDINA','25438','25'),
(442,'MOSQUERA','25473','25'),
(443,'NARIÑO','25483','25'),
(444,'NEMOCÓN','25486','25'),
(445,'NILO','25488','25'),
(446,'NIMAIMA','25489','25'),
(447,'NOCAIMA','25491','25'),
(448,'VENECIA','25506','25'),
(449,'PACHO','25513','25'),
(450,'PAIME','25518','25'),
(451,'PANDI','25524','25'),
(452,'PARATEBUENO','25530','25'),
(453,'PASCA','25535','25'),
(454,'PUERTO SALGAR','25572','25'),
(455,'PULÍ','25580','25'),
(456,'QUEBRADANEGRA','25592','25'),
(457,'QUETAME','25594','25'),
(458,'QUIPILE','25596','25'),
(459,'APULO','25599','25'),
(460,'RICAURTE','25612','25'),
(461,'SAN ANTONIO DEL TEQUENDAMA','25645','25'),
(462,'SAN BERNARDO','25649','25'),
(463,'SAN CAYETANO','25653','25'),
(464,'SAN FRANCISCO','25658','25'),
(465,'SAN JUAN DE RIOSECO','25662','25'),
(466,'SASAIMA','25718','25'),
(467,'SESQUILÉ','25736','25'),
(468,'SIBATÉ','25740','25'),
(469,'SILVANIA','25743','25'),
(470,'SIMIJACA','25745','25'),
(471,'SOACHA','25754','25'),
(472,'SOPÓ','25758','25'),
(473,'SUBACHOQUE','25769','25'),
(474,'SUESCA','25772','25'),
(475,'SUPATÁ','25777','25'),
(476,'SUSA','25779','25'),
(477,'SUTATAUSA','25781','25'),
(478,'TABIO','25785','25'),
(479,'TAUSA','25793','25'),
(480,'TENA','25797','25'),
(481,'TENJO','25799','25'),
(482,'TIBACUY','25805','25'),
(483,'TIBIRITA','25807','25'),
(484,'TOCAIMA','25815','25'),
(485,'TOCANCIPÁ','25817','25'),
(486,'TOPAIPÍ','25823','25'),
(487,'UBALÁ','25839','25'),
(488,'UBAQUE','25841','25'),
(489,'VILLA DE SAN DIEGO DE UBATÉ','25843','25'),
(490,'UNE','25845','25'),
(491,'ÚTICA','25851','25'),
(492,'VERGARA','25862','25'),
(493,'VIANÍ','25867','25'),
(494,'VILLAGÓMEZ','25871','25'),
(495,'VILLAPINZÓN','25873','25'),
(496,'VILLETA','25875','25'),
(497,'VIOTÁ','25878','25'),
(498,'YACOPÍ','25885','25'),
(499,'ZIPACÓN','25898','25'),
(500,'ZIPAQUIRÁ','25899','25'),
(501,'QUIBDÓ','27001','27'),
(502,'ACANDÍ','27006','27'),
(503,'ALTO BAUDÓ','27025','27'),
(504,'ATRATO','27050','27'),
(505,'BAGADÓ','27073','27'),
(506,'BAHÍA SOLANO','27075','27'),
(507,'BAJO BAUDÓ','27077','27'),
(508,'BOJAYÁ','27099','27'),
(509,'EL CANTÓN DEL SAN PABLO','27135','27'),
(510,'CARMEN DEL DARIÉN','27150','27'),
(511,'CÉRTEGUI','27160','27'),
(512,'CONDOTO','27205','27'),
(513,'EL CARMEN DE ATRATO','27245','27'),
(514,'EL LITORAL DEL SAN JUAN','27250','27'),
(515,'ISTMINA','27361','27'),
(516,'JURADÓ','27372','27'),
(517,'LLORÓ','27413','27'),
(518,'MEDIO ATRATO','27425','27'),
(519,'MEDIO BAUDÓ','27430','27'),
(520,'MEDIO SAN JUAN','27450','27'),
(521,'NÓVITA','27491','27'),
(522,'NUEVO BELÉN DE BAJIRÁ','27493','27'),
(523,'NUQUÍ','27495','27'),
(524,'RÍO IRÓ','27580','27'),
(525,'RÍO QUITO','27600','27'),
(526,'RIOSUCIO','27615','27'),
(527,'SAN JOSÉ DEL PALMAR','27660','27'),
(528,'SIPÍ','27745','27'),
(529,'TADÓ','27787','27'),
(530,'UNGUÍA','27800','27'),
(531,'UNIÓN PANAMERICANA','27810','27'),
(532,'NEIVA','41001','41'),
(533,'ACEVEDO','41006','41'),
(534,'AGRADO','41013','41'),
(535,'AIPE','41016','41'),
(536,'ALGECIRAS','41020','41'),
(537,'ALTAMIRA','41026','41'),
(538,'BARAYA','41078','41'),
(539,'CAMPOALEGRE','41132','41'),
(540,'COLOMBIA','41206','41'),
(541,'ELÍAS','41244','41'),
(542,'GARZÓN','41298','41'),
(543,'GIGANTE','41306','41'),
(544,'GUADALUPE','41319','41'),
(545,'HOBO','41349','41'),
(546,'ÍQUIRA','41357','41'),
(547,'ISNOS','41359','41'),
(548,'LA ARGENTINA','41378','41'),
(549,'LA PLATA','41396','41'),
(550,'NÁTAGA','41483','41'),
(551,'OPORAPA','41503','41'),
(552,'PAICOL','41518','41'),
(553,'PALERMO','41524','41'),
(554,'PALESTINA','41530','41'),
(555,'PITAL','41548','41'),
(556,'PITALITO','41551','41'),
(557,'RIVERA','41615','41'),
(558,'SALADOBLANCO','41660','41'),
(559,'SAN AGUSTÍN','41668','41'),
(560,'SANTA MARÍA','41676','41'),
(561,'SUAZA','41770','41'),
(562,'TARQUI','41791','41'),
(563,'TESALIA','41797','41'),
(564,'TELLO','41799','41'),
(565,'TERUEL','41801','41'),
(566,'TIMANÁ','41807','41'),
(567,'VILLAVIEJA','41872','41'),
(568,'YAGUARÁ','41885','41'),
(569,'RIOHACHA','44001','44'),
(570,'ALBANIA','44035','44'),
(571,'BARRANCAS','44078','44'),
(572,'DIBULLA','44090','44'),
(573,'DISTRACCIÓN','44098','44'),
(574,'EL MOLINO','44110','44'),
(575,'FONSECA','44279','44'),
(576,'HATONUEVO','44378','44'),
(577,'LA JAGUA DEL PILAR','44420','44'),
(578,'MAICAO','44430','44'),
(579,'MANAURE','44560','44'),
(580,'SAN JUAN DEL CESAR','44650','44'),
(581,'URIBIA','44847','44'),
(582,'URUMITA','44855','44'),
(583,'VILLANUEVA','44874','44'),
(584,'SANTA MARTA','47001','47'),
(585,'ALGARROBO','47030','47'),
(586,'ARACATACA','47053','47'),
(587,'ARIGUANÍ','47058','47'),
(588,'CERRO DE SAN ANTONIO','47161','47'),
(589,'CHIVOLO','47170','47'),
(590,'CIÉNAGA','47189','47'),
(591,'CONCORDIA','47205','47'),
(592,'EL BANCO','47245','47'),
(593,'EL PIÑÓN','47258','47'),
(594,'EL RETÉN','47268','47'),
(595,'FUNDACIÓN','47288','47'),
(596,'GUAMAL','47318','47'),
(597,'NUEVA GRANADA','47460','47'),
(598,'PEDRAZA','47541','47'),
(599,'PIJIÑO DEL CARMEN','47545','47'),
(600,'PIVIJAY','47551','47'),
(601,'PLATO','47555','47'),
(602,'PUEBLOVIEJO','47570','47'),
(603,'REMOLINO','47605','47'),
(604,'SABANAS DE SAN ÁNGEL','47660','47'),
(605,'SALAMINA','47675','47'),
(606,'SAN SEBASTIÁN DE BUENAVISTA','47692','47'),
(607,'SAN ZENÓN','47703','47'),
(608,'SANTA ANA','47707','47'),
(609,'SANTA BÁRBARA DE PINTO','47720','47'),
(610,'SITIONUEVO','47745','47'),
(611,'TENERIFE','47798','47'),
(612,'ZAPAYÁN','47960','47'),
(613,'ZONA BANANERA','47980','47'),
(614,'VILLAVICENCIO','50001','50'),
(615,'ACACÍAS','50006','50'),
(616,'BARRANCA DE UPÍA','50110','50'),
(617,'CABUYARO','50124','50'),
(618,'CASTILLA LA NUEVA','50150','50'),
(619,'CUBARRAL','50223','50'),
(620,'CUMARAL','50226','50'),
(621,'EL CALVARIO','50245','50'),
(622,'EL CASTILLO','50251','50'),
(623,'EL DORADO','50270','50'),
(624,'FUENTE DE ORO','50287','50'),
(625,'GRANADA','50313','50'),
(626,'GUAMAL','50318','50'),
(627,'MAPIRIPÁN','50325','50'),
(628,'MESETAS','50330','50'),
(629,'LA MACARENA','50350','50'),
(630,'URIBE','50370','50'),
(631,'LEJANÍAS','50400','50'),
(632,'PUERTO CONCORDIA','50450','50'),
(633,'PUERTO GAITÁN','50568','50'),
(634,'PUERTO LÓPEZ','50573','50'),
(635,'PUERTO LLERAS','50577','50'),
(636,'PUERTO RICO','50590','50'),
(637,'RESTREPO','50606','50'),
(638,'SAN CARLOS DE GUAROA','50680','50'),
(639,'SAN JUAN DE ARAMA','50683','50'),
(640,'SAN JUANITO','50686','50'),
(641,'SAN MARTÍN','50689','50'),
(642,'VISTAHERMOSA','50711','50'),
(643,'PASTO','52001','52'),
(644,'ALBÁN','52019','52'),
(645,'ALDANA','52022','52'),
(646,'ANCUYA','52036','52'),
(647,'ARBOLEDA','52051','52'),
(648,'BARBACOAS','52079','52'),
(649,'BELÉN','52083','52'),
(650,'BUESACO','52110','52'),
(651,'COLÓN','52203','52'),
(652,'CONSACÁ','52207','52'),
(653,'CONTADERO','52210','52'),
(654,'CÓRDOBA','52215','52'),
(655,'CUASPUD CARLOSAMA','52224','52'),
(656,'CUMBAL','52227','52'),
(657,'CUMBITARA','52233','52'),
(658,'CHACHAGÜÍ','52240','52'),
(659,'EL CHARCO','52250','52'),
(660,'EL PEÑOL','52254','52'),
(661,'EL ROSARIO','52256','52'),
(662,'EL TABLÓN DE GÓMEZ','52258','52'),
(663,'EL TAMBO','52260','52'),
(664,'FUNES','52287','52'),
(665,'GUACHUCAL','52317','52'),
(666,'GUAITARILLA','52320','52'),
(667,'GUALMATÁN','52323','52'),
(668,'ILES','52352','52'),
(669,'IMUÉS','52354','52'),
(670,'IPIALES','52356','52'),
(671,'LA CRUZ','52378','52'),
(672,'LA FLORIDA','52381','52'),
(673,'LA LLANADA','52385','52'),
(674,'LA TOLA','52390','52'),
(675,'LA UNIÓN','52399','52'),
(676,'LEIVA','52405','52'),
(677,'LINARES','52411','52'),
(678,'LOS ANDES','52418','52'),
(679,'MAGÜÍ','52427','52'),
(680,'MALLAMA','52435','52'),
(681,'MOSQUERA','52473','52'),
(682,'NARIÑO','52480','52'),
(683,'OLAYA HERRERA','52490','52'),
(684,'OSPINA','52506','52'),
(685,'FRANCISCO PIZARRO','52520','52'),
(686,'POLICARPA','52540','52'),
(687,'POTOSÍ','52560','52'),
(688,'PROVIDENCIA','52565','52'),
(689,'PUERRES','52573','52'),
(690,'PUPIALES','52585','52'),
(691,'RICAURTE','52612','52'),
(692,'ROBERTO PAYÁN','52621','52'),
(693,'SAMANIEGO','52678','52'),
(694,'SANDONÁ','52683','52'),
(695,'SAN BERNARDO','52685','52'),
(696,'SAN LORENZO','52687','52'),
(697,'SAN PABLO','52693','52'),
(698,'SAN PEDRO DE CARTAGO','52694','52'),
(699,'SANTA BÁRBARA','52696','52'),
(700,'SANTACRUZ','52699','52'),
(701,'SAPUYES','52720','52'),
(702,'TAMINANGO','52786','52'),
(703,'TANGUA','52788','52'),
(704,'SAN ANDRÉS DE TUMACO','52835','52'),
(705,'TÚQUERRES','52838','52'),
(706,'YACUANQUER','52885','52'),
(707,'SAN JOSÉ DE CÚCUTA','54001','54'),
(708,'ÁBREGO','54003','54'),
(709,'ARBOLEDAS','54051','54'),
(710,'BOCHALEMA','54099','54'),
(711,'BUCARASICA','54109','54'),
(712,'CÁCOTA','54125','54'),
(713,'CÁCHIRA','54128','54'),
(714,'CHINÁCOTA','54172','54'),
(715,'CHITAGÁ','54174','54'),
(716,'CONVENCIÓN','54206','54'),
(717,'CUCUTILLA','54223','54'),
(718,'DURANIA','54239','54'),
(719,'EL CARMEN','54245','54'),
(720,'EL TARRA','54250','54'),
(721,'EL ZULIA','54261','54'),
(722,'GRAMALOTE','54313','54'),
(723,'HACARÍ','54344','54'),
(724,'HERRÁN','54347','54'),
(725,'LABATECA','54377','54'),
(726,'LA ESPERANZA','54385','54'),
(727,'LA PLAYA','54398','54'),
(728,'LOS PATIOS','54405','54'),
(729,'LOURDES','54418','54'),
(730,'MUTISCUA','54480','54'),
(731,'OCAÑA','54498','54'),
(732,'PAMPLONA','54518','54'),
(733,'PAMPLONITA','54520','54'),
(734,'PUERTO SANTANDER','54553','54'),
(735,'RAGONVALIA','54599','54'),
(736,'SALAZAR','54660','54'),
(737,'SAN CALIXTO','54670','54'),
(738,'SAN CAYETANO','54673','54'),
(739,'SANTIAGO','54680','54'),
(740,'SARDINATA','54720','54'),
(741,'SILOS','54743','54'),
(742,'TEORAMA','54800','54'),
(743,'TIBÚ','54810','54'),
(744,'TOLEDO','54820','54'),
(745,'VILLA CARO','54871','54'),
(746,'VILLA DEL ROSARIO','54874','54'),
(747,'ARMENIA','63001','63'),
(748,'BUENAVISTA','63111','63'),
(749,'CALARCÁ','63130','63'),
(750,'CIRCASIA','63190','63'),
(751,'CÓRDOBA','63212','63'),
(752,'FILANDIA','63272','63'),
(753,'GÉNOVA','63302','63'),
(754,'LA TEBAIDA','63401','63'),
(755,'MONTENEGRO','63470','63'),
(756,'PIJAO','63548','63'),
(757,'QUIMBAYA','63594','63'),
(758,'SALENTO','63690','63'),
(759,'PEREIRA','66001','66'),
(760,'APÍA','66045','66'),
(761,'BALBOA','66075','66'),
(762,'BELÉN DE UMBRÍA','66088','66'),
(763,'DOSQUEBRADAS','66170','66'),
(764,'GUÁTICA','66318','66'),
(765,'LA CELIA','66383','66'),
(766,'LA VIRGINIA','66400','66'),
(767,'MARSELLA','66440','66'),
(768,'MISTRATÓ','66456','66'),
(769,'PUEBLO RICO','66572','66'),
(770,'QUINCHÍA','66594','66'),
(771,'SANTA ROSA DE CABAL','66682','66'),
(772,'SANTUARIO','66687','66'),
(773,'BUCARAMANGA','68001','68'),
(774,'AGUADA','68013','68'),
(775,'ALBANIA','68020','68'),
(776,'ARATOCA','68051','68'),
(777,'BARBOSA','68077','68'),
(778,'BARICHARA','68079','68'),
(779,'BARRANCABERMEJA','68081','68'),
(780,'BETULIA','68092','68'),
(781,'BOLÍVAR','68101','68'),
(782,'CABRERA','68121','68'),
(783,'CALIFORNIA','68132','68'),
(784,'CAPITANEJO','68147','68'),
(785,'CARCASÍ','68152','68'),
(786,'CEPITÁ','68160','68'),
(787,'CERRITO','68162','68'),
(788,'CHARALÁ','68167','68'),
(789,'CHARTA','68169','68'),
(790,'CHIMA','68176','68'),
(791,'CHIPATÁ','68179','68'),
(792,'CIMITARRA','68190','68'),
(793,'CONCEPCIÓN','68207','68'),
(794,'CONFINES','68209','68'),
(795,'CONTRATACIÓN','68211','68'),
(796,'COROMORO','68217','68'),
(797,'CURITÍ','68229','68'),
(798,'EL CARMEN DE CHUCURÍ','68235','68'),
(799,'EL GUACAMAYO','68245','68'),
(800,'EL PEÑÓN','68250','68'),
(801,'EL PLAYÓN','68255','68'),
(802,'ENCINO','68264','68'),
(803,'ENCISO','68266','68'),
(804,'FLORIÁN','68271','68'),
(805,'FLORIDABLANCA','68276','68'),
(806,'GALÁN','68296','68'),
(807,'GÁMBITA','68298','68'),
(808,'GIRÓN','68307','68'),
(809,'GUACA','68318','68'),
(810,'GUADALUPE','68320','68'),
(811,'GUAPOTÁ','68322','68'),
(812,'GUAVATÁ','68324','68'),
(813,'GÜEPSA','68327','68'),
(814,'HATO','68344','68'),
(815,'JESÚS MARÍA','68368','68'),
(816,'JORDÁN','68370','68'),
(817,'LA BELLEZA','68377','68'),
(818,'LANDÁZURI','68385','68'),
(819,'LA PAZ','68397','68'),
(820,'LEBRIJA','68406','68'),
(821,'LOS SANTOS','68418','68'),
(822,'MACARAVITA','68425','68'),
(823,'MÁLAGA','68432','68'),
(824,'MATANZA','68444','68'),
(825,'MOGOTES','68464','68'),
(826,'MOLAGAVITA','68468','68'),
(827,'OCAMONTE','68498','68'),
(828,'OIBA','68500','68'),
(829,'ONZAGA','68502','68'),
(830,'PALMAR','68522','68'),
(831,'PALMAS DEL SOCORRO','68524','68'),
(832,'PÁRAMO','68533','68'),
(833,'PIEDECUESTA','68547','68'),
(834,'PINCHOTE','68549','68'),
(835,'PUENTE NACIONAL','68572','68'),
(836,'PUERTO PARRA','68573','68'),
(837,'PUERTO WILCHES','68575','68'),
(838,'RIONEGRO','68615','68'),
(839,'SABANA DE TORRES','68655','68'),
(840,'SAN ANDRÉS','68669','68'),
(841,'SAN BENITO','68673','68'),
(842,'SAN GIL','68679','68'),
(843,'SAN JOAQUÍN','68682','68'),
(844,'SAN JOSÉ DE MIRANDA','68684','68'),
(845,'SAN MIGUEL','68686','68'),
(846,'SAN VICENTE DE CHUCURÍ','68689','68'),
(847,'SANTA BÁRBARA','68705','68'),
(848,'SANTA HELENA DEL OPÓN','68720','68'),
(849,'SIMACOTA','68745','68'),
(850,'SOCORRO','68755','68'),
(851,'SUAITA','68770','68'),
(852,'SUCRE','68773','68'),
(853,'SURATÁ','68780','68'),
(854,'TONA','68820','68'),
(855,'VALLE DE SAN JOSÉ','68855','68'),
(856,'VÉLEZ','68861','68'),
(857,'VETAS','68867','68'),
(858,'VILLANUEVA','68872','68'),
(859,'ZAPATOCA','68895','68'),
(860,'SINCELEJO','70001','70'),
(861,'BUENAVISTA','70110','70'),
(862,'CAIMITO','70124','70'),
(863,'COLOSÓ','70204','70'),
(864,'COROZAL','70215','70'),
(865,'COVEÑAS','70221','70'),
(866,'CHALÁN','70230','70'),
(867,'EL ROBLE','70233','70'),
(868,'GALERAS','70235','70'),
(869,'GUARANDA','70265','70'),
(870,'LA UNIÓN','70400','70'),
(871,'LOS PALMITOS','70418','70'),
(872,'MAJAGUAL','70429','70'),
(873,'MORROA','70473','70'),
(874,'OVEJAS','70508','70'),
(875,'PALMITO','70523','70'),
(876,'SAMPUÉS','70670','70'),
(877,'SAN BENITO ABAD','70678','70'),
(878,'SAN JUAN DE BETULIA','70702','70'),
(879,'SAN MARCOS','70708','70'),
(880,'SAN ONOFRE','70713','70'),
(881,'SAN PEDRO','70717','70'),
(882,'SAN LUIS DE SINCÉ','70742','70'),
(883,'SUCRE','70771','70'),
(884,'SANTIAGO DE TOLÚ','70820','70'),
(885,'SAN JOSÉ DE TOLUVIEJO','70823','70'),
(886,'IBAGUÉ','73001','73'),
(887,'ALPUJARRA','73024','73'),
(888,'ALVARADO','73026','73'),
(889,'AMBALEMA','73030','73'),
(890,'ANZOÁTEGUI','73043','73'),
(891,'ARMERO','73055','73'),
(892,'ATACO','73067','73'),
(893,'CAJAMARCA','73124','73'),
(894,'CARMEN DE APICALÁ','73148','73'),
(895,'CASABIANCA','73152','73'),
(896,'CHAPARRAL','73168','73'),
(897,'COELLO','73200','73'),
(898,'COYAIMA','73217','73'),
(899,'CUNDAY','73226','73'),
(900,'DOLORES','73236','73'),
(901,'ESPINAL','73268','73'),
(902,'FALAN','73270','73'),
(903,'FLANDES','73275','73'),
(904,'FRESNO','73283','73'),
(905,'GUAMO','73319','73'),
(906,'HERVEO','73347','73'),
(907,'HONDA','73349','73'),
(908,'ICONONZO','73352','73'),
(909,'LÉRIDA','73408','73'),
(910,'LÍBANO','73411','73'),
(911,'SAN SEBASTIÁN DE MARIQUITA','73443','73'),
(912,'MELGAR','73449','73'),
(913,'MURILLO','73461','73'),
(914,'NATAGAIMA','73483','73'),
(915,'ORTEGA','73504','73'),
(916,'PALOCABILDO','73520','73'),
(917,'PIEDRAS','73547','73'),
(918,'PLANADAS','73555','73'),
(919,'PRADO','73563','73'),
(920,'PURIFICACIÓN','73585','73'),
(921,'RIOBLANCO','73616','73'),
(922,'RONCESVALLES','73622','73'),
(923,'ROVIRA','73624','73'),
(924,'SALDAÑA','73671','73'),
(925,'SAN ANTONIO','73675','73'),
(926,'SAN LUIS','73678','73'),
(927,'SANTA ISABEL','73686','73'),
(928,'SUÁREZ','73770','73'),
(929,'VALLE DE SAN JUAN','73854','73'),
(930,'VENADILLO','73861','73'),
(931,'VILLAHERMOSA','73870','73'),
(932,'VILLARRICA','73873','73'),
(933,'SANTIAGO DE CALI','76001','76'),
(934,'ALCALÁ','76020','76'),
(935,'ANDALUCÍA','76036','76'),
(936,'ANSERMANUEVO','76041','76'),
(937,'ARGELIA','76054','76'),
(938,'BOLÍVAR','76100','76'),
(939,'BUENAVENTURA','76109','76'),
(940,'GUADALAJARA DE BUGA','76111','76'),
(941,'BUGALAGRANDE','76113','76'),
(942,'CAICEDONIA','76122','76'),
(943,'CALIMA','76126','76'),
(944,'CANDELARIA','76130','76'),
(945,'CARTAGO','76147','76'),
(946,'DAGUA','76233','76'),
(947,'EL ÁGUILA','76243','76'),
(948,'EL CAIRO','76246','76'),
(949,'EL CERRITO','76248','76'),
(950,'EL DOVIO','76250','76'),
(951,'FLORIDA','76275','76'),
(952,'GINEBRA','76306','76'),
(953,'GUACARÍ','76318','76'),
(954,'JAMUNDÍ','76364','76'),
(955,'LA CUMBRE','76377','76'),
(956,'LA UNIÓN','76400','76'),
(957,'LA VICTORIA','76403','76'),
(958,'OBANDO','76497','76'),
(959,'PALMIRA','76520','76'),
(960,'PRADERA','76563','76'),
(961,'RESTREPO','76606','76'),
(962,'RIOFRÍO','76616','76'),
(963,'ROLDANILLO','76622','76'),
(964,'SAN PEDRO','76670','76'),
(965,'SEVILLA','76736','76'),
(966,'TORO','76823','76'),
(967,'TRUJILLO','76828','76'),
(968,'TULUÁ','76834','76'),
(969,'ULLOA','76845','76'),
(970,'VERSALLES','76863','76'),
(971,'VIJES','76869','76'),
(972,'YOTOCO','76890','76'),
(973,'YUMBO','76892','76'),
(974,'ZARZAL','76895','76'),
(975,'ARAUCA','81001','81'),
(976,'ARAUQUITA','81065','81'),
(977,'CRAVO NORTE','81220','81'),
(978,'FORTUL','81300','81'),
(979,'PUERTO RONDÓN','81591','81'),
(980,'SARAVENA','81736','81'),
(981,'TAME','81794','81'),
(982,'YOPAL','85001','85'),
(983,'AGUAZUL','85010','85'),
(984,'CHÁMEZA','85015','85'),
(985,'HATO COROZAL','85125','85'),
(986,'LA SALINA','85136','85'),
(987,'MANÍ','85139','85'),
(988,'MONTERREY','85162','85'),
(989,'NUNCHÍA','85225','85'),
(990,'OROCUÉ','85230','85'),
(991,'PAZ DE ARIPORO','85250','85'),
(992,'PORE','85263','85'),
(993,'RECETOR','85279','85'),
(994,'SABANALARGA','85300','85'),
(995,'SÁCAMA','85315','85'),
(996,'SAN LUIS DE PALENQUE','85325','85'),
(997,'TÁMARA','85400','85'),
(998,'TAURAMENA','85410','85'),
(999,'TRINIDAD','85430','85'),
(1000,'VILLANUEVA','85440','85'),
(1001,'MOCOA','86001','86'),
(1002,'COLÓN','86219','86'),
(1003,'ORITO','86320','86'),
(1004,'PUERTO ASÍS','86568','86'),
(1005,'PUERTO CAICEDO','86569','86'),
(1006,'PUERTO GUZMÁN','86571','86'),
(1007,'PUERTO LEGUÍZAMO','86573','86'),
(1008,'SIBUNDOY','86749','86'),
(1009,'SAN FRANCISCO','86755','86'),
(1010,'SAN MIGUEL','86757','86'),
(1011,'SANTIAGO','86760','86'),
(1012,'VALLE DEL GUAMUEZ','86865','86'),
(1013,'VILLAGARZÓN','86885','86'),
(1014,'SAN ANDRÉS','88001','88'),
(1015,'PROVIDENCIA','88564','88'),
(1016,'LETICIA','91001','91'),
(1017,'EL ENCANTO','91263','91'),
(1018,'LA CHORRERA','91405','91'),
(1019,'LA PEDRERA','91407','91'),
(1020,'LA VICTORIA','91430','91'),
(1021,'MIRITÍ - PARANÁ','91460','91'),
(1022,'PUERTO ALEGRÍA','91530','91'),
(1023,'PUERTO ARICA','91536','91'),
(1024,'PUERTO NARIÑO','91540','91'),
(1025,'PUERTO SANTANDER','91669','91'),
(1026,'TARAPACÁ','91798','91'),
(1027,'INÍRIDA','94001','94'),
(1028,'BARRANCOMINAS','94343','94'),
(1029,'SAN FELIPE','94883','94'),
(1030,'PUERTO COLOMBIA','94884','94'),
(1031,'LA GUADALUPE','94885','94'),
(1032,'CACAHUAL','94886','94'),
(1033,'PANA PANA','94887','94'),
(1034,'MORICHAL','94888','94'),
(1035,'SAN JOSÉ DEL GUAVIARE','95001','95'),
(1036,'CALAMAR','95015','95'),
(1037,'EL RETORNO','95025','95'),
(1038,'MIRAFLORES','95200','95'),
(1039,'MITÚ','97001','97'),
(1040,'CARURÚ','97161','97'),
(1041,'PACOA','97511','97'),
(1042,'TARAIRA','97666','97'),
(1043,'PAPUNAHUA','97777','97'),
(1044,'YAVARATÉ','97889','97'),
(1045,'PUERTO CARREÑO','99001','99'),
(1046,'LA PRIMAVERA','99524','99'),
(1047,'SANTA ROSALÍA','99624','99'),
(1048,'CUMARIBO','99773','99');
/*!40000 ALTER TABLE `municipio` ENABLE KEYS */;
UNLOCK TABLES;
commit;

--
-- Table structure for table `rol`
--

DROP TABLE IF EXISTS `rol`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `rol` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `nombre` varchar(100) NOT NULL,
  `codigo` varchar(20) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `codigo` (`codigo`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `rol`
--

LOCK TABLES `rol` WRITE;
/*!40000 ALTER TABLE `rol` DISABLE KEYS */;
set autocommit=0;
INSERT INTO `rol` VALUES
(1,'Jefe de brigada','JBR'),
(2,'Técnico auxiliar','TEC'),
(3,'Botánico','BOT'),
(4,'Coinvestigador','COI');
/*!40000 ALTER TABLE `rol` ENABLE KEYS */;
UNLOCK TABLES;
commit;
/*!50003 SET @saved_cs_client      = @@character_set_client */ ;
/*!50003 SET @saved_cs_results     = @@character_set_results */ ;
/*!50003 SET @saved_col_connection = @@collation_connection */ ;
/*!50003 SET character_set_client  = utf8mb4 */ ;
/*!50003 SET character_set_results = utf8mb4 */ ;
/*!50003 SET collation_connection  = utf8mb4_uca1400_ai_ci */ ;
/*!50003 SET @saved_sql_mode       = @@sql_mode */ ;
/*!50003 SET sql_mode              = 'STRICT_TRANS_TABLES,ERROR_FOR_DIVISION_BY_ZERO,NO_AUTO_CREATE_USER,NO_ENGINE_SUBSTITUTION' */ ;
DELIMITER ;;
/*!50003 CREATE*/ /*!50017 DEFINER=`root`@`localhost`*/ /*!50003 TRIGGER before_insert_rol
BEFORE INSERT ON rol
FOR EACH ROW
BEGIN
  IF NEW.codigo IS NULL OR NEW.codigo = '' THEN
    SET NEW.codigo = CONCAT('ROL-', DATE_FORMAT(NOW(), '%Y%m%d%H%i%s'));
  END IF;
END */;;
DELIMITER ;
/*!50003 SET sql_mode              = @saved_sql_mode */ ;
/*!50003 SET character_set_client  = @saved_cs_client */ ;
/*!50003 SET character_set_results = @saved_cs_results */ ;
/*!50003 SET collation_connection  = @saved_col_connection */ ;

--
-- Table structure for table `subparcela`
--

DROP TABLE IF EXISTS `subparcela`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `subparcela` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `conglomerado_id` int(11) NOT NULL,
  `codigo` varchar(10) NOT NULL,
  `latitud` decimal(10,6) NOT NULL,
  `longitud` decimal(10,6) NOT NULL,
  `altitud` decimal(8,2) DEFAULT NULL,
  `fecha_creacion` datetime DEFAULT current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `codigo` (`codigo`),
  KEY `conglomerado_id` (`conglomerado_id`),
  CONSTRAINT `subparcela_ibfk_1` FOREIGN KEY (`conglomerado_id`) REFERENCES `conglomerado` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `subparcela`
--

LOCK TABLES `subparcela` WRITE;
/*!40000 ALTER TABLE `subparcela` DISABLE KEYS */;
set autocommit=0;
/*!40000 ALTER TABLE `subparcela` ENABLE KEYS */;
UNLOCK TABLES;
commit;
/*!50003 SET @saved_cs_client      = @@character_set_client */ ;
/*!50003 SET @saved_cs_results     = @@character_set_results */ ;
/*!50003 SET @saved_col_connection = @@collation_connection */ ;
/*!50003 SET character_set_client  = utf8mb4 */ ;
/*!50003 SET character_set_results = utf8mb4 */ ;
/*!50003 SET collation_connection  = utf8mb4_uca1400_ai_ci */ ;
/*!50003 SET @saved_sql_mode       = @@sql_mode */ ;
/*!50003 SET sql_mode              = 'STRICT_TRANS_TABLES,ERROR_FOR_DIVISION_BY_ZERO,NO_AUTO_CREATE_USER,NO_ENGINE_SUBSTITUTION' */ ;
DELIMITER ;;
/*!50003 CREATE*/ /*!50017 DEFINER=`root`@`localhost`*/ /*!50003 TRIGGER before_insert_subparcela
BEFORE INSERT ON subparcela
FOR EACH ROW
BEGIN
  
  IF NEW.latitud IS NULL OR NEW.longitud IS NULL THEN
    SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'Latitud y longitud son obligatorias';
  END IF;
END */;;
DELIMITER ;
/*!50003 SET sql_mode              = @saved_sql_mode */ ;
/*!50003 SET character_set_client  = @saved_cs_client */ ;
/*!50003 SET character_set_results = @saved_cs_results */ ;
/*!50003 SET collation_connection  = @saved_col_connection */ ;

--
-- Table structure for table `tipos_documento`
--

DROP TABLE IF EXISTS `tipos_documento`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `tipos_documento` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `nombre` varchar(50) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `nombre` (`nombre`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `tipos_documento`
--

LOCK TABLES `tipos_documento` WRITE;
/*!40000 ALTER TABLE `tipos_documento` DISABLE KEYS */;
set autocommit=0;
INSERT INTO `tipos_documento` VALUES
(1,'Cédula de Ciudadanía'),
(3,'Cédula de Extranjería'),
(4,'Pasaporte'),
(2,'Tarjeta de Identidad');
/*!40000 ALTER TABLE `tipos_documento` ENABLE KEYS */;
UNLOCK TABLES;
commit;

--
-- Table structure for table `usuarios`
--

DROP TABLE IF EXISTS `usuarios`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `usuarios` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `nombres` varchar(100) NOT NULL,
  `apellidos` varchar(100) NOT NULL,
  `tipo_documento_id` int(11) NOT NULL,
  `numero_documento` varchar(30) NOT NULL,
  `direccion` varchar(150) DEFAULT NULL,
  `celular` varchar(15) DEFAULT NULL,
  `estudios` text DEFAULT NULL,
  `correo` varchar(100) NOT NULL,
  `rol` enum('usuario','administrador') DEFAULT 'usuario',
  `estado` enum('activo','inactivo') DEFAULT 'activo',
  `fecha_creacion` datetime DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `numero_documento` (`numero_documento`),
  UNIQUE KEY `correo` (`correo`),
  UNIQUE KEY `numero_documento_2` (`numero_documento`),
  UNIQUE KEY `correo_2` (`correo`),
  UNIQUE KEY `numero_documento_3` (`numero_documento`),
  UNIQUE KEY `correo_3` (`correo`),
  UNIQUE KEY `numero_documento_4` (`numero_documento`),
  UNIQUE KEY `correo_4` (`correo`),
  KEY `tipo_documento_id` (`tipo_documento_id`),
  CONSTRAINT `usuarios_ibfk_1` FOREIGN KEY (`tipo_documento_id`) REFERENCES `tipos_documento` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `usuarios`
--

LOCK TABLES `usuarios` WRITE;
/*!40000 ALTER TABLE `usuarios` DISABLE KEYS */;
set autocommit=0;
INSERT INTO `usuarios` VALUES
(1,'Walter','Avila',1,'1010101010','Udi','3155555555','sistemas','wavila@gmail.com','usuario','activo','2025-11-09 20:22:58'),
(2,'Eduardo','Hernandez Duran',1,'1100221100','Avenida siempre viva','3164150038','sistemas','ehd2@gmail.com','usuario','activo','2025-11-09 20:38:21'),
(3,'Eduardo Manuel','Duran ',1,'1234567098','la casa mia y ya','3164150030','sistemas','ehd1@gmail.com','usuario','activo','2025-11-09 20:56:27');
/*!40000 ALTER TABLE `usuarios` ENABLE KEYS */;
UNLOCK TABLES;
commit;
/*!50003 SET @saved_cs_client      = @@character_set_client */ ;
/*!50003 SET @saved_cs_results     = @@character_set_results */ ;
/*!50003 SET @saved_col_connection = @@collation_connection */ ;
/*!50003 SET character_set_client  = utf8mb4 */ ;
/*!50003 SET character_set_results = utf8mb4 */ ;
/*!50003 SET collation_connection  = utf8mb4_uca1400_ai_ci */ ;
/*!50003 SET @saved_sql_mode       = @@sql_mode */ ;
/*!50003 SET sql_mode              = 'STRICT_TRANS_TABLES,ERROR_FOR_DIVISION_BY_ZERO,NO_AUTO_CREATE_USER,NO_ENGINE_SUBSTITUTION' */ ;
DELIMITER ;;
/*!50003 CREATE*/ /*!50017 DEFINER=`root`@`localhost`*/ /*!50003 TRIGGER before_insert_usuarios
BEFORE INSERT ON usuarios
FOR EACH ROW
BEGIN
  
  SET NEW.correo = LOWER(NEW.correo);
END */;;
DELIMITER ;
/*!50003 SET sql_mode              = @saved_sql_mode */ ;
/*!50003 SET character_set_client  = @saved_cs_client */ ;
/*!50003 SET character_set_results = @saved_cs_results */ ;
/*!50003 SET collation_connection  = @saved_col_connection */ ;
/*!50003 SET @saved_cs_client      = @@character_set_client */ ;
/*!50003 SET @saved_cs_results     = @@character_set_results */ ;
/*!50003 SET @saved_col_connection = @@collation_connection */ ;
/*!50003 SET character_set_client  = utf8mb4 */ ;
/*!50003 SET character_set_results = utf8mb4 */ ;
/*!50003 SET collation_connection  = utf8mb4_uca1400_ai_ci */ ;
/*!50003 SET @saved_sql_mode       = @@sql_mode */ ;
/*!50003 SET sql_mode              = 'STRICT_TRANS_TABLES,ERROR_FOR_DIVISION_BY_ZERO,NO_AUTO_CREATE_USER,NO_ENGINE_SUBSTITUTION' */ ;
DELIMITER ;;
/*!50003 CREATE*/ /*!50017 DEFINER=`root`@`localhost`*/ /*!50003 TRIGGER after_insert_usuarios
AFTER INSERT ON usuarios
FOR EACH ROW
BEGIN
  INSERT INTO auditoria (tabla, accion, registro_id, usuario, descripcion)
  VALUES ('usuarios', 'INSERT', NEW.id, NEW.correo, 'Nuevo usuario creado');
END */;;
DELIMITER ;
/*!50003 SET sql_mode              = @saved_sql_mode */ ;
/*!50003 SET character_set_client  = @saved_cs_client */ ;
/*!50003 SET character_set_results = @saved_cs_results */ ;
/*!50003 SET collation_connection  = @saved_col_connection */ ;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*M!100616 SET NOTE_VERBOSITY=@OLD_NOTE_VERBOSITY */;

-- Dump completed on 2025-11-09 18:28:55
