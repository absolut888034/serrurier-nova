/**
 * Contenu propre à chaque page de commune (/zones/<slug>).
 *
 * Règles (audit SEO 2026-11-27 + CLAUDE.md) :
 * - Chaque commune a un texte réellement différent : habitat, quartiers, accès,
 *   cas typiques. Pas de phrases recyclées d'une commune à l'autre.
 * - Jamais de délai d'arrivée chiffré, jamais d'intervention ou d'avis inventés,
 *   jamais de partenariat avec des régies (non confirmé).
 * - Confirmé par Mate : 24h/24 sans majoration nuit/week-end/férié, prix annoncé
 *   avant déplacement, paiement carte/TWINT/espèces/facture, français + anglais.
 * - TODO Mate (pour chaque commune) : une intervention réelle à raconter et les
 *   avis Google de clients de la commune, s'il y en a.
 */

export interface ZoneQuartier {
  name: string
  note: string
  /** H3 of the dedicated section, e.g. "Serrurier aux Eaux-Vives". */
  heading?: string
  /** Optional dedicated paragraphs → rendered as its own H3 section with anchor. */
  body?: string[]
}

export interface ZoneFAQ {
  q: string
  a: string
}

/** Keys double as in-page anchors (#ouverture-de-porte …), targets of the 301s. */
export type ZoneServiceKey = "ouverture-de-porte" | "changement-de-serrure" | "apres-effraction"

export interface ZoneDetail {
  /** Full <title>, ≤ 60 characters, brand included once. */
  metaTitle: string
  /** Meta description, ≤ 160 characters. */
  metaDescription: string
  /** Hero lead (1–2 sentences). */
  lead: string
  /** Local context — housing, population, typical situations (reader-side, no call stats). */
  context: { title: string; body: string[] }
  /** Geography from the Châtelaine workshop — roads/bridges only, never minutes. */
  access: string[]
  quartiers: ZoneQuartier[]
  /** Commune-specific angle on each of the 3 services (2 short paragraphs max). */
  services: Record<ZoneServiceKey, string[]>
  faqs: ZoneFAQ[]
}

import { ZONES_PART_A } from "@/content/zones-parts/part-a"
import { ZONES_PART_B } from "@/content/zones-parts/part-b"
import { ZONES_PART_C } from "@/content/zones-parts/part-c"

