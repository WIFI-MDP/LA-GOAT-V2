/* =================================
   TEXTE
================================= */

const message = `Éloooooona
La GOAT
La top 1 des diètes
Je te fais ce message car on se verra plus vu qu'aujourd'hui c'est la dernière fois qu'on se voit, mais je voulais que tu sache que tes la MEILLEURE et MERCI pour c'est 3 ans passé à travaillé ensemble, même si je voulais encore resté mais je peux plus et dans tous les cas je n'aurai pas pue resté indéfiniment non plus.
Mais même si on ce voit plus j'essaierai de passée de temps en temps pour faire coucou a l'équipe et de toute façon il y a encore insta donc on pourra toujours ce parlé donc bon.
Et aussi je voulais que tu sache que c'est trop bien de travaillé avec TOI et désolé si par moment je t'ai poussé à boue quand je t'embête mais c'était chouette ( chouette de t'embête ).
Et sinon
MERCI pour ce dernier jour !!!
Merci pour tout !!!`;


/* =================================
   ÉLÉMENTS
================================= */

const startBtn =
    document.getElementById("startBtn");

const resetBtn =
    document.getElementById("resetBtn");

const secretBtn =
    document.getElementById("secretBtn");

const messageCard =
    document.getElementById("messageCard");

const textElement =
    document.getElementById("text");


/* =================================
   VARIABLES
================================= */

let index = 0;

let typingTimer = null;

let typing = false;

let finished = false;


/*
    Vitesse d'écriture

    45 = rapide
    55 = moyen
    70 = lent
*/

const typingSpeed = 55;


/* =================================
   DÉMARRER
================================= */

function startMessage() {

    clearTimeout(typingTimer);

    index = 0;

    typing = true;

    finished = false;

    textElement.textContent = "";

    secretBtn.style.display = "none";

    startBtn.style.display = "none";

    messageCard.style.display = "block";

    /*
        On revient en haut au lancement,
        mais ensuite l'utilisateur est
        totalement libre de défiler.
    */

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    typeText();
}


/* =================================
   ÉCRITURE
================================= */

function typeText() {

    if (!typing) {
        return;
    }


    if (index < message.length) {

        textElement.textContent +=
            message[index];

        index++;


        /*
            IMPORTANT :
            aucun scroll automatique ici.

            L'utilisateur peut donc :
            - scroller avec la molette
            - utiliser la barre
            - utiliser le tactile
            - monter
            - descendre

            même pendant l'écriture.
        */


        typingTimer =
            setTimeout(
                typeText,
                typingSpeed
            );


    } else {

        typing = false;

        finished = true;

        /*
            Le bouton SECRET
            apparaît uniquement
            quand tout est terminé.
        */

        secretBtn.style.display =
            "block";
    }
}


/* =================================
   BOUTON ÉLOOOOOONA
================================= */

startBtn.addEventListener(
    "click",
    startMessage
);


/* =================================
   RESET
================================= */

resetBtn.addEventListener(
    "click",
    () => {

        clearTimeout(typingTimer);

        typing = false;

        finished = false;

        index = 0;

        textElement.textContent = "";

        secretBtn.style.display =
            "none";

        messageCard.style.display =
            "none";

        /*
            Le bouton Éloooooona
            revient.
        */

        startBtn.style.display =
            "block";

        /*
            Retour tout en haut.
        */

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }
);


/* =================================
   SECRET
================================= */

secretBtn.addEventListener(
    "click",
    () => {

        if (!finished) {
            return;
        }

        secretBtn.textContent =
            "TES MA PRÉFÉRÉ DES DIÈTES";
    }
);


/* =================================
   PARTICULES
================================= */

function createParticles() {

    const container =
        document.getElementById(
            "particles"
        );

    for (
        let i = 0;
        i < 45;
        i++
    ) {

        const particle =
            document.createElement(
                "div"
            );

        particle.className =
            "particle";

        particle.style.left =
            Math.random() * 100 + "%";

        particle.style.animationDuration =
            Math.random() * 12 + 8 + "s";

        particle.style.animationDelay =
            Math.random() * 10 + "s";

        particle.style.opacity =
            Math.random() * 0.6 + 0.15;

        container.appendChild(
            particle
        );
    }
}


/* =================================
   DÉMARRAGE
================================= */

createParticles();
