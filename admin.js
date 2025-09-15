// Attendre que le DOM soit chargé
document.addEventListener('DOMContentLoaded', function() {
    
    // Menu mobile toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });
    }
    
    // Smooth scrolling pour les liens d'ancrage
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Animation des cartes au scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observer les cartes pour l'animation
    const cards = document.querySelectorAll('.service-card, .testimonial-card, .housing-card, .stat-item');
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
    
    // Fonctionnalité des filtres
    const filterBtn = document.querySelector('.filter-btn');
    const categorySelect = document.getElementById('category');
    const housingCards = document.querySelectorAll('.housing-card');
    
    if (filterBtn && categorySelect) {
        filterBtn.addEventListener('click', function() {
            const selectedCategory = categorySelect.value;
            
            // Animation de chargement
            filterBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Filtrage...';
            filterBtn.disabled = true;
            
            setTimeout(() => {
                // Simuler le filtrage (dans une vraie app, cela ferait un appel API)
                housingCards.forEach(card => {
                    if (selectedCategory === '' || card.dataset.category === selectedCategory) {
                        card.style.display = 'block';
                        card.style.animation = 'fadeIn 0.5s ease';
                    } else {
                        card.style.display = 'none';
                    }
                });
                
                // Mettre à jour le compteur
                const visibleCards = Array.from(housingCards).filter(card => 
                    card.style.display !== 'none'
                ).length;
                
                const countElement = document.querySelector('.housing-section > p');
                if (countElement) {
                    countElement.textContent = `${visibleCards} logement${visibleCards > 1 ? 's' : ''} trouvé${visibleCards > 1 ? 's' : ''}`;
                }
                
                // Restaurer le bouton
                filterBtn.innerHTML = 'Appliquer les filtres';
                filterBtn.disabled = false;
            }, 1000);
        });
    }
    
    // Animation des statistiques (compteur animé)
    const statNumbers = document.querySelectorAll('.stat-number');
    
    function animateCounter(element) {
        const target = parseInt(element.textContent.replace(/\D/g, ''));
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;
        
        const timer = setInterval(() => {
            current += step;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            
            if (element.textContent.includes('+')) {
                element.textContent = Math.floor(current) + '+';
            } else {
                element.textContent = Math.floor(current);
            }
        }, 16);
    }
    
    // Observer pour déclencher l'animation des compteurs
    const statsObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                statsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    statNumbers.forEach(stat => {
        statsObserver.observe(stat);
    });
    
    // Effet parallax léger sur la section hero
    const hero = document.querySelector('.hero');
    if (hero) {
        window.addEventListener('scroll', function() {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.5;
            hero.style.transform = `translateY(${rate}px)`;
        });
    }
    
    // Boutons "Voir détails" des logements
    const detailButtons = document.querySelectorAll('.housing-card .btn-outline');
    detailButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Animation du bouton
            const originalText = this.textContent;
            this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Chargement...';
            this.disabled = true;
            
            setTimeout(() => {
                // Simuler une action (dans une vraie app, cela ouvrirait une modal ou redirigerait)
                alert('Fonctionnalité à implémenter : affichage des détails du logement');
                
                // Restaurer le bouton
                this.textContent = originalText;
                this.disabled = false;
            }, 1500);
        });
    });
    
    // Effet hover sur les cartes de service
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Validation et animation des boutons CTA
    const ctaButtons = document.querySelectorAll('.hero-buttons .btn');
    ctaButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Effet de ripple
            const ripple = document.createElement('span');
            ripple.classList.add('ripple');
            this.appendChild(ripple);
            
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
            ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
            
            // Action selon le bouton
            if (this.textContent.includes('Découvrir')) {
                document.querySelector('.student-housing').scrollIntoView({
                    behavior: 'smooth'
                });
            } else {
                document.querySelector('.services').scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Lazy loading des images (si des vraies images étaient présentes)
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    observer.unobserve(img);
                }
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
    
    // Gestion du scroll pour le header
    let lastScrollTop = 0;
    const header = document.querySelector('.header');
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > lastScrollTop && scrollTop > 100) {
            // Scroll vers le bas
            header.style.transform = 'translateY(-100%)';
        } else {
            // Scroll vers le haut
            header.style.transform = 'translateY(0)';
        }
        
        lastScrollTop = scrollTop;
    });
});

// Styles CSS pour les animations JavaScript
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from { opacity: 0; transform: translateY(20px); }
        to { opacity: 1; transform: translateY(0); }
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.3);
        transform: scale(0);
        animation: ripple-animation 0.6s linear;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    .header {
        transition: transform 0.3s ease;
    }
    
    .nav-menu.active {
        display: block;
    }
    
    .lazy {
        opacity: 0;
        transition: opacity 0.3s;
    }
    
    .lazy.loaded {
        opacity: 1;
    }
