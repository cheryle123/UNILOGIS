<?php
// config.php
$host = 'localhost';
$db   = 'unilogis';
$port = '5432';
$charset = 'utf8';
$user = 'postgres'; // ton utilisateur PostgreSQL
$pass = '1534';     // ton mot de passe PostgreSQL

try {
    $pdo = new PDO("pgsql:host=$host;port=$port;dbname=$db;options='--client_encoding=$charset'", $user, $pass);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch (PDOException $e) {
    die("Erreur de connexion à la base de données : " . $e->getMessage());
}
?>