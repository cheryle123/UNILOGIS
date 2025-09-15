// Attendre que le DOM soit chargé
document.addEventListener('DOMContentLoaded', function() {
    // Récupération des éléments du formulaire
    const form = document.getElementById('inscriptionForm');
    const submitBtn = document.querySelector('.submit-btn');
    const inputs = form.querySelectorAll('input[required]');
    const selects = form.querySelectorAll('select[required]');
    
    // Configuration des filières par département
    const filieresByDepartement = {
        'informatique': [
            { value: 'genie-logiciel', text: 'Génie Logiciel' },
            { value: 'reseaux-telecom', text: 'Réseaux et Télécommunications' },
            { value: 'systemes-info', text: 'Systèmes d\'Information' },
            { value: 'intelligence-artificielle', text: 'Intelligence Artificielle' },
            { value: 'cybersecurite', text: 'Cybersécurité' }
        ],
        'mathematiques': [
            { value: 'maths-appliquees', text: 'Mathématiques Appliquées' },
            { value: 'statistiques', text: 'Statistiques' },
            { value: 'maths-pures', text: 'Mathématiques Pures' }
        ],
        'physique': [
            { value: 'physique-theorique', text: 'Physique Théorique' },
            { value: 'physique-appliquee', text: 'Physique Appliquée' },
            { value: 'astrophysique', text: 'Astrophysique' }
        ],
        'chimie': [
            { value: 'chimie-organique', text: 'Chimie Organique' },
            { value: 'chimie-inorganique', text: 'Chimie Inorganique' },
            { value: 'biochimie', text: 'Biochimie' }
        ],
        'biologie': [
            { value: 'biologie-moleculaire', text: 'Biologie Moléculaire' },
            { value: 'ecologie', text: 'Écologie' },
            { value: 'genetique', text: 'Génétique' }
        ],
        'economie': [
            { value: 'economie-gestion', text: 'Économie et Gestion' },
            { value: 'finance', text: 'Finance' },
            { value: 'commerce-international', text: 'Commerce International' }
        ],
        'droit': [
            { value: 'droit-prive', text: 'Droit Privé' },
            { value: 'droit-public', text: 'Droit Public' },
            { value: 'droit-international', text: 'Droit International' }
        ],
        'lettres': [
            { value: 'litterature-francaise', text: 'Littérature Française' },
            { value: 'linguistique', text: 'Linguistique' },
            { value: 'langues-etrangeres', text: 'Langues Étrangères' }
        ],
        'histoire': [
            { value: 'histoire-ancienne', text: 'Histoire Ancienne' },
            { value: 'histoire-moderne', text: 'Histoire Moderne' },
            { value: 'histoire-contemporaine', text: 'Histoire Contemporaine' }
        ],
        'geographie': [
            { value: 'geographie-physique', text: 'Géographie Physique' },
            { value: 'geographie-humaine', text: 'Géographie Humaine' },
            { value: 'cartographie', text: 'Cartographie' }
        ]
    };

    // Validation en temps réel
    function validateField(field) {
        const formGroup = field.closest('.form-group');
        const value = field.value.trim();
        let isValid = true;
        let errorMessage = '';

        // Supprimer les messages d'erreur existants
        const existingError = formGroup.querySelector('.error-message');
        if (existingError) {
            existingError.remove();
        }

        // Validation selon le type de champ
        if (field.hasAttribute('required') && !value) {
            isValid = false;
            errorMessage = 'Ce champ est obligatoire';
        } else if (field.name === 'nom' || field.name === 'prenom') {
            if (value && !/^[a-zA-ZÀ-ÿ\s-']{2,}$/.test(value)) {
                isValid = false;
                errorMessage = 'Veuillez entrer un nom valide (au moins 2 caractères)';
            }
        } else if (field.name === 'matricule') {
            if (value && !/^[A-Z0-9]{6,}$/.test(value.toUpperCase())) {
                isValid = false;
                errorMessage = 'Le matricule doit contenir au moins 6 caractères alphanumériques';
            }
        } else if (field.name === 'password') {
            if (value && value.length < 8) {
                isValid = false;
                errorMessage = 'Le mot de passe doit contenir au moins 8 caractères';
            } else if (value && !/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(value)) {
                isValid = false;
                errorMessage = 'Le mot de passe doit contenir au moins une minuscule, une majuscule et un chiffre';
            }
            // Revalider la confirmation si elle existe
            const confirmField = document.getElementById('confirmPassword');
            if (confirmField.value) {
                setTimeout(() => validateField(confirmField), 100);
            }
        } else if (field.name === 'confirmPassword') {
            const passwordField = document.getElementById('password');
            if (value && value !== passwordField.value) {
                isValid = false;
                errorMessage = 'Les mots de passe ne correspondent pas';
            }
        }

        // Appliquer les styles de validation
        formGroup.classList.remove('error', 'success');
        if (!isValid) {
            formGroup.classList.add('error');
            const errorDiv = document.createElement('div');
            errorDiv.className = 'error-message';
            errorDiv.textContent = errorMessage;
            formGroup.appendChild(errorDiv);
        } else if (value) {
            formGroup.classList.add('success');
        }

        return isValid;
    }

    // Mettre à jour les filières selon le département sélectionné
    function updateFilieres() {
        const departementSelect = document.getElementById('departement');
        const filiereSelect = document.getElementById('filiere');
        const selectedDepartement = departementSelect.value;

        // Vider les options de filière
        filiereSelect.innerHTML = '<option value="">Sélectionnez votre filière</option>';

        if (selectedDepartement && filieresByDepartement[selectedDepartement]) {
            filieresByDepartement[selectedDepartement].forEach(filiere => {
                const option = document.createElement('option');
                option.value = filiere.value;
                option.textContent = filiere.text;
                filiereSelect.appendChild(option);
            });
            filiereSelect.disabled = false;
        } else {
            filiereSelect.disabled = true;
        }

        // Réinitialiser la validation de la filière
        const filiereFormGroup = filiereSelect.closest('.form-group');
        filiereFormGroup.classList.remove('error', 'success');
    }

    // Vérifier si le formulaire est valide
    function checkFormValidity() {
        let isFormValid = true;

        // Vérifier tous les champs requis
        [...inputs, ...selects].forEach(field => {
            if (!validateField(field)) {
                isFormValid = false;
            }
        });

        // Activer/désactiver le bouton de soumission
        submitBtn.disabled = !isFormValid;
        return isFormValid;
    }

    // Ajouter des écouteurs d'événements pour la validation en temps réel
    inputs.forEach(input => {
        input.addEventListener('blur', () => validateField(input));
        input.addEventListener('input', () => {
            // Validation en temps réel avec un délai
            clearTimeout(input.validationTimeout);
            input.validationTimeout = setTimeout(() => {
                validateField(input);
                checkFormValidity();
            }, 300);
        });
    });

    selects.forEach(select => {
        select.addEventListener('change', () => {
            validateField(select);
            checkFormValidity();
        });
    });

    // Écouteur spécial pour le département
    document.getElementById('departement').addEventListener('change', updateFilieres);

    // Animation des champs au focus
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.style.transform = 'scale(1.02)';
            this.parentElement.style.transition = 'transform 0.2s ease';
        });

        input.addEventListener('blur', function() {
            this.parentElement.style.transform = 'scale(1)';
        });
    });

    // Animation des selects
    selects.forEach(select => {
        select.addEventListener('focus', function() {
            this.parentElement.style.transform = 'scale(1.02)';
            this.parentElement.style.transition = 'transform 0.2s ease';
        });

        select.addEventListener('blur', function() {
            this.parentElement.style.transform = 'scale(1)';
        });
    });

    // Gestion de la soumission du formulaire
    form.addEventListener('submit', function(e) {
        
        // Validation finale
        if (!checkFormValidity()) {
            e.preventDefault();
            // Faire défiler vers le premier champ avec erreur
            const firstError = form.querySelector('.form-group.error');
            if (firstError) {
                firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
            return;
        }

        // Animation de chargement
        submitBtn.classList.add('loading');
        submitBtn.textContent = 'Inscription en cours...';
        submitBtn.disabled = true;

        // Simuler l'envoi des données
        // setTimeout(() => {
        //     // Récupérer les données du formulaire
        //     const formData = new FormData(form);
        //     const data = Object.fromEntries(formData.entries());

        //     // Afficher les données dans la console (pour le développement)
        //     console.log('Données d\'inscription:', data);

        //     // Simulation d'une réponse réussie
        //     showSuccessMessage();
        // }, 2000);
    });

    // Afficher un message de succès
    function showSuccessMessage() {
        const container = document.querySelector('.form-container');
        
        container.innerHTML = `
            <div style="text-align: center; padding: 40px 20px;">
                <div style="width: 64px; height: 64px; background: linear-gradient(135deg, #10B981 0%, #059669 100%); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 24px; box-shadow: 0 4px 12px rgba(16, 185, 129, 0.3);">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M20 6L9 17L4 12" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                </div>
                <h2 style="font-size: 24px; font-weight: 700; color: #10B981; margin-bottom: 12px;">Inscription réussie !</h2>
                <p style="font-size: 14px; color: #6B7280; margin-bottom: 24px;">Votre demande d'inscription à UNILOGIS a été soumise avec succès. Vous recevrez une confirmation par email sous peu.</p>
                <button onclick="location.reload()" style="padding: 12px 24px; background: linear-gradient(135deg, #8B5CF6 0%, #7C3AED 100%); color: white; border: none; border-radius: 8px; font-size: 14px; font-weight: 600; cursor: pointer;">Nouvelle inscription</button>
            </div>
        `;
    }

    // Animation d'entrée pour les éléments du formulaire
    function animateFormElements() {
        const elements = form.querySelectorAll('.form-group');
        elements.forEach((element, index) => {
            element.style.opacity = '0';
            element.style.transform = 'translateY(20px)';
            
            setTimeout(() => {
                element.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }, index * 100);
        });
    }

    // Initialisation
    updateFilieres();
    checkFormValidity();
    animateFormElements();

    // Formatage automatique du matricule
    document.getElementById('matricule').addEventListener('input', function(e) {
        let value = e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, '');
        e.target.value = value;
    });

    // Formatage automatique des noms (première lettre en majuscule)
    ['nom', 'prenom'].forEach(fieldName => {
        document.getElementById(fieldName).addEventListener('input', function(e) {
            let value = e.target.value;
            // Capitaliser la première lettre de chaque mot
            value = value.replace(/\b\w/g, l => l.toUpperCase());
            e.target.value = value;
        });
    });
});