`;

document.head.appendChild(style);



// ===== FONCTIONNALITÉS POUR LA PAGE DE LOGEMENTS =====

// Données des logements pour les détails
const housingData = {
    'chambre-1': {
        title: 'Chambre Standard',
        price: '350€/mois',
        location: 'Résidence Universitaire Centre',
        availability: 'Disponible',
        description: 'Chambre confortable de 12m² dans une résidence universitaire moderne. Idéale pour les étudiants recherchant un logement abordable avec tous les services inclus.',
        features: [
            'WiFi haut débit inclus',
            'Salle de bain partagée (2 personnes)',
            'Cuisine commune équipée',
            'Laverie sur place',
            'Salle d\'étude commune',
            'Sécurité 24h/24'
        ],
        monthlyRent: 350
    },
    'chambre-2': {
        title: 'Chambre Premium',
        price: '380€/mois',
        location: 'Résidence Universitaire Nord',
        availability: 'Disponible',
        description: 'Chambre premium de 15m² avec salle de bain privée. Parfaite pour les étudiants souhaitant plus d\'intimité tout en bénéficiant de la vie en résidence.',
        features: [
            'WiFi haut débit inclus',
            'Salle de bain privée',
            'Cuisine commune équipée',
            'Laverie sur place',
            'Espace de travail personnel',
            'Parking disponible'
        ],
        monthlyRent: 380
    },
    'studio-1': {
        title: 'Studio Centre-ville',
        price: '520€/mois',
        location: 'Centre-ville, proche transports',
        availability: 'Disponible',
        description: 'Studio moderne de 25m² entièrement équipé au cœur du centre-ville. Idéal pour les étudiants souhaitant une totale autonomie avec tous les commerces à proximité.',
        features: [
            'Kitchenette entièrement équipée',
            'Salle de bain privée avec douche',
            'WiFi haut débit inclus',
            'Proche transports en commun',
            'Commerces à proximité',
            'Chauffage individuel'
        ],
        monthlyRent: 520
    },
    'studio-2': {
        title: 'Studio Campus',
        price: '480€/mois',
        location: 'Campus universitaire',
        availability: 'Bientôt disponible',
        description: 'Studio de 22m² situé directement sur le campus universitaire. Parfait pour les étudiants souhaitant être au plus près de leurs cours avec un parking inclus.',
        features: [
            'Kitchenette équipée',
            'Salle de bain privée',
            'WiFi haut débit inclus',
            'Parking inclus',
            'Accès direct au campus',
            'Laverie commune'
        ],
        monthlyRent: 480
    },
    't2-1': {
        title: 'T2 Moderne',
        price: '750€/mois',
        location: 'Quartier étudiant',
        availability: 'Disponible',
        description: 'Appartement T2 de 45m² moderne et lumineux, parfait pour la colocation. Situé dans un quartier étudiant dynamique avec tous les services à proximité.',
        features: [
            'Salon spacieux de 20m²',
            'Cuisine entièrement équipée',
            '2 chambres de 10m² chacune',
            'Salle de bain avec baignoire',
            'Balcon avec vue dégagée',
            'Chauffage central'
        ],
        monthlyRent: 750
    },
    't2-2': {
        title: 'T2 Rénové',
        price: '680€/mois',
        location: 'Proche université',
        availability: 'Disponible',
        description: 'Appartement T2 de 42m² récemment rénové, idéal pour 2 colocataires. Proche de l\'université avec un balcon et tous les équipements modernes.',
        features: [
            'Récemment rénové',
            'Balcon de 5m²',
            'Lave-linge inclus',
            'Cuisine équipée moderne',
            '2 chambres confortables',
            'Proche université (10min à pied)'
        ],
        monthlyRent: 680
    },
    't3-1': {
        title: 'T3 Spacieux',
        price: '950€/mois',
        location: 'Centre-ville',
        availability: 'Disponible',
        description: 'Grand appartement T3 de 65m² au centre-ville, parfait pour une colocation à 3. Avec 2 salles de bain et un grand salon pour le confort de tous.',
        features: [
            'Grand salon de 25m²',
            '3 chambres de 12m² chacune',
            '2 salles de bain complètes',
            'Cuisine équipée avec lave-vaisselle',
            'Balcon avec vue sur la ville',
            'Cave de rangement'
        ],
        monthlyRent: 950
    },
    't3-2': {
        title: 'T3 Lumineux',
        price: '890€/mois',
        location: 'Quartier résidentiel',
        availability: 'Bientôt disponible',
        description: 'Appartement T3 de 60m² dans un quartier résidentiel calme. Avec vue sur jardin et parking privé, idéal pour les étudiants recherchant la tranquillité.',
        features: [
            'Vue sur jardin',
            'Parking privé inclus',
            '3 chambres lumineuses',
            'Salon avec grande baie vitrée',
            'Cuisine américaine équipée',
            'Quartier calme et résidentiel'
        ],
        monthlyRent: 890
    }
};

// Fonctionnalités spécifiques à la page de logements
if (window.location.pathname.includes('logements.html')) {
    
    // Variables globales pour la page de logements
    let currentHousingId = null;
    let currentReservation = null;
    
    // Initialisation des fonctionnalités de logements
    function initHousingPage() {
        initFilters();
        initHousingModals();
        initReservationSystem();
        initLoginButton();
    }
    
    // Système de filtres
    function initFilters() {
        const applyFiltersBtn = document.querySelector('.apply-filters');
        const typeFilter = document.getElementById('type-filter');
        const priceFilter = document.getElementById('price-filter');
        const availabilityFilter = document.getElementById('availability-filter');
        
        if (applyFiltersBtn) {
            applyFiltersBtn.addEventListener('click', function() {
                applyFilters();
            });
        }
        
        // Filtrage en temps réel
        [typeFilter, priceFilter, availabilityFilter].forEach(filter => {
            if (filter) {
                filter.addEventListener('change', applyFilters);
            }
        });
    }
    
    function applyFilters() {
        const typeFilter = document.getElementById('type-filter').value;
        const priceFilter = document.getElementById('price-filter').value;
        const availabilityFilter = document.getElementById('availability-filter').value;
        
        const housingCards = document.querySelectorAll('.housing-card');
        let visibleCount = 0;
        
        housingCards.forEach(card => {
            const cardType = card.dataset.type;
            const cardPrice = parseInt(card.dataset.price);
            const cardAvailability = card.dataset.availability;
            
            let showCard = true;
            
            // Filtre par type
            if (typeFilter && cardType !== typeFilter) {
                showCard = false;
            }
            
            // Filtre par prix
            if (priceFilter && cardPrice > parseInt(priceFilter)) {
                showCard = false;
            }
            
            // Filtre par disponibilité
            if (availabilityFilter && cardAvailability !== availabilityFilter) {
                showCard = false;
            }
            
            if (showCard) {
                card.style.display = 'block';
                card.style.animation = 'fadeInUp 0.5s ease';
                visibleCount++;
            } else {
                card.style.display = 'none';
            }
        });
        
        // Mettre à jour les compteurs par catégorie
        updateCategoryCounts();
        
        // Animation du bouton
        const applyBtn = document.querySelector('.apply-filters');
        const originalText = applyBtn.innerHTML;
        applyBtn.innerHTML = '<i class="fas fa-check"></i> Filtres appliqués';
        applyBtn.style.backgroundColor = '#10b981';
        
        setTimeout(() => {
            applyBtn.innerHTML = originalText;
            applyBtn.style.backgroundColor = '';
        }, 2000);
    }
    
    function updateCategoryCounts() {
        const categories = document.querySelectorAll('.category-section');
        
        categories.forEach(category => {
            const visibleCards = category.querySelectorAll('.housing-card[style*="block"], .housing-card:not([style*="none"])');
            const count = visibleCards.length;
            
            // Mettre à jour ou créer un compteur
            let countElement = category.querySelector('.category-count');
            if (!countElement) {
                countElement = document.createElement('span');
                countElement.className = 'category-count';
                countElement.style.cssText = 'color: #6b7280; font-weight: normal; font-size: 16px; margin-left: 8px;';
                category.querySelector('h2').appendChild(countElement);
            }
            
            countElement.textContent = `(${count} logement${count > 1 ? 's' : ''})`;
        });
    }
    
    // Système de modales pour les détails des logements
    function initHousingModals() {
        const viewDetailsButtons = document.querySelectorAll('.view-details');
        const modal = document.getElementById('housing-modal');
        const closeButtons = document.querySelectorAll('.modal-close');
        
        viewDetailsButtons.forEach(button => {
            button.addEventListener('click', function() {
                const housingId = this.dataset.id;
                showHousingDetails(housingId);
            });
        });
        
        closeButtons.forEach(button => {
            button.addEventListener('click', closeAllModals);
        });
        
        // Fermer les modales en cliquant à l'extérieur
        document.addEventListener('click', function(e) {
            if (e.target.classList.contains('modal')) {
                closeAllModals();
            }
        });
        
        // Fermer avec la touche Escape
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape') {
                closeAllModals();
            }
        });
    }
    
    function showHousingDetails(housingId) {
        const housing = housingData[housingId];
        if (!housing) return;
        
        currentHousingId = housingId;
        
        // Remplir les détails de la modale
        document.getElementById('modal-title').textContent = housing.title;
        document.getElementById('modal-price').textContent = housing.price;
        document.getElementById('modal-location').textContent = housing.location;
        document.getElementById('modal-availability').textContent = housing.availability;
        
        // Description
        const descriptionElement = document.querySelector('#modal-description p');
        descriptionElement.textContent = housing.description;
        
        // Équipements
        const featuresList = document.querySelector('#modal-features ul');
        featuresList.innerHTML = housing.features.map(feature => 
            `<li><i class="fas fa-check"></i> ${feature}</li>`
        ).join('');
        
        // Bouton de réservation
        const reserveBtn = document.getElementById('reserve-btn');
        if (housing.availability === 'Disponible') {
            reserveBtn.style.display = 'block';
            reserveBtn.onclick = () => showReservationModal(housingId);
        } else {
            reserveBtn.style.display = 'none';
        }
        
        showModal('housing-modal');
    }
    
    // Système de réservation
    function initReservationSystem() {
        const reservationForm = document.getElementById('reservation-form');
        const cancelReservationBtn = document.getElementById('cancel-reservation');
        const cancelPaymentBtn = document.getElementById('cancel-payment');
        const confirmPaymentBtn = document.getElementById('confirm-payment');
        const closeSuccessBtn = document.getElementById('close-success');
        
        if (reservationForm) {
            reservationForm.addEventListener('submit', function(e) {
                e.preventDefault();
                processReservation();
            });
        }
        
        if (cancelReservationBtn) {
            cancelReservationBtn.addEventListener('click', () => {
                closeModal('reservation-modal');
                showModal('housing-modal');
            });
        }
        
        if (cancelPaymentBtn) {
            cancelPaymentBtn.addEventListener('click', () => {
                closeModal('payment-modal');
                showModal('reservation-modal');
            });
        }
        
        if (confirmPaymentBtn) {
            confirmPaymentBtn.addEventListener('click', processPayment);
        }
        
        if (closeSuccessBtn) {
            closeSuccessBtn.addEventListener('click', () => {
                closeAllModals();
                // Optionnel: faire défiler vers le haut
                window.scrollTo({ top: 0, behavior: 'smooth' });
            });
        }
        
        // Calculer le coût total en temps réel
        const durationSelect = document.getElementById('duration');
        if (durationSelect) {
            durationSelect.addEventListener('change', updateTotalCost);
        }
    }
    
    function showReservationModal(housingId) {
        const housing = housingData[housingId];
        if (!housing) return;
        
        currentHousingId = housingId;
        
        document.getElementById('reservation-title').textContent = housing.title;
        document.getElementById('reservation-price').textContent = housing.price;
        document.getElementById('monthly-rent').textContent = housing.monthlyRent + '€';
        document.getElementById('deposit').textContent = housing.monthlyRent + '€';
        
        // Réinitialiser le formulaire
        document.getElementById('reservation-form').reset();
        document.getElementById('total-cost').textContent = '0€';
        
        closeModal('housing-modal');
        showModal('reservation-modal');
    }
    
    function updateTotalCost() {
        const housing = housingData[currentHousingId];
        if (!housing) return;
        
        const duration = parseInt(document.getElementById('duration').value) || 0;
        const monthlyRent = housing.monthlyRent;
        const deposit = monthlyRent; // Caution = 1 mois
        const fees = 50; // Frais de dossier
        
        const totalCost = (monthlyRent * duration) + deposit + fees;
        
        document.getElementById('total-cost').textContent = totalCost + '€';
    }
    
    function processReservation() {
        const formData = new FormData(document.getElementById('reservation-form'));
        const housing = housingData[currentHousingId];
        
        // Validation basique
        const startDate = document.getElementById('start-date').value;
        const duration = document.getElementById('duration').value;
        const studentInfo = document.getElementById('student-info').value;
        
        if (!startDate || !duration || !studentInfo) {
            alert('Veuillez remplir tous les champs obligatoires.');
            return;
        }
        
        // Calculer le coût total
        const monthlyRent = housing.monthlyRent;
        const deposit = monthlyRent;
        const fees = 50;
        const totalCost = (monthlyRent * parseInt(duration)) + deposit + fees;
        
        // Stocker les données de réservation
        currentReservation = {
            housingId: currentHousingId,
            housing: housing,
            startDate: startDate,
            duration: duration,
            studentInfo: studentInfo,
            totalCost: totalCost
        };
        
        // Remplir la modale de paiement
        document.getElementById('payment-housing').textContent = housing.title;
        document.getElementById('payment-duration').textContent = duration + ' mois';
        document.getElementById('payment-total').textContent = totalCost + '€';
        
        closeModal('reservation-modal');
        showModal('payment-modal');
    }
    
    function processPayment() {
        const paymentMethod = document.querySelector('input[name="payment-method"]:checked').value;
        
        // Animation de chargement
        const confirmBtn = document.getElementById('confirm-payment');
        const originalText = confirmBtn.innerHTML;
        confirmBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Traitement...';
        confirmBtn.disabled = true;
        
        // Simuler le traitement du paiement
        setTimeout(() => {
            // Générer un numéro de réservation
            const reservationNumber = '#RES-' + new Date().getFullYear() + '-' + 
                                     String(Math.floor(Math.random() * 1000)).padStart(3, '0');
            
            // Remplir la modale de succès
            document.getElementById('success-housing').textContent = currentReservation.housing.title;
            document.getElementById('success-date').textContent = formatDate(currentReservation.startDate);
            document.getElementById('success-duration').textContent = currentReservation.duration + ' mois';
            document.getElementById('success-number').textContent = reservationNumber;
            
            // Restaurer le bouton
            confirmBtn.innerHTML = originalText;
            confirmBtn.disabled = false;
            
            closeModal('payment-modal');
            showModal('success-modal');
            
            // Envoyer un email de confirmation (simulation)
            console.log('Email de confirmation envoyé pour la réservation:', reservationNumber);
            
        }, 2000);
    }
    
    // Fonctions utilitaires pour les modales
    function showModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    }
    
    function closeModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        }
    }
    
    function closeAllModals() {
        const modals = document.querySelectorAll('.modal');
        modals.forEach(modal => {
            modal.classList.remove('active');
        });
        document.body.style.overflow = '';
    }
    
    // Bouton de connexion
    function initLoginButton() {
        const loginBtn = document.querySelector('.login-btn');
        if (loginBtn) {
            loginBtn.addEventListener('click', function() {
                // Simulation d'une connexion
                const originalText = this.innerHTML;
                this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Connexion...';
                this.disabled = true;
                
                setTimeout(() => {
                    alert('Fonctionnalité de connexion à implémenter.\nRedirection vers la page de connexion...');
                    this.innerHTML = originalText;
                    this.disabled = false;
                }, 1500);
            });
        }
    }
    
    // Fonctions utilitaires
    function formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('fr-FR', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric'
        });
    }
    
    // Initialiser la page de logements au chargement
    document.addEventListener('DOMContentLoaded', function() {
        if (window.location.pathname.includes('logements.html')) {
            initHousingPage();
            updateCategoryCounts(); // Compter les logements au chargement
        }
    });
    
    // Animation d'entrée pour les cartes de logement
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });
    
    // Observer toutes les cartes de logement
    document.addEventListener('DOMContentLoaded', function() {
        const housingCards = document.querySelectorAll('.housing-card');
        housingCards.forEach(card => {
            observer.observe(card);
        });
    });
}


// ===== CONTACT PAGE FUNCTIONALITY =====

// Contact form handling
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contact-form');
    const messageTextarea = document.getElementById('message');
    const charCount = document.querySelector('.char-count');
    
    // Character count for message textarea
    if (messageTextarea && charCount) {
        messageTextarea.addEventListener('input', function() {
            const currentLength = this.value.length;
            const maxLength = 1000;
            charCount.textContent = `${currentLength}/${maxLength} caractères`;
            
            if (currentLength > maxLength * 0.9) {
                charCount.style.color = '#ff6b6b';
            } else if (currentLength > maxLength * 0.7) {
                charCount.style.color = '#ffa500';
            } else {
                charCount.style.color = '#888';
            }
        });
    }
    
    // Form validation and submission
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const data = Object.fromEntries(formData);
            
            // Validate required fields
            const requiredFields = ['firstName', 'lastName', 'email', 'subject', 'message', 'privacy'];
            let isValid = true;
            let firstInvalidField = null;
            
            requiredFields.forEach(field => {
                const element = this.querySelector(`[name="${field}"]`);
                const value = data[field];
                
                if (!value || value.trim() === '') {
                    isValid = false;
                    element.style.borderColor = '#ff6b6b';
                    element.style.boxShadow = '0 0 0 3px rgba(255, 107, 107, 0.1)';
                    
                    if (!firstInvalidField) {
                        firstInvalidField = element;
                    }
                    
                    // Remove error styling after user starts typing
                    element.addEventListener('input', function() {
                        this.style.borderColor = '';
                        this.style.boxShadow = '';
                    }, { once: true });
                } else {
                    element.style.borderColor = '';
                    element.style.boxShadow = '';
                }
            });
            
            // Email validation
            const emailField = this.querySelector('[name="email"]');
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (data.email && !emailRegex.test(data.email)) {
                isValid = false;
                emailField.style.borderColor = '#ff6b6b';
                emailField.style.boxShadow = '0 0 0 3px rgba(255, 107, 107, 0.1)';
                
                if (!firstInvalidField) {
                    firstInvalidField = emailField;
                }
                
                emailField.addEventListener('input', function() {
                    this.style.borderColor = '';
                    this.style.boxShadow = '';
                }, { once: true });
            }
            
            if (!isValid) {
                if (firstInvalidField) {
                    firstInvalidField.focus();
                    firstInvalidField.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
                return;
            }
            
            // Show loading state
            const submitButton = this.querySelector('button[type="submit"]');
            const originalText = submitButton.innerHTML;
            submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Envoi en cours...';
            submitButton.disabled = true;
            
            // Simulate form submission
            setTimeout(() => {
                // Generate reference number
                const referenceNumber = `#MSG-${new Date().getFullYear()}-${String(Math.floor(Math.random() * 9999) + 1).padStart(3, '0')}`;
                
                // Show success modal
                showContactSuccessModal(data, referenceNumber);
                
                // Reset form
                this.reset();
                if (charCount) {
                    charCount.textContent = '0/1000 caractères';
                    charCount.style.color = '#888';
                }
                
                // Reset button
                submitButton.innerHTML = originalText;
                submitButton.disabled = false;
                
            }, 2000);
        });
    }
});

