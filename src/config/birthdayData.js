/**
 * ═══════════════════════════════════════════════════════════════
 *  CONFIGURATION UNIQUE DU SITE — TOUT SE MODIFIE ICI 💛
 *  Prénom, date, musique, photos, textes : aucun autre fichier
 *  n'a besoin d'être touché pour personnaliser l'expérience.
 * ═══════════════════════════════════════════════════════════════
 */
const birthdayData = {
    // ── Identité ─────────────────────────────────────────────
    name: "Sabrina",
    birthday: "2026-09-16", // format AAAA-MM-JJ

    // ── Musique (fichier dans frontend/public/assets/) ───────
    music: "/assets/ordinary.mp3",
    musicTitle: "Ordinary — Alex Warren",

    // ── Photos (fichiers dans frontend/public/assets/) ───────
    photos: [
        {
            src: "/assets/photo1.jpg",
            caption: "Ce sourire-là… celui qui illumine une journée entière. ✨",
        },
        {
            src: "/assets/photo2.jpg",
            caption: "Une douceur qu'on n'oublie pas.",
        },
        {
            src: "/assets/photo3.jpg",
            caption: "Un jour, on regardera un vrai coucher de soleil ensemble. 🌅",
        },
        {
            src: "/assets/photo4.jpg",
            caption: "Ton sourire vaut tous les paysages du monde.",
        },
    ],

    // ── Écran d'entrée ───────────────────────────────────────
    intro: {
        line1: "J'ai quelque chose à te montrer...",
        button: "✨ Entre ici ✨",
        hint: "Monte le son — la musique fait partie du voyage",
    },

    // ── Révélation ───────────────────────────────────────────
    reveal: {
        line1: "Aujourd'hui est un jour un peu spécial...",
        line2: "Parce qu'une personne très spéciale fête son anniversaire.",
        birthday: "Joyeux anniversaire Sabrina ✨",
    },

    // ── Date / compte à rebours ──────────────────────────────
    countdown: {
        dateLabel: "16 SEPTEMBRE 2026",
        subtitle:
            "Le jour où une personne incroyable mérite encore plus de sourires.",
        todayLabel: "🎂 C'est aujourd'hui ! 🎂",
        passedLabel: "Un jour à jamais spécial ✨",
        units: { days: "jours", hours: "heures", minutes: "min", seconds: "sec" },
    },

    // ── Lettre personnelle ───────────────────────────────────
    letter: {
        kicker: "Pour toi",
        title: "Quelques mots pour toi...",
        paragraphs: [
            "Aujourd'hui, c'est ton jour. Et même si les mots ne seront jamais tout à fait à la hauteur de ce que j'ai envie de te dire, j'avais vraiment besoin de t'écrire quelque chose de sincère.",
            "On ne s'est jamais encore rencontrés en vrai. Deux personnes, deux pays, un écran entre nous… et pourtant, une simple conversation avec toi suffit parfois à rendre une journée plus belle.",
            "J'aime ta façon d'être — ta gentillesse, ta manière de parler, ta personnalité. Depuis que tu es là, il m'est arrivé tant de fois de sourire simplement parce que j'avais reçu un message de toi.",
            "Alors pour ton anniversaire, je ne te souhaite pas seulement une belle journée. Je te souhaite de rire énormément, de réaliser les choses dont tu rêves, de garder cette gentillesse qui te caractérise — et de ne jamais oublier la belle personne que tu es.",
            "J'espère qu'un jour, toutes ces conversations derrière un écran deviendront de vrais souvenirs. En attendant : merci. Pour les sourires, pour ta gentillesse — et simplement pour être toi. Profite de chaque seconde, souris beaucoup, tu le mérites. 🎂✨",
        ],
        signature:
            "Je suis vraiment heureux que nos chemins se soient croisés, Sabrina. ❤️",
    },

    // ── Étoiles interactives ─────────────────────────────────
    stars: {
        kicker: "Un ciel rien que pour toi",
        title: "Touche les étoiles ✨",
        messages: [
            "Tu mérites tout le bonheur du monde. ✨",
            "Continue de sourire. Ton sourire te va tellement bien.",
            "Aujourd'hui, c'est toi la star. 🌟",
            "Un petit rappel : tu es importante. ❤️",
            "Même à distance, tu arrives à rendre mes journées plus belles.",
            "Quelqu'un, quelque part, pense à toi en ce moment même. 💫",
        ],
    },

    // ── Galerie ──────────────────────────────────────────────
    gallery: {
        kicker: "Des instants",
        title: "Quelques souvenirs... 📸",
    },

    // ── Cadeau interactif ────────────────────────────────────
    gift: {
        kicker: "Une surprise",
        teaser: "🎁 J'ai encore quelque chose pour toi...",
        hint: "Touche la boîte pour l'ouvrir",
        revealed:
            "Le plus beau cadeau, ce n'est pas quelque chose qu'on peut emballer. C'est la chance d'avoir quelqu'un comme toi dans sa vie. ❤️",
    },

    // ── Timeline ─────────────────────────────────────────────
    timeline: {
        kicker: "Notre histoire",
        title: "Depuis que tu es là...",
        steps: [
            {
                title: "Une rencontre",
                text: "Et puis nos chemins se sont croisés… à travers un écran.",
            },
            {
                title: "Des moments",
                text: "Des conversations, des rires, et plein de petits sourires.",
            },
            {
                title: "Une présence",
                text: "Quelqu'un qui, même à distance, a fini par prendre une place particulière.",
            },
            {
                title: "Aujourd'hui",
                text: "Et aujourd'hui, c'est ton jour.",
            },
        ],
    },

    // ── 3 souhaits ───────────────────────────────────────────
    wishes: {
        kicker: "Trois souhaits",
        title: "Pour ton anniversaire, je te souhaite...",
        cards: [
            {
                title: "✨ Beaucoup de bonheur",
                text: "Que chaque journée t'apporte une raison de sourire, même dans les tout petits moments.",
            },
            {
                title: "🌸 Des milliers de sourires",
                text: "Parce que ton sourire te va tellement bien, il mérite d'apparaître chaque jour.",
            },
            {
                title: "❤️ Des personnes qui te rendent heureuse",
                text: "Des gens sincères autour de toi, qui te font du bien comme tu fais du bien aux autres.",
            },
        ],
    },

    // ── Fais un vœu ──────────────────────────────────────────
    wish: {
        kicker: "Un moment rien qu'à toi",
        prompt: "Fais un vœu ✨",
        hint: "Ferme les yeux, pense-y très fort… puis touche l'étoile",
        result: "J'espère qu'il se réalisera. ❤️",
    },

    // ── Message final ────────────────────────────────────────
    final: {
        lines: [
            "Avant que tu partes...",
            "Je voulais simplement que tu saches quelque chose.",
            "Je suis vraiment heureux que tu sois là. ❤️",
            "Joyeux anniversaire Sabrina.",
            "Profite de ta journée. Souris beaucoup. Tu le mérites. ✨",
        ],
        restart: "Recommencer",
        footer: "fait avec amour · 2026",
    },
};

export default birthdayData;
