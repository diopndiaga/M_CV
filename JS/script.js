
// DONNÉES DE TRADUCTION (FR / EN)

const traductions = {
    fr: {
        "titre-poste":   "Étudiant en Licence 2 Informatique",
        "coordonnees":   "Coordonnées",
        "competences":   "Compétences",
        "bdd": "Base de données",
        "bureau":        "Bureautique",
        "anglais":       "Anglais",
        "qualites":      "Qualités",
        "q1":            "Polyvalent",
        "q2":            "Dynamique",
        "q3":            "Rigoureux",
        "q4":            "Capacité de travail sous pression",
        "interets":      "Centres d'intérêt",
        "i1":            "Lecture",
        "i2":            "Voyages",
        "i3":            "Sport",
        "apropos":       "À propos de moi",
        "apropos-txt":   "Étudiant en deuxième année de licence en informatique, je suis passionné par le développement et les technologies. Je maîtrise plusieurs langages de programmation ainsi que les systèmes de gestion de bases de données relationnelles (SGBDR). Rigoureux et motivé, je cherche à mettre mes compétences en pratique et à continuer à évoluer dans le domaine du développement logiciel.",
        "experiences":   "Projets réalisés",
        "exp1-titre":    "Projet académique — Application de gestion de bibliothèque",
        "exp1-desc":     "Conception et développement d'une application de gestion de bibliothèque avec une base de données MySQL. Modélisation des données et création des requêtes SQL.",
        "exp2-titre":    "Projet personnel — Site web portfolio",
        "exp2-desc": "Création d'un site web personnel présentant mes projets et compétences en utilisant HTML, CSS et JavaScript.",
        "exp3-titre": "SIMBA - Système de gestion des activités",
        "exp3-desc":     "Conception et développement d'une application de gestion des activités (SIMBA - Système d'Information pour le Monitoring et les Bilans des Activités) avec certains camarades de classes avec des outils comme (HTML, CSS, JS, python, ngrok…) au cours de notre projet RAMA.",
        "formations":    "Formations",
        "formation1":    "BFEM en 2021 au college Saint-Pierre de Louga",
        "formation2":    "Baccalauréat scientifique en 2024 au Lycée Malick Sall de Louga",
        "formation3":    "Licence Informatique en 2026 à l'UIDT de Thiès (En cours)",
        "contact-titre": "Contactez-moi",
        "contact-nom":   "Nom",
        "contact-email": "Email",
        "contact-message": "Message",
        "contact-btn":   "Envoyer",
        "langues":       "Langues",
        "lang1":         "Français",
        "lang2":         "Anglais",
        "lang3":         "Wolof",
        "nav-apropos":     "À propos",
        "nav-experiences": "Mes projets",
        "nav-formations":  "Formations",
        "nav-langues":     "Langues",
        "nav-contact": "Contact",
        "mention": "© 2026 Ndiaga Diop — Tous droits réservés",
        "date1": "Mars 2026 – Avril 2026",
        "date2": "Juin 2024",
        "date3": "Mai 2026",
        
    },
    en: {
        "titre-poste":   "2nd Year Computer Science Student",
        "coordonnees":   "Contact",
        "competences":   "Skills",
        "bdd": "Databases",
        "bureau":           "Office Automation",
        "anglais":       "English",
        "qualites":      "Qualities",
        "q1":            "Versatile",
        "q2":            "Dynamic",
        "q3":            "Rigorous",
        "q4":            "Ability to work under pressure",
        "interets":      "Interests",
        "i1":            "Reading",
        "i2":            "Travelling",
        "i3":            "Sports",
        "apropos":       "About me",
        "apropos-txt":   "Second-year computer science student, passionate about development and technology. I am proficient in several programming languages as well as relational database management systems (RDBMS). Rigorous and motivated, I seek to apply my skills and continue to grow in software development.",
        "experiences":   "Completed Projects",
        "exp1-titre":    "Academic Project — Library Management Application",
        "exp1-desc":     "Design and development of a library management application with a MySQL database. Data modeling and SQL query creation.",
        "exp2-titre":    "Personal Project — Portfolio Website",
        "exp2-desc": "Creation of a personal website showcasing my projects and skills using HTML, CSS and JavaScript.",
        "exp3-titre": "SIMBA — Activity Management System",
        "exp3-desc":     "Design and development of an activity management application (SIMBA - Information System for Monitoring and Activity Reports) with some classmates using tools such as (HTML, CSS, JS, python, ngrok…) during our project (RAMA).",
        "formations":    "Education",
        "formation1":    "BFEM in 2021 at Saint-Pierre College, Louga",
        "formation2":    "Scientific Baccalaureate in 2024 at Malick Sall High School, Louga",
        "formation3":    "Bachelor's in Computer Science (2026) at UIDT, Thiès (In progress)",
        "contact-titre": "Contact me",
        "contact-nom":   "Name",
        "contact-email": "Email",
        "contact-message": "Message",
        "contact-btn":   "Send",
        "langues":       "Languages",
        "lang1":         "French",
        "lang2":         "English",
        "lang3":         "Wolof",
        "nav-apropos":     "About",
        "nav-experiences": "My projects",
        "nav-formations":  "Education",
        "nav-langues":     "Languages",
        "nav-contact": "Contact",
        "mention": "© 2026 Ndiaga Diop — All rights reserved",
        "date1": "March 2026 – April 2026",
        "date2": "June 2024",
        "date3": "May 2026",
    }
};