// Show contact success modal
function showContactSuccessModal(formData, referenceNumber) {
    const modal = document.getElementById('contact-success-modal');
    if (!modal) return;
    
    // Update modal content
    const subjectSpan = document.getElementById('success-subject');
    const emailSpan = document.getElementById('success-email');
    const referenceSpan = document.getElementById('success-reference');
    
    if (subjectSpan) {
        const subjectSelect = document.getElementById('subject');
        const selectedOption = subjectSelect.options[subjectSelect.selectedIndex];
        subjectSpan.textContent = selectedOption.text;
    }
    
    if (emailSpan) {
        emailSpan.textContent = formData.email;
    }
    
    if (referenceSpan) {
        referenceSpan.textContent = referenceNumber;
    }
    
    // Show modal
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // Close modal handlers
    const closeButton = document.getElementById('close-contact-success');
    if (closeButton) {
        closeButton.addEventListener('click', function() {
            modal.classList.remove('active');
            document.body.style.overflow = '';
            
            // Redirect to home page
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 300);
        });
    }
    
    // Close on backdrop click
    modal.addEventListener('click', function(e) {
        if (e.target === this) {
            this.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
    
    // Close on escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
}

// Phone number formatting
document.addEventListener('DOMContentLoaded', function() {
    const phoneInput = document.getElementById('phone');
    if (phoneInput) {
        phoneInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            
            if (value.length > 0) {
                if (value.startsWith('33')) {
                    // French international format
                    value = value.replace(/(\d{2})(\d{1})(\d{2})(\d{2})(\d{2})(\d{2})/, '+$1 $2 $3 $4 $5 $6');
                } else if (value.length === 10) {
                    // French national format
                    value = value.replace(/(\d{2})(\d{2})(\d{2})(\d{2})(\d{2})/, '$1 $2 $3 $4 $5');
                }
            }
            
            e.target.value = value;
        });
    }
});

