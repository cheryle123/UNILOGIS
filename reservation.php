<?php
require 'config.php';
session_start();
if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_SESSION['user_id'])) {
    $logement_id = $_POST['logement_id'];
    $date_debut = $_POST['date_debut'];
    $date_fin = $_POST['date_fin'];
    $stmt = $pdo->prepare("INSERT INTO reservations (user_id, logement_id, date_debut, date_fin) VALUES (?, ?, ?, ?)");
    $stmt->execute([$_SESSION['user_id'], $logement_id, $date_debut, $date_fin]);
    echo "Réservation enregistrée";
}
?>