// Langue active
let langueActive = localStorage.getItem('langue') || 'fr';



// TYPING EFFECT

function typingEffect(elementId, texte, vitesse = 60) {
    const el = document.getElementById(elementId);
    el.textContent = '';
    el.classList.remove('typing-done'); // reset
    let i = 0;
    const interval = setInterval(() => {
        el.textContent += texte[i];
        i++;
        if (i >= texte.length) {
            clearInterval(interval);
            el.classList.add('typing-done'); // ← ajoute la classe à la fin
        }
    }, vitesse);
}

function lancerTyping() {
    typingEffect('titre-poste', traductions[langueActive]['titre-poste'], 55);
}



// TRADUCTION

function appliquerLangue(langue) {
    document.querySelectorAll('[data-cle]').forEach(el => {
        const cle = el.getAttribute('data-cle');
        if (cle !== 'titre-poste' && traductions[langue][cle]) {
            el.textContent = traductions[langue][cle];
        }
    });

    langueActive = langue;
    lancerTyping();

    document.getElementById('btn-langue').textContent = langue === 'fr' ? 'EN' : 'FR';
    document.documentElement.lang = langue;
    localStorage.setItem('langue', langue);
}




// TOUT DANS LOAD — RIEN EN DEHORS

window.addEventListener('load', () => {

    // Langue + typing
    appliquerLangue(langueActive);

    // Barres
// Animation des barres AU SCROLL
const observateur = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const niveau = entry.target.getAttribute('data-niveau');
            entry.target.style.width = niveau + '%';
            observateur.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

// Remettre toutes les barres à 0 d'abord

document.querySelectorAll('.barre-remplissage').forEach(barre => {
    barre.style.width = '0%';
    barre.style.transition = 'none';
});

setTimeout(() => {
    document.querySelectorAll('.barre-remplissage').forEach((barre, index) => {
        barre.style.transition = 'width 0.9s ease-in-out';
        setTimeout(() => {
            const niveau = barre.getAttribute('data-niveau');
            barre.style.width = niveau + '%';
        }, index * 150); // chaque barre s'anime 150ms après la précédente
    });
}, 500); // attendre 500ms après le chargement

    // Bouton langue
    document.getElementById('btn-langue').addEventListener('click', () => {
        const nouvelleLangue = langueActive === 'fr' ? 'en' : 'fr';
        appliquerLangue(nouvelleLangue);
    });

    // Copier email
    document.getElementById('btn-copier-email').addEventListener('click', () => {
        const email = document.getElementById('email-texte').textContent;
        navigator.clipboard.writeText(email).then(() => {
            const confirme = document.getElementById('copie-confirme');
            confirme.textContent = langueActive === 'fr' ? '✓ Copié !' : '✓ Copied!';
            confirme.classList.add('visible');
            setTimeout(() => {
                confirme.textContent = '';
                confirme.classList.remove('visible');
            }, 2000);
        });
    });

    // Toggle thème
const btnTheme = document.getElementById('btn-theme');
const iconeTheme = btnTheme.querySelector('i');

if (localStorage.getItem('theme') === 'sombre') {
    document.body.classList.add('mode-sombre');
    iconeTheme.classList.replace('fa-moon', 'fa-sun');
}

btnTheme.addEventListener('click', () => {
    document.body.classList.toggle('mode-sombre');
    const estSombre = document.body.classList.contains('mode-sombre');
    if (estSombre) {
        iconeTheme.classList.replace('fa-moon', 'fa-sun');
        localStorage.setItem('theme', 'sombre');
    } else {
        iconeTheme.classList.replace('fa-sun', 'fa-moon');
        localStorage.setItem('theme', 'clair');
    }
});

    // Bouton retour en haut
    const btnRetourHaut = document.getElementById('btn-retour-haut');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            btnRetourHaut.classList.add('visible');
        } else {
            btnRetourHaut.classList.remove('visible');
        }
    });

    btnRetourHaut.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Menu hamburger

