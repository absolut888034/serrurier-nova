/**
 * Contenu enrichi pour chaque page de service (cantonale).
 * Les champs de base (slug, titre, image…) restent dans `services.ts`.
 *
 * Règles : pas de délai d'arrivée chiffré (CLAUDE.md), pas de prix chiffré tant
 * que Mate ne les a pas validés, pas de partenariat régie, pas de statistique
 * inventée. Confirmé : 24h/24 sans majoration, prix annoncé avant déplacement,
 * paiement carte/TWINT/espèces/facture.
 */

export interface ServiceIncluded {
  k: string
  v: string
}

export interface ServiceFAQ {
  q: string
  a: string
}

export interface ServiceMeta {
  delay: string
  guarantee: string
  payment: string
}

/** A frequent case, rendered as an H3 with its own anchor (#porte-claquee …). */
export interface ServiceCase {
  id: string
  title: string
  body: string[]
  link?: { href: string; label: string }
}

export interface ServiceStep {
  k: string
  v: string
}

export interface ServiceDetail {
  /** Phrase d'accroche (hero subtitle, ~1 phrase). */
  lead: string
  /** Long intro après le hero (2–3 paragraphes, prose). */
  intro: string[]
  /** Cas fréquents, détaillés (H3 + ancre). */
  cases: ServiceCase[]
  /** Déroulé de l'intervention, de l'appel à la facture. */
  method: ServiceStep[]
  /** Ce que la prestation inclut. */
  includes: ServiceIncluded[]
  /** Comment le prix est fixé (sans montant). */
  pricing: string[]
  /** Données factuelles affichées dans le hero. */
  meta: ServiceMeta
  /** Questions fréquentes spécifiques à la prestation. */
  faqs: ServiceFAQ[]
  /** Phrase finale dans le CTA banner. */
  ctaTitle: string
  ctaAccent: string
}