// Form reset functionality
document.addEventListener('DOMContentLoaded', function() {
    const resetButton = document.querySelector('button[type="reset"]');
    if (resetButton) {
        resetButton.addEventListener('click', function(e) {
            e.preventDefault();
            
            if (confirm('Êtes-vous sûr de vouloir réinitialiser le formulaire ? Toutes les données saisies seront perdues.')) {
                const form = document.getElementById('contact-form');
                if (form) {
                    form.reset();
                    
                    // Reset character count
                    const charCount = document.querySelector('.char-count');
                    if (charCount) {
                        charCount.textContent = '0/1000 caractères';
                        charCount.style.color = '#888';
                    }
                    
                    // Remove any error styling
                    const inputs = form.querySelectorAll('input, select, textarea');
                    inputs.forEach(input => {
                        input.style.borderColor = '';
                        input.style.boxShadow = '';
                    });
                }
            }
        });
    }
});

// Smooth scrolling for anchor links
document.addEventListener('DOMContentLoaded', function() {
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});

// Contact method hover effects
document.addEventListener('DOMContentLoaded', function() {
    const contactMethods = document.querySelectorAll('.contact-method');
    contactMethods.forEach(method => {
        method.addEventListener('mouseenter', function() {
            const icon = this.querySelector('.contact-icon');
            if (icon) {
                icon.style.transform = 'scale(1.1) rotate(5deg)';
            }
        });
        
        method.addEventListener('mouseleave', function() {
            const icon = this.querySelector('.contact-icon');
            if (icon) {
                icon.style.transform = 'scale(1) rotate(0deg)';
            }
        });
    });
});

