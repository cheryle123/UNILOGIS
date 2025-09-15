<?php
require 'config.php';
// Dans la page de suivi des réservations de l'étudiant
if($reservation['statut'] === 'approuvee') {
    echo '<a href="paiement.php?id='.$reservation['id'].'" class="btn btn-primary">Payer</a>';
} else {
    echo '<span class="badge badge-warning">En attente de validation</span>';
}
?>