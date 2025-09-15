<?php
// admin_valider_reservation.php
require 'config.php';
session_start();
// Vérifie que l'utilisateur est admin...
$reservation_id = $_GET['id'];
$stmt = $pdo->prepare("UPDATE reservations SET statut='approuvee' WHERE id=?");
$stmt->execute([$reservation_id]);
echo "Réservation validée. L'étudiant peut maintenant payer.";
?>