// FAQ items animation
document.addEventListener('DOMContentLoaded', function() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    faqItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(30px)';
        item.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        observer.observe(item);
    });
});

// Emergency contact pulse animation
document.addEventListener('DOMContentLoaded', function() {
    const emergencyPhone = document.querySelector('.emergency-phone');
    if (emergencyPhone) {
        setInterval(() => {
            emergencyPhone.style.animation = 'pulse 1s ease-in-out';
            setTimeout(() => {
                emergencyPhone.style.animation = '';
            }, 1000);
        }, 5000);
    }
});

// Add pulse animation to CSS if not already present
if (!document.querySelector('#pulse-animation-style')) {
    const style = document.createElement('style');
    style.id = 'pulse-animation-style';
    style.textContent = `
        @keyframes pulse {
            0% { transform: scale(1); }
            50% { transform: scale(1.05); }
            100% { transform: scale(1); }
        }
    `;
    document.head.appendChild(style);
}


// ===== PROFILE PAGE FUNCTIONALITY =====

// Profile navigation and section switching
function initializeProfilePage() {
    const navItems = document.querySelectorAll('.profile-nav .nav-item');
    const contentSections = document.querySelectorAll('.content-section');
    
    // Handle navigation clicks
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Remove active class from all nav items and sections
            navItems.forEach(nav => nav.classList.remove('active'));
            contentSections.forEach(section => section.classList.remove('active'));
            
            // Add active class to clicked nav item
            item.classList.add('active');
            
            // Show corresponding content section
            const sectionId = item.getAttribute('data-section');
            const targetSection = document.getElementById(sectionId);
            if (targetSection) {
                targetSection.classList.add('active');
            }
        });
    });
}