export const SERVICE_DETAILS: Record<string, ServiceDetail> = {
  "ouverture-de-porte": {
    lead: "Porte claquée, clés perdues, clé cassée dans la serrure : ouverture en douceur, sans abîmer la porte chaque fois que c'est possible. Dans tout le canton, jour et nuit.",
    intro: [
      "Une porte qui ne s'ouvre plus, c'est rarement le bon moment. Vous appelez le 022 557 65 59 et c'est l'artisan qui répond — pas un standard. Vous décrivez la situation, il vous annonce le prix et le délai avant de se déplacer.",
      "Sur place, l'ouverture commence toujours par des techniques qui préservent la serrure : travail du pêne à la radio, crochetage, outils de contournement. Dans la grande majorité des cas, vous rentrez chez vous avec la même serrure et les mêmes clés. Quand ce n'est pas possible — cylindre cassé, serrure haute sécurité fermée à double tour — on vous explique pourquoi avant d'agir, et le prix d'un éventuel remplacement vous est donné avant.",
      "Les mêmes conditions s'appliquent à 3 heures du matin, un dimanche ou un jour férié : pas de majoration.",
    ],
    cases: [
      {
        id: "porte-claquee",
        title: "Porte claquée : la situation la plus fréquente",
        body: [
          "Vous sortez sur le palier, un courant d'air, et la porte se referme avec les clés à l'intérieur. Tant que personne n'a tourné la clé, la porte n'est tenue que par le pêne demi-tour, la languette biseautée qui s'enclenche toute seule. C'est le cas le plus simple : le pêne se repousse avec un outil souple glissé entre la porte et le cadre, sans toucher au cylindre.",
          "L'ouverture elle-même prend en général quelques minutes. La serrure reste intacte et vous n'avez rien à remplacer. Si votre porte a une serrure multipoints qui se verrouille en relevant la poignée, dites-le au téléphone : dans ce cas, elle est fermée comme à clé.",
        ],
        link: { href: "/blog/porte-claquee-que-faire", label: "Porte claquée à Genève : les bons réflexes en attendant" },
      },
      {
        id: "porte-fermee-a-cle",
        title: "Porte fermée à clé et clés perdues",
        body: [
          "Quand la porte est verrouillée, le pêne dormant est sorti et seul le cylindre peut le rentrer. Il faut alors travailler le cylindre lui-même, par crochetage ou par une technique adaptée à sa marque (Kaba, KESO, Dom, Mul-T-Lock…).",
          "Si vos clés sont perdues plutôt qu'oubliées à l'intérieur, posez-vous la question de la sécurité : une clé perdue avec votre adresse peut servir à quelqu'un d'autre. Dans ce cas, nous vous proposons de remplacer le cylindre juste après l'ouverture — vous décidez, le prix est annoncé avant.",
        ],
      },
      {
        id: "cle-cassee",
        title: "Clé cassée dans la serrure",
        body: [
          "Une clé usée finit parfois par se casser dans le cylindre, souvent un matin de froid ou après des années de forçage. Ne tentez pas de la retirer avec une pince ou un trombone : vous risquez d'enfoncer le morceau plus loin et de bloquer le mécanisme.",
          "Le morceau se retire avec des extracteurs fins. Si le cylindre n'est pas endommagé, il continue à fonctionner avec un double de la clé. S'il l'est, nous le remplaçons sur place.",
        ],
      },
      {
        id: "serrure-bloquee",
        title: "Serrure bloquée ou clé qui tourne dans le vide",
        body: [
          "Une clé qui tourne sans rien entraîner, une serrure qui accroche depuis des semaines puis refuse de s'ouvrir : le problème vient souvent d'une pièce cassée dans le mécanisme ou d'une gâche déréglée qui coince le pêne.",
          "Nous ouvrons d'abord, puis nous regardons ce qui a lâché. Parfois un réglage de la gâche suffit ; parfois le cylindre ou le boîtier de serrure doit être remplacé. Vous savez ce qu'il en est, et à quel prix, avant que nous touchions à quoi que ce soit d'autre.",
        ],
      },
      {
        id: "cle-a-l-interieur",
        title: "Clé restée sur la serrure, côté intérieur",
        body: [
          "Sur beaucoup de cylindres, une clé laissée à l'intérieur empêche d'introduire une autre clé de l'extérieur. Même avec un double, vous ne pouvez pas ouvrir. Certains cylindres ont une fonction « débrayable » qui règle ce problème ; d'autres pas.",
          "C'est une précision importante à donner au téléphone, car la méthode d'ouverture n'est pas la même.",
        ],
      },
    ],
    method: [
      { k: "Au téléphone", v: "Vous décrivez la porte et la situation. Le prix et le délai vous sont annoncés avant tout déplacement." },
      { k: "Sur place", v: "Vérification de votre identité et de votre lien avec le logement, puis choix de la méthode la plus douce." },
      { k: "Ouverture", v: "Techniques non destructives d'abord. Si un remplacement est nécessaire, vous l'acceptez avant." },
      { k: "Facture", v: "Facture détaillée remise sur place. Paiement par carte, TWINT, en espèces ou sur facture." },
    ],
    includes: [
      { k: "Déplacement compris", v: "Dans tout le canton de Genève, jour, nuit, week-end et jours fériés." },
      { k: "Ouverture non destructive", v: "Toujours tentée en premier. Vous gardez votre serrure dans la grande majorité des cas." },
      { k: "Diagnostic sur place", v: "Vérification de la serrure, du cylindre et de la gâche. Conseils si une intervention complémentaire est utile." },
      { k: "Facture détaillée", v: "Remise immédiatement, utilisable pour votre assurance ou votre bailleur." },
    ],
    pricing: [
      "Le prix d'une ouverture dépend surtout de deux choses : la porte est-elle simplement claquée ou fermée à clé, et quel type de serrure faut-il ouvrir. Une porte claquée demande moins de travail qu'une porte verrouillée avec un cylindre haute sécurité.",
      "C'est pour cela que nous posons quelques questions au téléphone avant de vous donner un prix. Ce prix comprend le déplacement et l'ouverture. Il ne change pas la nuit, le week-end ni les jours fériés. Si, sur place, une pièce doit être remplacée, son prix vous est annoncé avant et vous restez libre de refuser.",
      "Méfiez-vous des annonces « dès 80 CHF » : chez certains, la facture finale n'a plus rien à voir avec le prix affiché. Notre page Tarifs explique comment reconnaître un prix honnête.",
    ],
    meta: {
      delay: "Délai annoncé au tél.",
      guarantee: "Sans dégât si possible",
      payment: "Carte · TWINT · Espèces",
    },
    faqs: [
      {
        q: "Combien de temps pour ouvrir une porte claquée ?",
        a: "L'ouverture elle-même prend en général quelques minutes une fois sur place. Le délai total dépend surtout du temps de route, qui varie selon votre commune, l'heure et le trafic. Il vous est confirmé au téléphone avant tout déplacement.",
      },
      {
        q: "Allez-vous endommager ma porte ?",
        a: "Nous commençons toujours par des techniques fines (radio, crochetage, contournement). On ne perce que si la serrure résiste vraiment — et dans ce cas, on vous explique pourquoi et on vous annonce le prix avant.",
      },
      {
        q: "Comment prouvez-vous que je suis bien chez moi ?",
        a: "Nous vous demandons une pièce d'identité à votre adresse, un bail, une facture ou le témoignage d'un voisin ou du concierge. C'est une protection pour vous : un serrurier qui ouvre sans rien demander ouvrirait aussi pour quelqu'un d'autre.",
      },
      {
        q: "La nuit et les jours fériés, c'est plus cher ?",
        a: "Non. Mêmes conditions 24h/24, 7j/7. C'est ce qui sépare un artisan local d'une centrale d'appel.",
      },
      {
        q: "Puis-je payer par carte ou TWINT ?",
        a: "Oui : carte, TWINT, espèces ou facture. Vous recevez une facture détaillée sur place.",
      },
    ],
    ctaTitle: "Une porte fermée n'attend pas.",
    ctaAccent: "Nous non plus.",
  },

  "changement-de-serrure": {
    lead: "Cylindre, serrure complète, serrure multipoints ou poignée : remplacement toutes marques, avec un conseil honnête sur le niveau de sécurité utile.",
    intro: [
      "Un changement de serrure est rarement une urgence, mais c'est souvent un moment-clé : emménagement, perte de clés, séparation, ou simplement une serrure d'origine qui a fait son temps. On commence par comprendre votre situation avant de proposer quoi que ce soit.",
      "Nous travaillons avec les grandes marques présentes en Suisse et en Europe — Kaba, KESO, Dom, Fichet, Bricard, Vachette, Mul-T-Lock — et nous vous expliquons sans jargon la différence entre un cylindre standard, un cylindre haute sécurité et une serrure complète. Vous choisissez en connaissance de cause, et nous ne poussons pas au haut de gamme quand il n'est pas utile.",
    ],
    cases: [
      {
        id: "changement-de-cylindre",
        title: "Changer seulement le cylindre",
        body: [
          "Le cylindre (ou « barillet ») est la pièce où l'on introduit la clé. C'est lui qu'il faut changer quand vous perdez vos clés, quand vous emménagez sans savoir combien de doubles circulent, ou quand une ancienne colocation est partie avec un jeu.",
          "C'est l'intervention la plus courante et la plus économique : le boîtier de serrure reste en place, seul le cylindre est remplacé, et vous recevez un nouveau jeu de clés. Sur un cylindre à carte de propriété, les doubles ne peuvent ensuite être commandés que sur présentation de la carte.",
        ],
      },
      {
        id: "serrure-multipoints",
        title: "Serrure multipoints",
        body: [
          "Une serrure multipoints verrouille la porte en plusieurs endroits à la fois (en haut, au milieu, en bas). On la trouve sur beaucoup de portes d'entrée récentes et de portes de villa. Quand elle accroche, c'est souvent un réglage des gâches ; quand une tringle ou le boîtier central casse, il faut remplacer la pièce.",
          "Le boîtier d'une multipoints est propre à chaque fabricant : nous relevons la référence sur place pour commander la pièce exacte. En attendant, la porte peut être sécurisée.",
        ],
      },
      {
        id: "changement-de-poignee",
        title: "Changer une poignée ou une garniture",
        body: [
          "Une poignée qui pend, qui ne revient plus en position ou dont le carré est usé finit par empêcher la porte de s'ouvrir. Le remplacement de la garniture (poignée, plaque, rosace) est rapide et peut être l'occasion de poser une plaque de protection devant le cylindre.",
          "Sur une porte d'entrée, une rosace de sécurité empêche d'arracher ou de casser le cylindre de l'extérieur : c'est un complément utile et peu coûteux à un nouveau cylindre.",
        ],
      },
      {
        id: "serrure-ancienne",
        title: "Remplacer une serrure ancienne",
        body: [
          "Dans les immeubles anciens, on trouve encore des serrures à gorges sans cylindre ou des serrures encastrées très usées. Elles s'ouvrent facilement et leurs clés sont faciles à reproduire. Les remplacer par une serrure à cylindre moderne améliore nettement la sécurité.",
          "Si vous êtes locataire, demandez l'accord de votre gérance avant de remplacer toute la serrure. Changer seulement le cylindre, en gardant l'ancien pour votre départ, est en revanche toujours possible.",
        ],
      },
      {
        id: "haute-securite",
        title: "Monter en sécurité",
        body: [
          "Pour un rez-de-chaussée, une porte donnant sur un jardin ou un logement souvent inoccupé, un cylindre haute sécurité avec protection anti-arrachement et anti-perçage fait une vraie différence. Les certifications comme A2P (★ à ★★★) indiquent la résistance d'une serrure à une tentative d'effraction.",
          "Nous vous conseillons le niveau adapté à votre porte : un cylindre très résistant sur une porte faible ou un cadre fragile n'apporte pas grand-chose.",
        ],
      },
    ],
    method: [
      { k: "Au téléphone", v: "Vous décrivez la porte et ce que vous voulez changer. Nous vous indiquons le prix ou ce qu'il faut vérifier sur place." },
      { k: "Relevé", v: "Mesure du cylindre, marque et type de serrure, état de la porte et de la gâche." },
      { k: "Pose", v: "Remplacement, réglage de la gâche et test complet : ouverture, fermeture, verrouillage." },
      { k: "Clés et facture", v: "Remise de toutes les clés (et de la carte de propriété s'il y en a une) et de la facture détaillée." },
    ],
    includes: [
      { k: "Examen de la porte", v: "On vérifie le cadre, le pêne, la gâche et l'état général avant de proposer." },
      { k: "Fourniture et pose", v: "Cylindre ou serrure choisi ensemble, posé dans la foulée quand la pièce est disponible." },
      { k: "Jeu de clés complet", v: "Toutes les clés du nouveau cylindre, sans surcoût caché." },
      { k: "Test et réglages", v: "Ouverture, fermeture, verrouillage, ajustement de la gâche si nécessaire." },
    ],
    pricing: [
      "Le prix d'un changement de serrure dépend de la pièce choisie bien plus que du travail : un cylindre standard et un cylindre haute sécurité à carte de propriété n'ont pas le même coût. La longueur du cylindre, la marque et le nombre de clés comptent aussi.",
      "Nous vous donnons le prix au téléphone quand la porte est simple à décrire, ou après un relevé sur place quand il faut vérifier la référence. Dans tous les cas, vous connaissez le montant avant la pose, et il ne change pas selon l'heure ou le jour.",
    ],
    meta: {
      delay: "Sur rendez-vous ou en urgence",
      guarantee: "Facture détaillée",
      payment: "Carte · TWINT · Facture",
    },
    faqs: [
      {
        q: "Quelle est la différence entre changer la serrure et changer le cylindre ?",
        a: "Le cylindre est la partie où l'on insère la clé — c'est lui qu'on change quand on perd ses clés. La serrure complète comprend aussi le boîtier, le pêne et la gâche. On la remplace quand elle est usée ou pour passer à un niveau de sécurité supérieur.",
      },
      {
        q: "Quelles marques posez-vous ?",
        a: "Kaba et KESO (très répandus en Suisse), Dom, Fichet, Bricard, Vachette, Mul-T-Lock, entre autres. Si votre immeuble a une installation de fermeture d'une marque précise, nous posons un cylindre compatible.",
      },
      {
        q: "Combien de temps ça prend ?",
        a: "Le remplacement d'un cylindre est rapide ; celui d'une serrure complète ou d'une multipoints demande plus de temps. La durée dépend de votre porte et du modèle choisi — elle est annoncée avec le prix. Si ce n'est pas urgent, on convient d'un moment qui vous arrange.",
      },
      {
        q: "Ma poignée ne revient plus en place, faut-il changer la serrure ?",
        a: "Pas forcément. Souvent, seul le ressort de la garniture ou le carré de la poignée est usé. Nous vérifions d'abord ce qui a lâché avant de proposer un remplacement.",
      },
      {
        q: "Qu'est-ce qu'une serrure A2P ?",
        a: "A2P est une certification française de résistance à l'effraction : ★ résiste 5 minutes, ★★ 10 minutes, ★★★ 15 minutes. Pour un rez-de-chaussée ou un logement avec accès terrasse, un niveau ★★ est un bon point de départ.",
      },
    ],
    ctaTitle: "Changer une serrure,",
    ctaAccent: "c'est un choix, pas une urgence.",
  },

  "depannage-apres-effraction": {
    lead: "Mise en sécurité de la porte, photos pour l'assurance, devis de remise en état. Dans cet ordre, jour et nuit.",
    intro: [
      "Une effraction laisse une porte fragilisée et des démarches à faire avec votre assurance. Nous intervenons en deux temps : d'abord la mise en sécurité — à la fin de l'intervention, votre porte doit de nouveau fermer —, puis la remise en état définitive, avec une serrure plus résistante si vous le souhaitez.",
      "Avant de toucher à quoi que ce soit, nous photographions la porte, le cadre, la serrure et les traces laissées. Ces photos sont jointes à la facture pour votre dossier d'assurance.",
    ],
    cases: [
      {
        id: "premiers-gestes",
        link: { href: "/blog/cambriolage-points-faibles-porte", label: "Les 5 points faibles d'une porte d'entrée" },
        title: "Les premiers gestes après une effraction",
        body: [
          "Si vous pensez que quelqu'un est encore à l'intérieur, n'entrez pas : éloignez-vous et appelez la police au 117. Sinon, ne touchez ni à la serrure ni aux objets déplacés, pour ne pas effacer de traces.",
          "La police établit un rapport, dont votre assurance ménage aura besoin. Faites aussi vos propres photos d'ensemble. Ensuite seulement, appelez-nous pour la porte : nous pouvons intervenir dès que la police a terminé.",
        ],
      },
      {
        id: "mise-en-securite",
        title: "Mise en sécurité provisoire",
        body: [
          "Si le cylindre a été arraché ou cassé, nous posons un cylindre neuf pour que la porte ferme à nouveau à clé. Si le cadre ou la porte sont trop abîmés pour tenir, nous mettons en place une fermeture provisoire en attendant la réparation.",
          "L'objectif est simple : qu'à notre départ, vous puissiez dormir chez vous, ou fermer votre commerce, en sécurité.",
        ],
      },
      {
        id: "assurance",
        title: "Photos, facture et devis pour l'assurance",
        body: [
          "La facture de mise en sécurité détaille chaque pièce et chaque intervention. Pour la remise en état, nous établissons un devis séparé que vous pouvez transmettre à votre assureur avant de lancer les travaux.",
          "Vérifiez votre police : l'assurance ménage couvre en général les dégâts causés par une effraction, sous réserve de la franchise. En cas de location, prévenez aussi votre gérance, propriétaire de la porte.",
        ],
      },
      {
        id: "cylindre-arrache",
        title: "Cylindre arraché ou cassé",
        body: [
          "L'arrachage du cylindre est une méthode d'effraction courante : un outil est vissé dans le cylindre puis tiré jusqu'à le casser. Un cylindre qui dépasse de la porte, sans protection, est particulièrement exposé.",
          "Lors du remplacement, nous vous proposons un cylindre résistant à l'arrachage et une rosace de protection qui ne laisse plus de prise.",
        ],
      },
      {
        id: "sans-trace",
        title: "Effraction sans trace visible",
        body: [
          "Certaines méthodes ne laissent presque aucune marque visible. Si des objets ont disparu sans que la porte paraisse abîmée, nous examinons le cylindre et la serrure pour repérer des signes d'ouverture. Dans tous les cas, changer le cylindre vous rend la maîtrise des clés.",
        ],
      },
    ],
    method: [
      { k: "Au téléphone", v: "Vous décrivez les dégâts. Le prix de la mise en sécurité et le délai vous sont annoncés avant le déplacement." },
      { k: "Constat", v: "Photos de la porte, du cadre, de la serrure et des traces, avant toute intervention." },
      { k: "Mise en sécurité", v: "Cylindre neuf ou fermeture provisoire : la porte ferme de nouveau à la fin de l'intervention." },
      { k: "Remise en état", v: "Devis détaillé pour l'assurance, puis réparation définitive au moment qui vous convient." },
    ],
    includes: [
      { k: "Constat photographique", v: "Photos avant intervention, fournies pour le dossier d'assurance." },
      { k: "Mise en sécurité", v: "Votre porte doit de nouveau fermer quand nous repartons. Solution provisoire si nécessaire." },
      { k: "Devis de remise en état", v: "Détaillé, à transmettre à votre assurance ou à votre gérance." },
      { k: "Conseil de renforcement", v: "Cylindre anti-arrachement, rosace de protection : uniquement si c'est utile pour votre porte." },
    ],
    pricing: [
      "Le prix dépend de l'état de la porte : un cylindre arraché sur une porte intacte se remplace simplement, alors qu'un cadre fendu demande une fermeture provisoire puis une réparation plus importante.",
      "Le prix de la mise en sécurité vous est annoncé au téléphone, avant le déplacement, sans majoration la nuit ni le week-end. La remise en état définitive fait l'objet d'un devis séparé, que vous validez — ou faites valider par votre assurance — avant les travaux.",
    ],
    meta: {
      delay: "Mise en sécurité en priorité",
      guarantee: "Photos pour l'assurance",
      payment: "Carte · TWINT · Facture",
    },
    faqs: [
      {
        q: "Que faire avant que vous arriviez ?",
        a: "Ne touchez à rien — surtout pas à la serrure, au cylindre ou aux objets éventuellement laissés. Prenez vous-même quelques photos d'ensemble. Si vous pensez que quelqu'un est encore là, sortez et appelez la police au 117.",
      },
      {
        q: "L'assurance prend-elle en charge l'intervention ?",
        a: "L'assurance ménage couvre en général les dégâts dus à une effraction, sous réserve de votre franchise et des conditions de votre contrat. Notre facture détaille chaque pièce et chaque intervention, avec les photos prises avant.",
      },
      {
        q: "Pouvez-vous venir la nuit, juste après le passage de la police ?",
        a: "Oui. Nous sommes joignables 24h/24, et la mise en sécurité de nuit est au même prix qu'en journée.",
      },
      {
        q: "Faut-il changer toute la serrure après une effraction ?",
        a: "Pas toujours. Si seul le cylindre a été forcé, le remplacer suffit souvent. Si le boîtier de serrure ou le cadre sont abîmés, nous vous le montrons et vous recevez un devis avant toute réparation.",
      },
      {
        q: "Ma porte de cave ou de local à vélos a été forcée, que faire ?",
        a: "Faites aussi constater l'effraction par la police. Dans un immeuble, prévenez la gérance : les portes des parties communes lui appartiennent et c'est souvent elle qui décide du remplacement. Pour votre propre cave, nous pouvons poser un cylindre neuf.",
      },
      {
        q: "Les clés étaient dans le sac volé : faut-il changer le cylindre ?",
        a: "Oui, c'est fortement conseillé, surtout si un document avec votre adresse était dans le sac. Sans changement de cylindre, la personne qui a vos clés peut entrer sans forcer la porte — et l'assurance pourrait refuser de couvrir un vol sans effraction.",
      },
    ],
    ctaTitle: "Effraction ?",
    ctaAccent: "On sécurise d'abord, on parle ensuite.",
  },
}
