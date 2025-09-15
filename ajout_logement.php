<?php
require 'config.php';
session_start();
if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_SESSION['user_id'])) {
    // Vérifie que l'utilisateur est admin
    $stmt = $pdo->prepare("SELECT role FROM users WHERE id = ?");
    $stmt->execute([$_SESSION['user_id']]);
    $user = $stmt->fetch();
    if ($user && $user['role'] === 'admin') {
        $titre = $_POST['titre'];
        $description = $_POST['description'];
        $prix = $_POST['prix'];
        $stmt = $pdo->prepare("INSERT INTO logements (titre, description, prix) VALUES (?, ?, ?)");
        $stmt->execute([$titre, $description, $prix]);
        echo "Logement ajouté";
    }
}
?>