// Logout functionality
function initializeLogout() {
    const logoutBtn = document.getElementById('logout-btn');
    const logoutModal = document.getElementById('logout-modal');
    const cancelLogout = document.getElementById('cancel-logout');
    const confirmLogout = document.getElementById('confirm-logout');
    
    if (logoutBtn && logoutModal) {
        logoutBtn.addEventListener('click', (e) => {
            e.preventDefault();
            logoutModal.classList.add('active');
        });
        
        cancelLogout?.addEventListener('click', () => {
            logoutModal.classList.remove('active');
        });
        
        confirmLogout?.addEventListener('click', () => {
            // Simulate logout process
            showLoadingState(confirmLogout, 'Déconnexion...');
            
            setTimeout(() => {
                // Redirect to login page or home page
                window.location.href = 'index.html';
            }, 1500);
        });
        
        // Close modal when clicking outside
        logoutModal.addEventListener('click', (e) => {
            if (e.target === logoutModal) {
                logoutModal.classList.remove('active');
            }
        });
    }
}

// Profile editing functionality
function initializeProfileEditing() {
    const editProfileBtn = document.getElementById('edit-profile-btn');
    const editProfileModal = document.getElementById('edit-profile-modal');
    const editProfileForm = document.getElementById('edit-profile-form');
    const cancelEdit = document.getElementById('cancel-edit');
    const modalClose = editProfileModal?.querySelector('.modal-close');
    
    if (editProfileBtn && editProfileModal) {
        editProfileBtn.addEventListener('click', () => {
            editProfileModal.classList.add('active');
        });
        
        cancelEdit?.addEventListener('click', () => {
            editProfileModal.classList.remove('active');
        });
        
        modalClose?.addEventListener('click', () => {
            editProfileModal.classList.remove('active');
        });
        
        // Handle form submission
        editProfileForm?.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const formData = new FormData(editProfileForm);
            const submitBtn = editProfileForm.querySelector('button[type="submit"]');
            
            showLoadingState(submitBtn, 'Sauvegarde...');
            
            // Simulate API call
            setTimeout(() => {
                // Update profile information in the UI
                updateProfileInfo(formData);
                
                // Close modal
                editProfileModal.classList.remove('active');
                
                // Show success message
                showNotification('Profil mis à jour avec succès !', 'success');
                
                resetLoadingState(submitBtn, 'Sauvegarder');
            }, 2000);
        });
        
        // Close modal when clicking outside
        editProfileModal.addEventListener('click', (e) => {
            if (e.target === editProfileModal) {
                editProfileModal.classList.remove('active');
            }
        });
    }
}

// Update profile information in the UI
function updateProfileInfo(formData) {
    const fields = ['firstName', 'lastName', 'email', 'phone', 'address', 'university', 'field'];
    
    fields.forEach(field => {
        const value = formData.get(field);
        const element = document.querySelector(`[data-field="${field}"]`);
        if (element && value) {
            element.textContent = value;
        }
    });
    
    // Update user name in header
    const userNameElement = document.querySelector('.user-name');
    if (userNameElement) {
        const firstName = formData.get('firstName');
        const lastName = formData.get('lastName');
        userNameElement.textContent = `${firstName} ${lastName}`;
    }
    
    // Update profile card name
    const profileCardName = document.querySelector('.profile-card h3');
    if (profileCardName) {
        const firstName = formData.get('firstName');
        const lastName = formData.get('lastName');
        profileCardName.textContent = `${firstName} ${lastName}`;
    }
}

// Avatar editing functionality
function initializeAvatarEditing() {
    const editAvatarBtn = document.getElementById('edit-avatar-btn');
    
    if (editAvatarBtn) {
        editAvatarBtn.addEventListener('click', () => {
            // Create file input
            const fileInput = document.createElement('input');
            fileInput.type = 'file';
            fileInput.accept = 'image/*';
            
            fileInput.addEventListener('change', (e) => {
                const file = e.target.files[0];
                if (file) {
                    const reader = new FileReader();
                    reader.onload = (e) => {
                        // Update avatar images
                        const avatarImages = document.querySelectorAll('.user-avatar, .profile-avatar img');
                        avatarImages.forEach(img => {
                            img.src = e.target.result;
                        });
                        
                        showNotification('Photo de profil mise à jour !', 'success');
                    };
                    reader.readAsDataURL(file);
                }
            });
            
            fileInput.click();
        });
    }
}

// Support functionality
function initializeSupportFeatures() {
    // Chat support
    const chatBtn = document.querySelector('.support-card .btn-primary');
    if (chatBtn && chatBtn.textContent.includes('Démarrer le chat')) {
        chatBtn.addEventListener('click', () => {
            showNotification('Connexion au chat en cours...', 'info');
            setTimeout(() => {
                showNotification('Chat support démarré ! Un agent va vous répondre.', 'success');
            }, 2000);
        });
    }
    
    // Phone support
    const phoneBtn = document.querySelector('.support-card .btn-outline');
    if (phoneBtn && phoneBtn.textContent.includes('Appeler')) {
        phoneBtn.addEventListener('click', () => {
            window.open('tel:0123456789');
        });
    }
    
    // Email support
    const emailBtn = document.querySelector('.support-card:last-child .btn-outline');
    if (emailBtn && emailBtn.textContent.includes('Envoyer un e-mail')) {
        emailBtn.addEventListener('click', () => {
            window.open('mailto:support@unilogis.fr?subject=Demande de support');
        });
    }
}