/** Pilot communes written first; the other 12 live in content/zones-parts/. */
const ZONES_PILOT: Record<string, ZoneDetail> = {
  vernier: {
    metaTitle: "Serrurier à Vernier · 24h/24 | Serrurier Nova",
    metaDescription:
      "Serrurier installé à Châtelaine (Vernier) : Le Lignon, Aïre, Avanchets, Vernier-Village. 24h/24, prix annoncé avant le déplacement. ☎ 022 557 65 59",
    lead:
      "L'atelier est au Chemin De-Maisonneuve, à Châtelaine. Vernier, c'est notre commune : nous y intervenons de jour comme de nuit.",
    context: {
      title: "Un serrurier de Vernier, pour les habitants de Vernier",
      body: [
        "Vernier compte plus de 35 000 habitants, ce qui en fait la deuxième commune du canton après la Ville de Genève. Elle est pourtant faite de morceaux très différents : les grands ensembles des années 1960-1970 comme Le Lignon et Les Avanchets, des immeubles plus récents autour de Châtelaine et de l'Étang, et des rues de villas à Aïre et à Vernier-Village, le long du Rhône.",
        "Les situations changent avec le type de logement. Dans les immeubles, il s'agit typiquement d'une porte palière claquée, de clés perdues en rentrant tard ou d'un cylindre fatigué par des décennies d'usage. Dans une villa, c'est plutôt une porte de garage ou de jardin qui ne ferme plus, ou l'envie de remplacer toutes les serrures après l'achat de la maison.",
        "Comme nous sommes installés à Châtelaine, vous parlez à un voisin : un artisan indépendant que vous pouvez croiser au quartier, pas une centrale d'appel qui sous-traite à quelqu'un venu de l'autre bout de la Suisse romande.",
      ],
    },
    access: [
      "L'atelier est à Châtelaine, dans la commune même : Aïre, Le Lignon, Les Avanchets et Vernier-Village sont tout proches. Pour les quartiers au bord du Rhône comme pour ceux qui touchent Meyrin, nous restons dans Vernier du départ à l'arrivée.",
      "Le délai exact dépend de l'heure et de l'intervention en cours : il vous est annoncé au téléphone, avec le prix, avant que nous partions.",
    ],
    quartiers: [
      { name: "Châtelaine", note: "Le quartier de l'atelier. Immeubles locatifs, petits commerces le long de l'avenue de Châtelaine." },
      { name: "Le Lignon", note: "Le grand ensemble au bord du Rhône : longues coursives, nombreuses portes palières identiques." },
      { name: "Aïre", note: "Villas et petits immeubles entre la route d'Aïre et le Rhône." },
      { name: "Les Avanchets", note: "Cité des années 1970 près de Balexert : grands immeubles, nombreuses portes palières." },
      { name: "Vernier-Village", note: "Le noyau historique : maisons anciennes, portes en bois, serrures d'époque." },
      { name: "L'Étang", note: "Nouveau quartier mixte : cylindres et portes d'appartement récents." },
      { name: "Les Libellules", note: "Grand immeuble de logements de Vernier, rénové." },
      { name: "Cointrin (côté Vernier)", note: "Villas et petits collectifs le long de la route de Meyrin." },
    ],
    services: {
      "ouverture-de-porte": [
        "Au Lignon ou aux Avanchets, une porte palière claquée s'ouvre presque toujours sans rien casser : le pêne demi-tour se travaille à la main, et le cylindre reste en place. Si la clé est restée à l'intérieur côté serrure, dites-le au téléphone : la méthode n'est pas la même.",
        "Pour une maison d'Aïre ou de Vernier-Village fermée à double tour, l'ouverture prend plus de temps et demande parfois de remplacer le cylindre. Nous vous le disons avant de commencer, avec le prix.",
      ],
      "changement-de-serrure": [
        "Dans les grands immeubles de Vernier, beaucoup de cylindres font partie d'une installation de fermeture commune (la même clé ouvre la porte d'entrée, la cave et la buanderie). Changer un cylindre demande alors un modèle compatible : apportez la carte de propriété de vos clés si vous l'avez.",
        "Dans une villa, vous êtes libre du choix. Nous vous proposons des cylindres adaptés au niveau de risque, sans pousser au haut de gamme quand il n'est pas utile.",
      ],
      "apres-effraction": [
        "Après une tentative d'effraction, ne touchez à rien et appelez d'abord la police (117) pour le constat. Ensuite, nous sécurisons la porte pour que vous puissiez dormir chez vous, et nous remettons une facture détaillée avec photos pour votre assurance ménage.",
        "Pour une porte de cave ou de local à vélos forcée dans un immeuble, informez aussi la gérance : c'est souvent elle qui décide du remplacement des parties communes.",
      ],
    },
    faqs: [
      {
        q: "Votre atelier est-il vraiment à Vernier ?",
        a: "Oui : Chemin De-Maisonneuve 12D, 1219 Vernier, dans le quartier de Châtelaine. C'est depuis là que nous partons pour toutes les interventions du canton.",
      },
      {
        q: "Je suis enfermé dehors au Lignon en pleine nuit, que faire ?",
        a: "Appelez le 022 557 65 59. C'est l'artisan qui répond, même la nuit. Il vous demande votre adresse et le type de porte, puis vous annonce le prix et le délai avant de partir. Pas de majoration de nuit.",
      },
      {
        q: "Pouvez-vous refaire une clé de mon immeuble à Vernier ?",
        a: "Si votre clé fait partie d'une installation de fermeture d'immeuble, la copie se commande en général avec la carte de propriété ou l'accord de la gérance. Appelez-nous en indiquant la marque gravée sur la clé : nous vous dirons ce qui est possible.",
      },
      {
        q: "Comment payer après l'intervention ?",
        a: "Par carte, TWINT, en espèces ou sur facture. Vous recevez une facture détaillée sur place.",
      },
    ],
  },

  meyrin: {
    metaTitle: "Serrurier à Meyrin · 24h/24 | Serrurier Nova",
    metaDescription:
      "Serrurier à Meyrin : Cité, Meyrin-Village, Les Vergers, Champs-Fréchets, Cointrin. 24h/24 sans majoration de nuit, prix annoncé avant de partir.",
    lead:
      "De la Cité aux Vergers, Meyrin réunit grands ensembles, éco-quartier récent et vieux village. Nous y venons depuis Châtelaine, voisine directe, à toute heure.",
    context: {
      title: "Meyrin : la première cité satellite de Suisse",
      body: [
        "Meyrin a changé de visage dans les années 1960 avec la construction de la Cité, la première ville satellite du pays. Plus de 26 000 personnes y vivent aujourd'hui, réparties entre ces immeubles d'origine, le quartier des Champs-Fréchets, l'éco-quartier des Vergers sorti de terre dans les années 2010 et le noyau ancien de Meyrin-Village.",
        "La commune accueille aussi le CERN et une population internationale nombreuse : chercheurs, étudiants et familles en séjour de quelques mois ou de quelques années. Beaucoup emménagent dans un appartement meublé et veulent savoir combien de clés circulent encore. Nous pouvons vous expliquer les choses en anglais si c'est plus simple pour vous.",
        "La zone industrielle de la ZIMEYSA (Meyrin-Satigny) regroupe des ateliers et des entrepôts. Pour une entreprise, les situations classiques sont une serrure de porte de service bloquée ou un cylindre à remplacer après le départ d'un employé.",
      ],
    },
    access: [
      "Meyrin touche Vernier : depuis Châtelaine, nous rejoignons la route de Meyrin, qui traverse Cointrin puis mène à la Cité, à Meyrin-Village et jusqu'au CERN.",
      "Le délai dépend de l'heure et de l'intervention en cours. Il vous est confirmé par téléphone, avec le prix, avant tout déplacement.",
    ],
    quartiers: [
      { name: "La Cité", note: "Les grands immeubles des années 1960 autour du centre commercial et du Forum." },
      { name: "Les Vergers", note: "Éco-quartier récent : portes d'appartement et cylindres neufs, souvent à carte de propriété." },
      { name: "Champs-Fréchets", note: "Immeubles résidentiels au nord de la Cité." },
      { name: "Meyrin-Village", note: "Le noyau historique : maisons anciennes, portes en bois massif." },
      { name: "Cointrin (côté Meyrin)", note: "Villas et petits immeubles près de l'aéroport." },
      { name: "Mategnin", note: "Ancien hameau devenu quartier résidentiel, villas et petits collectifs." },
      { name: "ZIMEYSA", note: "Zone industrielle et artisanale : ateliers, dépôts, portes de service." },
    ],
    services: {
      "ouverture-de-porte": [
        "Une porte claquée à la Cité ou aux Champs-Fréchets s'ouvre en général proprement, sans percer. Aux Vergers, les portes récentes sont souvent plus étanches et mieux ajustées : la technique change, mais le principe reste de préserver la serrure.",
        "Vous êtes nouvel arrivé au CERN et la clé du logement meublé est restée à l'intérieur ? Appelez quand même : nous ouvrons, et vous prévenez ensuite votre bailleur avec la facture en main.",
      ],
      "changement-de-serrure": [
        "Aux Vergers, beaucoup de cylindres sont livrés avec une carte de propriété : sans elle, on ne peut pas commander de double au fabricant. Si vous l'avez perdue ou si vous voulez reprendre la main sur vos clés, un changement de cylindre règle la question.",
        "Pour un atelier de la ZIMEYSA, nous changeons les cylindres des portes de service et des accès techniques, en semaine ou en dehors des heures d'ouverture, quand cela vous arrange.",
      ],
      "apres-effraction": [
        "Dans un immeuble de la Cité, une effraction touche souvent aussi les caves ou les boîtes aux lettres. Faites d'abord constater les dégâts par la police (117), puis appelez-nous pour que votre porte ferme de nouveau à clé.",
        "Dans un local professionnel, nous sécurisons l'accès provisoirement si la porte est trop abîmée, puis nous établissons un devis de remise en état pour votre assurance.",
      ],
    },
    faqs: [
      {
        q: "Intervenez-vous aux Vergers et près du CERN ?",
        a: "Oui, dans tout Meyrin : la Cité, Les Vergers, Champs-Fréchets, Meyrin-Village, Cointrin, Mategnin et la ZIMEYSA, ainsi que dans les logements autour du CERN.",
      },
      {
        q: "Can you help me in English in Meyrin?",
        a: "Yes. The locksmith speaks English, so you can explain your situation, agree on the price and handle the job in English.",
      },
      {
        q: "J'ai perdu la carte de propriété de mes clés aux Vergers. Que faire ?",
        a: "Sans carte, le fabricant ne fabrique pas de double. La solution la plus simple est de remplacer le cylindre : vous recevez un nouveau jeu de clés et une nouvelle carte. Nous vous annonçons le prix au téléphone avant de venir.",
      },
      {
        q: "Facturez-vous plus cher le dimanche à Meyrin ?",
        a: "Non. Les tarifs sont les mêmes la nuit, le week-end et les jours fériés, et le prix vous est annoncé avant le déplacement.",
      },
    ],
  },

  geneve: {
    metaTitle: "Serrurier Genève centre (Plainpalais, Eaux-Vives) | Nova",
    metaDescription:
      "Serrurier en Ville de Genève : Plainpalais, Eaux-Vives, Champel, Servette, Petit-Saconnex, Pâquis. 24h/24, prix annoncé avant le déplacement.",
    lead:
      "Immeubles anciens, cages d'escalier sans ascenseur, portes en bois massif : la Ville de Genève a ses propres serrures. Nous intervenons dans tous ses quartiers, 24h/24.",
    context: {
      title: "En ville, des immeubles anciens et des portes qui ont une histoire",
      body: [
        "La Ville de Genève, avec plus de 200 000 habitants, concentre la plus grande partie des appartements du canton. Une bonne partie de ces logements se trouve dans des immeubles construits entre la fin du XIXᵉ siècle et les années 1930 : portes palières en bois épais, serrures encastrées anciennes, parfois une seconde serrure ajoutée plus tard.",
        "Ces portes s'ouvrent rarement comme une porte moderne. Le bois a travaillé, la gâche est usée, et une serrure qui accroche depuis des mois finit un jour par bloquer. En ville, c'est une situation très courante, avec les portes claquées et les clés oubliées en partant au travail.",
        "En ville vivent aussi beaucoup d'étudiants, de colocations et de personnes qui travaillent pour les organisations internationales. Pour eux, le plus important est souvent de savoir le prix avant de nous faire venir. Nous vous l'annonçons au téléphone, en français ou en anglais.",
      ],
    },
    access: [
      "Depuis Châtelaine, la rue de Lyon et l'avenue d'Aïre mènent à Saint-Jean, aux Charmilles et à la Servette, sur la rive droite. Pour la rive gauche (Plainpalais, Champel, Eaux-Vives), nous passons par les ponts du Rhône ou par le pont Butin selon la circulation.",
      "En ville, le temps de route dépend beaucoup de l'heure et du stationnement. C'est pour ça que nous annonçons le délai au téléphone plutôt que sur cette page.",
    ],
    quartiers: [
      {
        name: "Plainpalais",
        heading: "Serrurier à Plainpalais",
        note: "Autour de la plaine, d'Uni Mail et du quartier des Bains.",
        body: [
          "Plainpalais mélange immeubles bourgeois du XIXᵉ siècle, logements étudiants près d'Uni Mail et ateliers du quartier des Bains. Les colocations y sont nombreuses : quand plusieurs personnes partagent un jeu de clés, une clé perdue pose vite la question de changer le cylindre plutôt que de faire une copie de plus.",
        ],
      },
      {
        name: "Eaux-Vives",
        heading: "Serrurier aux Eaux-Vives",
        note: "Rive gauche, entre le lac et la gare des Eaux-Vives.",
        body: [
          "Aux Eaux-Vives, les rues commerçantes comme la rue des Eaux-Vives côtoient des immeubles résidentiels anciens et les nouveaux bâtiments construits autour de la gare du Léman Express. Dans les immeubles anciens, la porte palière a souvent deux serrures : nous vérifions laquelle est réellement fermée avant de choisir la méthode d'ouverture.",
        ],
      },
      {
        name: "Champel",
        heading: "Serrurier à Champel",
        note: "Quartier résidentiel calme, proche des Hôpitaux universitaires.",
        body: [
          "Champel est un quartier résidentiel aux grands appartements, où l'on trouve davantage de portes renforcées et de cylindres haute sécurité. L'ouverture y demande plus de soin pour ne pas abîmer un équipement coûteux : nous vous expliquons la méthode avant de commencer.",
        ],
      },
      {
        name: "Servette",
        heading: "Serrurier à la Servette",
        note: "Rive droite, autour de la rue de la Servette.",
        body: [
          "La Servette est un quartier dense d'immeubles locatifs le long de la rue de la Servette et de l'avenue Wendt. C'est un des quartiers de la ville les plus proches de notre atelier de Châtelaine. On nous y appelle surtout pour des portes claquées et des cylindres à remplacer après un déménagement.",
        ],
      },
      {
        name: "Petit-Saconnex",
        heading: "Serrurier au Petit-Saconnex",
        note: "Rive droite, vers le quartier des Nations.",
        body: [
          "Le Petit-Saconnex, entre la Servette et le quartier des Nations, mêle immeubles locatifs et résidences. Beaucoup d'habitants travaillent pour les organisations internationales : vous pouvez nous expliquer votre situation en anglais.",
        ],
      },
      { name: "Pâquis", note: "Immeubles anciens et hôtels entre la gare Cornavin et le lac." },
      { name: "Vieille-Ville", note: "Immeubles historiques, portes cochères et serrures anciennes." },
      { name: "Jonction", note: "Au confluent du Rhône et de l'Arve, immeubles locatifs et ateliers." },
      { name: "Saint-Jean et Charmilles", note: "Rive droite, les quartiers de la ville les plus proches de Vernier." },
      { name: "Acacias", note: "Ancien quartier industriel en pleine transformation (secteur Praille-Acacias-Vernets)." },
    ],
    services: {
      "ouverture-de-porte": [
        "Une porte ancienne en bois massif s'ouvre rarement à la radio : la serrure encastrée se travaille au crochet, et quand elle est trop usée, nous vous proposons de la remplacer plutôt que de forcer. Le prix de l'ouverture vous est annoncé avant, celui du remplacement aussi.",
        "Dans un immeuble avec porte d'entrée à code ou à badge, précisez-le au téléphone et descendez nous ouvrir si possible : cela évite d'attendre devant la porte de rue.",
      ],
      "changement-de-serrure": [
        "En ville, beaucoup de portes palières ont encore une serrure à cylindre ancien, ou une serrure à gorges sans cylindre. Remplacer l'ensemble par une serrure moderne améliore nettement la sécurité, mais sur une porte de location, demandez l'accord de la gérance avant de changer plus que le cylindre.",
        "Pour une colocation où les clés ont beaucoup circulé, changer le cylindre reste la solution la plus simple pour repartir sur un jeu de clés connu.",
      ],
      "apres-effraction": [
        "Dans les immeubles anciens, une porte forcée laisse souvent l'encadrement en bois fendu. Après le constat de police (117), nous remettons la porte en état de fermer, puis nous établissons un devis pour la réparation définitive, à transmettre à votre assurance ménage.",
        "Pour un commerce des Pâquis ou des Eaux-Vives, nous sécurisons la porte en priorité afin que vous puissiez rouvrir, et vous recevez une facture détaillée pour votre assureur.",
      ],
    },
    faqs: [
      {
        q: "Intervenez-vous dans tous les quartiers de la Ville de Genève ?",
        a: "Oui : Plainpalais, Eaux-Vives, Champel, Servette, Petit-Saconnex, Pâquis, Vieille-Ville, Jonction, Saint-Jean, Charmilles, Acacias et les autres quartiers, sur la rive droite comme sur la rive gauche.",
      },
      {
        q: "Ma vieille porte en bois accroche depuis des semaines, faut-il attendre qu'elle bloque ?",
        a: "Non. Une serrure qui accroche est souvent le signe d'une gâche déréglée ou d'un mécanisme usé. Un réglage ou un remplacement à froid coûte moins cher qu'une ouverture en urgence un soir où elle refuse de s'ouvrir.",
      },
      {
        q: "Je loue mon appartement en ville : puis-je changer la serrure moi-même ?",
        a: "Vous pouvez faire changer le cylindre, en gardant l'ancien pour le remettre en place à votre départ. Pour remplacer toute la serrure, demandez d'abord l'accord de votre gérance.",
      },
      {
        q: "Le prix est-il plus élevé en centre-ville ?",
        a: "Non. Le prix vous est annoncé au téléphone avant le déplacement, et il n'y a pas de majoration la nuit, le week-end ni les jours fériés.",
      },
    ],
  },
}

export const ZONE_DETAILS: Record<string, ZoneDetail> = {
  ...ZONES_PILOT,
  ...ZONES_PART_A,
  ...ZONES_PART_B,
  ...ZONES_PART_C,
}
