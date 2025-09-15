<?php
session_start();
require 'config.php';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $email = trim($_POST['email'] ?? '');
    $mot_de_passe = $_POST['mot_de_passe'] ?? '';

    if ($email && $mot_de_passe) {
        $stmt = $pdo->prepare("SELECT * FROM users WHERE email = ?");
        $stmt->execute([$email]);
        $user = $stmt->fetch();

        if ($user && password_verify($mot_de_passe, $user['mot_de_passe'])) {
            $_SESSION['user_id'] = $user['id'];
            $_SESSION['user_nom'] = $user['nom'];
            $_SESSION['user_role'] = $user['role'];
            header('Location: index.html');
            exit();
        } else {
            // Mauvais identifiants
            header('Location: connexion.html?error=1');
            exit();
        }
    } else {
        // Champs manquants
        header('Location: connexion.html?error=2');
        exit();
    }
} else {
    header('Location: connexion.html');
    exit();
}
?>