// Payment functionality
function initializePaymentFeatures() {
    const payNowBtns = document.querySelectorAll('.payment-card .btn-primary');
    const makePaymentBtn = document.querySelector('.payments .section-header .btn-primary');
    
    payNowBtns.forEach(btn => {
        if (btn.textContent.includes('Payer maintenant')) {
            btn.addEventListener('click', () => {
                showPaymentModal();
            });
        }
    });
    
    if (makePaymentBtn) {
        makePaymentBtn.addEventListener('click', () => {
            showPaymentModal();
        });
    }
}

// Show payment modal
function showPaymentModal() {
    const modal = createModal('Effectuer un paiement', `
        <div class="payment-form">
            <div class="form-group">
                <label>Montant à payer</label>
                <input type="number" value="520" readonly>
            </div>
            <div class="form-group">
                <label>Mode de paiement</label>
                <select>
                    <option>Carte bancaire</option>
                    <option>PayPal</option>
                    <option>Virement bancaire</option>
                </select>
            </div>
            <div class="form-group">
                <label>Numéro de carte</label>
                <input type="text" placeholder="1234 5678 9012 3456">
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Date d'expiration</label>
                    <input type="text" placeholder="MM/AA">
                </div>
                <div class="form-group">
                    <label>CVV</label>
                    <input type="text" placeholder="123">
                </div>
            </div>
        </div>
    `, [
        { text: 'Annuler', class: 'btn-secondary' },
        { text: 'Payer 520€', class: 'btn-primary', action: () => processPayment() }
    ]);
}

// Process payment
function processPayment() {
    showNotification('Traitement du paiement en cours...', 'info');
    
    setTimeout(() => {
        showNotification('Paiement effectué avec succès !', 'success');
        // Update payment history or refresh page
    }, 3000);
}

// Document functionality
function initializeDocumentFeatures() {
    const uploadBtn = document.querySelector('.documents .section-header .btn-primary');
    const downloadBtns = document.querySelectorAll('.document-actions .btn-outline');
    
    if (uploadBtn) {
        uploadBtn.addEventListener('click', () => {
            const fileInput = document.createElement('input');
            fileInput.type = 'file';
            fileInput.multiple = true;
            fileInput.accept = '.pdf,.doc,.docx,.jpg,.jpeg,.png';
            
            fileInput.addEventListener('change', (e) => {
                const files = Array.from(e.target.files);
                files.forEach(file => {
                    showNotification(`Document "${file.name}" téléchargé avec succès !`, 'success');
                });
            });
            
            fileInput.click();
        });
    }
    
    downloadBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const icon = btn.querySelector('i');
            if (icon.classList.contains('fa-download')) {
                showNotification('Téléchargement du document en cours...', 'info');
            } else if (icon.classList.contains('fa-eye')) {
                showNotification('Ouverture du document...', 'info');
            }
        });
    });
}

// Settings functionality
function initializeSettingsFeatures() {
    const checkboxes = document.querySelectorAll('.setting-label input[type="checkbox"]');
    const changePasswordBtn = document.querySelector('.settings-card .btn-outline');
    const deleteAccountBtn = document.querySelector('.btn-danger');
    
    checkboxes.forEach(checkbox => {
        checkbox.addEventListener('change', () => {
            const label = checkbox.closest('.setting-label').textContent.trim();
            const status = checkbox.checked ? 'activée' : 'désactivée';
            showNotification(`Option "${label}" ${status}`, 'info');
        });
    });
    
    if (changePasswordBtn && changePasswordBtn.textContent.includes('Changer le mot de passe')) {
        changePasswordBtn.addEventListener('click', () => {
            showChangePasswordModal();
        });
    }
    
    if (deleteAccountBtn) {
        deleteAccountBtn.addEventListener('click', () => {
            showDeleteAccountModal();
        });
    }
}

// Show change password modal
function showChangePasswordModal() {
    const modal = createModal('Changer le mot de passe', `
        <div class="password-form">
            <div class="form-group">
                <label>Mot de passe actuel</label>
                <input type="password" placeholder="Entrez votre mot de passe actuel">
            </div>
            <div class="form-group">
                <label>Nouveau mot de passe</label>
                <input type="password" placeholder="Entrez votre nouveau mot de passe">
            </div>
            <div class="form-group">
                <label>Confirmer le nouveau mot de passe</label>
                <input type="password" placeholder="Confirmez votre nouveau mot de passe">
            </div>
        </div>
    `, [
        { text: 'Annuler', class: 'btn-secondary' },
        { text: 'Changer le mot de passe', class: 'btn-primary', action: () => {
            showNotification('Mot de passe modifié avec succès !', 'success');
        }}
    ]);
}

// Show delete account modal
function showDeleteAccountModal() {
    const modal = createModal('Supprimer mon compte', `
        <div class="delete-account-warning">
            <p style="color: #ef4444; font-weight: 600; margin-bottom: 1rem;">
                ⚠️ Attention : Cette action est irréversible !
            </p>
            <p style="margin-bottom: 1rem;">
                La suppression de votre compte entraînera :
            </p>
            <ul style="margin-left: 1.5rem; margin-bottom: 1rem;">
                <li>La perte définitive de toutes vos données</li>
                <li>L'annulation de vos réservations en cours</li>
                <li>La suppression de votre historique</li>
            </ul>
            <div class="form-group">
                <label>Tapez "SUPPRIMER" pour confirmer</label>
                <input type="text" placeholder="SUPPRIMER" id="delete-confirmation">
            </div>
        </div>
    `, [
        { text: 'Annuler', class: 'btn-secondary' },
        { text: 'Supprimer définitivement', class: 'btn-danger', action: () => {
            const confirmation = document.getElementById('delete-confirmation').value;
            if (confirmation === 'SUPPRIMER') {
                showNotification('Compte supprimé. Redirection...', 'info');
                setTimeout(() => {
                    window.location.href = 'index.html';
                }, 2000);
            } else {
                showNotification('Veuillez taper "SUPPRIMER" pour confirmer', 'error');
            }
        }}
    ]);
}