const btnHamburger = document.getElementById('btn-hamburger');
const menuNav = document.getElementById('menu-nav');

if (btnHamburger && menuNav) {
    btnHamburger.addEventListener('click', function() {
        console.log('hamburger cliqué'); // pour déboguer
        if (menuNav.style.display === 'flex') {
            menuNav.style.display = 'none';
            btnHamburger.querySelector('i').className = 'fa-solid fa-bars';
        } else {
            menuNav.style.display = 'flex';
            btnHamburger.querySelector('i').className = 'fa-solid fa-xmark';
        }
    });

    menuNav.querySelectorAll('a').forEach(lien => {
        lien.addEventListener('click', () => {
            menuNav.style.display = 'none';
            btnHamburger.querySelector('i').className = 'fa-solid fa-bars';
        });
    });
}

    // Validation formulaire
document.getElementById('formulaire-contact').addEventListener('submit', function(e) {
    e.preventDefault();

    const nom       = document.getElementById('nom-contact');
    const email     = document.getElementById('email-contact');
    const message   = document.getElementById('message-contact');
    const succesMsg = document.getElementById('succes-msg');
    const errNom     = document.getElementById('erreur-nom');
    const errEmail   = document.getElementById('erreur-email');
    const errMessage = document.getElementById('erreur-message');

    const estFr = langueActive === 'fr';
    let valide = true;

    [nom, email, message].forEach(el => el.classList.remove('invalide'));
    [errNom, errEmail, errMessage].forEach(el => el.textContent = '');
    succesMsg.textContent = '';
    succesMsg.style.color = '#2ecc71';

    if (nom.value.trim().length < 2) {
        errNom.textContent = estFr ? 'Veuillez entrer votre nom.' : 'Please enter your name.';
        nom.classList.add('invalide');
        valide = false;
    }

    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regexEmail.test(email.value.trim())) {
        errEmail.textContent = estFr ? 'Email invalide.' : 'Invalid email.';
        email.classList.add('invalide');
        valide = false;
    }

    if (message.value.trim().length < 10) {
        errMessage.textContent = estFr ? 'Message trop court (min. 10 caractères).' : 'Message too short (min. 10 characters).';
        message.classList.add('invalide');
        valide = false;
    }

    // Si valide → envoyer à Formspree
    if (valide) {
        const formData = new FormData(this);

        fetch('https://formspree.io/f/xpqglrba', {
            method: 'POST',
            body: formData,
            headers: { 'Accept': 'application/json' }
        })
        .then(response => {
            if (response.ok) {
                succesMsg.textContent = estFr
                    ? '✓ Message envoyé avec succès !'
                    : '✓ Message sent successfully!';
                this.reset();
            } else {
                succesMsg.style.color = '#e74c3c';
                succesMsg.textContent = estFr
                    ? '✗ Erreur lors de l\'envoi. Réessayez.'
                    : '✗ Error sending. Please try again.';
            }
        })
        .catch(() => {
            succesMsg.style.color = '#e74c3c';
            succesMsg.textContent = estFr
                ? '✗ Pas de connexion internet.'
                : '✗ No internet connection.';
        });
    }
});

}); 

/* 
document.getElementById('formulaire-contact').addEventListener('submit', function(e) {
        e.preventDefault();

        const nom       = document.getElementById('nom-contact');
        const email     = document.getElementById('email-contact');
        const message   = document.getElementById('message-contact');
        const succesMsg = document.getElementById('succes-msg');
        const errNom     = document.getElementById('erreur-nom');
        const errEmail   = document.getElementById('erreur-email');
        const errMessage = document.getElementById('erreur-message');

        const estFr = langueActive === 'fr';
        let valide = true;

        [nom, email, message].forEach(el => el.classList.remove('invalide'));
        [errNom, errEmail, errMessage].forEach(el => el.textContent = '');
        succesMsg.textContent = '';

        if (nom.value.trim().length < 2) {
            errNom.textContent = estFr ? 'Veuillez entrer votre nom.' : 'Please enter your name.';
            nom.classList.add('invalide');
            valide = false;
        }

        const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!regexEmail.test(email.value.trim())) {
            errEmail.textContent = estFr ? 'Email invalide.' : 'Invalid email.';
            email.classList.add('invalide');
            valide = false;
        }

        if (message.value.trim().length < 10) {
            errMessage.textContent = estFr ? 'Message trop court (min. 10 caractères).' : 'Message too short (min. 10 characters).';
            message.classList.add('invalide');
            valide = false;
        }

        if (valide) {
            succesMsg.textContent = estFr ? '✓ Message envoyé avec succès !' : '✓ Message sent successfully!';
            this.reset();
        }
    });
*/