<?php
require 'config.php';
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $nom = $_POST['nom'];
    $prenom = $_POST['prenom'];
    $email = $_POST['email'];
    $message = $_POST['message'];
    $stmt = $pdo->prepare("INSERT INTO messages (nom, prenom, email, message) VALUES (?, ?, ?, ?)");
    $stmt->execute([$nom, $prenom, $email, $message]);
    echo "Message envoyé";
}
?>