// Utility function to create modals
function createModal(title, content, buttons = []) {
    // Remove existing modal if any
    const existingModal = document.querySelector('.dynamic-modal');
    if (existingModal) {
        existingModal.remove();
    }
    
    const modal = document.createElement('div');
    modal.className = 'modal dynamic-modal active';
    
    const buttonsHtml = buttons.map(btn => 
        `<button type="button" class="btn ${btn.class}" data-action="${btn.text}">${btn.text}</button>`
    ).join('');
    
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3>${title}</h3>
                <button class="modal-close">&times;</button>
            </div>
            <div class="modal-body">
                ${content}
            </div>
            <div class="modal-actions">
                ${buttonsHtml}
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Add event listeners
    const closeBtn = modal.querySelector('.modal-close');
    closeBtn.addEventListener('click', () => {
        modal.remove();
    });
    
    buttons.forEach(btn => {
        const buttonElement = modal.querySelector(`[data-action="${btn.text}"]`);
        if (buttonElement && btn.action) {
            buttonElement.addEventListener('click', () => {
                btn.action();
                if (!btn.text.includes('Supprimer')) {
                    modal.remove();
                }
            });
        } else if (buttonElement) {
            buttonElement.addEventListener('click', () => {
                modal.remove();
            });
        }
    });
    
    // Close when clicking outside
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.remove();
        }
    });
    
    return modal;
}

// Reservation functionality
function initializeReservationFeatures() {
    const newReservationBtn = document.querySelector('.reservations .section-header .btn-primary');
    const detailsBtns = document.querySelectorAll('.reservation-actions .btn-outline');
    
    if (newReservationBtn) {
        newReservationBtn.addEventListener('click', () => {
            window.location.href = 'logements.html';
        });
    }
    
    detailsBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            showReservationDetails();
        });
    });
}

// Show reservation details
function showReservationDetails() {
    const modal = createModal('Détails de la réservation', `
        <div class="reservation-details-content">
            <div class="detail-row">
                <strong>Logement :</strong> Studio Centre-ville
            </div>
            <div class="detail-row">
                <strong>Adresse :</strong> 15 Rue Victor Hugo, 69002 Lyon
            </div>
            <div class="detail-row">
                <strong>Période :</strong> Du 01/09/2023 au 30/06/2024
            </div>
            <div class="detail-row">
                <strong>Loyer mensuel :</strong> 520€
            </div>
            <div class="detail-row">
                <strong>Caution :</strong> 520€
            </div>
            <div class="detail-row">
                <strong>Statut :</strong> <span class="status-badge status-active">Actif</span>
            </div>
        </div>
        <style>
            .detail-row {
                display: flex;
                justify-content: space-between;
                padding: 0.75rem 0;
                border-bottom: 1px solid #f0f0f0;
            }
            .detail-row:last-child {
                border-bottom: none;
            }
        </style>
    `, [
        { text: 'Fermer', class: 'btn-secondary' }
    ]);
}

// Housing problem reporting
function initializeHousingFeatures() {
    const reportProblemBtns = document.querySelectorAll('.housing-actions .btn-outline');
    
    reportProblemBtns.forEach(btn => {
        if (btn.textContent.includes('Signaler un problème')) {
            btn.addEventListener('click', () => {
                showProblemReportModal();
            });
        }
    });
}

// Show problem report modal
function showProblemReportModal() {
    const modal = createModal('Signaler un problème', `
        <div class="problem-form">
            <div class="form-group">
                <label>Type de problème</label>
                <select>
                    <option>Chauffage</option>
                    <option>Plomberie</option>
                    <option>Électricité</option>
                    <option>Internet</option>
                    <option>Sécurité</option>
                    <option>Autre</option>
                </select>
            </div>
            <div class="form-group">
                <label>Urgence</label>
                <select>
                    <option>Normale</option>
                    <option>Urgente</option>
                    <option>Très urgente</option>
                </select>
            </div>
            <div class="form-group">
                <label>Description du problème</label>
                <textarea rows="4" placeholder="Décrivez le problème en détail..."></textarea>
            </div>
        </div>
    `, [
        { text: 'Annuler', class: 'btn-secondary' },
        { text: 'Signaler le problème', class: 'btn-primary', action: () => {
            showNotification('Problème signalé ! Notre équipe va intervenir rapidement.', 'success');
        }}
    ]);
}

// Notification system
function showNotification(message, type = 'info') {
    // Remove existing notification
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    
    const colors = {
        success: '#10b981',
        error: '#ef4444',
        info: '#3b82f6',
        warning: '#f59e0b'
    };
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${colors[type] || colors.info};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 20px rgba(0,0,0,0.15);
        z-index: 10000;
        font-weight: 500;
        max-width: 400px;
        animation: slideIn 0.3s ease;
    `;
    
    notification.textContent = message;
    document.body.appendChild(notification);
    
    // Auto remove after 4 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => {
                notification.remove();
            }, 300);
        }
    }, 4000);
}

// Add CSS animations for notifications
const notificationStyles = document.createElement('style');
notificationStyles.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(notificationStyles);

// Loading state utility
function showLoadingState(button, text) {
    button.disabled = true;
    button.innerHTML = `<i class="fas fa-spinner fa-spin"></i> ${text}`;
}

function resetLoadingState(button, text) {
    button.disabled = false;
    button.innerHTML = text;
}

// Initialize all profile features when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Check if we're on the profile page
    if (document.querySelector('.profile-section')) {
        initializeProfilePage();
        initializeLogout();
        initializeProfileEditing();
        initializeAvatarEditing();
        initializeSupportFeatures();
        initializePaymentFeatures();
        initializeDocumentFeatures();
        initializeSettingsFeatures();
        initializeReservationFeatures();
        initializeHousingFeatures();
        
        console.log('Profile page initialized successfully');
    }
});

