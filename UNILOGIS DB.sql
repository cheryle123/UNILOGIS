-- Création de la base
CREATE DATABASE IF NOT EXISTS unilogis CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE unilogis;

-- Table des utilisateurs (étudiants, admins, etc.)
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nom VARCHAR(100) NOT NULL,
    prenom VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    telephone VARCHAR(30),
    mot_de_passe VARCHAR(255) NOT NULL,
    role ENUM('etudiant','admin') DEFAULT 'etudiant',
    statut ENUM('actif','suspendu') DEFAULT 'actif',
    date_inscription DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Table des logements
CREATE TABLE logements (
    id INT AUTO_INCREMENT PRIMARY KEY,
    titre VARCHAR(150) NOT NULL,
    description TEXT,
    adresse VARCHAR(255),
    ville VARCHAR(100),
    prix INT NOT NULL,
    type ENUM('studio','appartement','chambre','colocation') NOT NULL,
    superficie INT,
    disponibilite ENUM('disponible','bientot','indisponible') DEFAULT 'disponible',
    image VARCHAR(255),
    date_ajout DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Table des réservations
CREATE TABLE reservations (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    logement_id INT NOT NULL,
    date_debut DATE NOT NULL,
    date_fin DATE,
    statut ENUM('en_attente','approuvee','refusee','terminee') DEFAULT 'en_attente',
    montant INT,
    date_reservation DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (logement_id) REFERENCES logements(id)
);

-- Table des messages de contact
CREATE TABLE messages (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nom VARCHAR(100) NOT NULL,
    prenom VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL,
    telephone VARCHAR(30),
    sujet VARCHAR(100),
    statut_etudiant VARCHAR(50),
    message TEXT NOT NULL,
    newsletter BOOLEAN DEFAULT 0,
    date_envoi DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Table des favoris (logements favoris par utilisateur)
CREATE TABLE favoris (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    logement_id INT NOT NULL,
    date_ajout DATETIME DEFAULT CURRENT_TIMESTAMP,
    UNIQUE KEY unique_favori (user_id, logement_id),
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (logement_id) REFERENCES logements(id)
);

-- Table des admins (optionnel si tu veux séparer)
-- (Sinon, gère-les via la colonne 'role' de la table users)

-- Table des notifications (optionnel)
CREATE TABLE notifications (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    contenu TEXT NOT NULL,
    lu BOOLEAN DEFAULT 0,
    date_envoi DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id)
);

-- Table des documents (pour gestion des pièces justificatives)
CREATE TABLE documents (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    nom_fichier VARCHAR(255) NOT NULL,
    type_doc VARCHAR(100),
    url VARCHAR(255),
    date_upload DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id)
);

-- Table des avis/testimonials
CREATE TABLE avis (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    logement_id INT,
    note INT CHECK (note BETWEEN 1 AND 5),
    commentaire TEXT,
    date_avis DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (logement_id) REFERENCES logements(id)
);