// Fonction globale pour basculer la visibilité des mots de passe
function togglePassword(fieldId) {
    const field = document.getElementById(fieldId);
    const button = field.parentElement.querySelector('.password-toggle');
    const eyeIcon = button.querySelector('.eye-icon');
    
    if (field.type === 'password') {
        field.type = 'text';
        // Changer l'icône pour montrer que le mot de passe est visible
        eyeIcon.innerHTML = `
            <path d="M17.94 17.94C16.2 19.73 14.21 20.82 12 20.82C7.03 20.82 3 16.79 3 11.82C3 9.61 4.09 7.62 5.88 5.94L17.94 17.94Z" stroke="#9CA3AF" stroke-width="2"/>
            <path d="M9.9 4.24C10.59 4.07 11.3 4 12 4C19 4 23 12 23 12C22.393 13.1 21.68 14.12 20.88 15.07L9.9 4.24Z" stroke="#9CA3AF" stroke-width="2"/>
            <line x1="1" y1="1" x2="23" y2="23" stroke="#9CA3AF" stroke-width="2"/>
        `;
    } else {
        field.type = 'password';
        // Remettre l'icône d'œil normal
        eyeIcon.innerHTML = `
            <path d="M1 12S5 4 12 4S23 12 23 12S19 20 12 20S1 12 1 12Z" stroke="#9CA3AF" stroke-width="2"/>
            <circle cx="12" cy="12" r="3" stroke="#9CA3AF" stroke-width="2"/>
        `;
    }
}