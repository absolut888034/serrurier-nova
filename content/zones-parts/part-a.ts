import type { ZoneDetail } from "@/content/zones-detail"

/**
 * Commune pages, part A: Le Grand-Saconnex, Versoix, Bernex, Onex.
 *
 * Geography verified (Nov. 2026) against Wikipedia FR/EN, ge.ch (grands projets,
 * avis de travaux), communal master plans (PDCom Onex 2014, Grand-Saconnex 2006,
 * Versoix 2006), commune leaflets and OpenStreetMap/Nominatim.
 * No arrival times, no invented interventions, no régie partnerships.
 */
export const ZONES_PART_A: Record<string, ZoneDetail> = {
  "grand-saconnex": {
    metaTitle: "Serrurier au Grand-Saconnex · 24h/24 | Serrurier Nova",
    metaDescription:
      "Serrurier au Grand-Saconnex : village, La Tour, Le Pommier, Le Jonc, Le Marais. 24h/24, en français ou en anglais, prix annoncé avant de venir.",
    lead:
      "Entre l'aéroport et le quartier des Nations, Le Grand-Saconnex est voisin direct de Vernier. Du vieux village aux immeubles du Pommier, nous y intervenons à toute heure.",
    context: {
      title: "Un village, des grands ensembles et un quartier international",
      body: [
        "Près de 13 000 personnes vivent au Grand-Saconnex. La route de Ferney traverse la commune du sud au nord et en sépare deux visages : à l'est, le village historique et la place de Carantec, avec l'église Saint-Hippolyte ; à l'ouest, les immeubles de La Tour, bâtis pour l'essentiel dans les années 1960, les villas du Jonc et du Marais, puis Le Pommier, le dernier grand quartier construit.",
        "La commune est aussi très internationale : missions permanentes, consulats, Union interparlementaire installée à la Maison des Parlements, et une part importante d'habitants de nationalité étrangère. Si vous êtes plus à l'aise en anglais, le serrurier le parle.",
        "Au nord, Palexpo, l'Arena et la zone d'activités de la Susette bordent l'aéroport. Au centre, le chantier du tram des Nations transforme la route de Ferney depuis septembre 2025.",
      ],
    },
    access: [
      "Depuis Châtelaine, l'avenue Louis-Casaï monte jusqu'à l'aérogare. Palexpo, sur la route François-Peyrot, est juste à côté ; cette route rejoint le haut de la route de Ferney. Le village se trouve plus au sud, à l'est de la route de Ferney.",
      "Côté organisations internationales, la route des Nations, ouverte en 2024, relie la jonction autoroutière du Grand-Saconnex au quartier des Nations.",
    ],
    quartiers: [
      { name: "Grand-Saconnex village", note: "Le noyau historique, à l'est de la route de Ferney : maisons anciennes et locatifs des années 1950." },
      { name: "La Tour – Chapeau-du-Curé", note: "Les grands immeubles qui ont porté la croissance de la commune dans les années 1960." },
      {
        name: "Le Pommier",
        heading: "Serrurier au Pommier",
        note: "Quartier des années 2000 : environ 640 logements et 2 000 habitants.",
        body: [
          "Jusqu'en 1990, Le Pommier était une propriété privée, avec une maison de maître et une prairie à moutons. Le quartier bâti ensuite a été le plus important développement immobilier du canton dans les années 2000, et ses premiers logements, les premiers labellisés Minergie-P à Genève. Les cylindres y sont récents, souvent reliés à un même système pour l'entrée, le garage et les locaux communs : le locataire passe par la gérance, le propriétaire par l'administrateur de la PPE.",
        ],
      },
      { name: "Le Jonc", note: "Quartier de villas et de jardins, à l'ouest de la commune." },
      { name: "Le Marais", note: "Villas et lotissements, densifiés depuis les années 1990." },
      { name: "Morillon", note: "Les trois immeubles de Morillon-Parc, des années 1950, figurent à l'inventaire du patrimoine." },
      { name: "Grand-Saconnex – Organisations", note: "Missions permanentes, consulats et Maison des Parlements." },
      { name: "Palexpo et la Susette", note: "Centre d'expositions, Arena et zone d'activités, au contact de l'aéroport." },
    ],
    services: {
      "ouverture-de-porte": [
        "Aux étages de La Tour, une porte palière tirée derrière soi s'ouvre en général sans casse ni démontage. Avant d'appeler, demandez-vous si un voisin ou un proche garde un double : cette piste ne vous coûte rien.",
        "Dans une résidence avec gardiennage ou contrôle d'accès, côté Nations, prévenez le gardien que vous attendez un serrurier : il pourra nous laisser monter jusqu'à votre palier.",
      ],
      "changement-de-serrure": [
        "Vous emménagez dans un appartement de fonction proche des Nations ? Vous ignorez combien de clés ont été remises avant vous. Un nouveau cylindre règle la question ; prévenez le bailleur et gardez l'ancien, qu'il voudra peut-être récupérer à votre départ.",
        "Propriétaire d'une villa au Jonc ou au Marais, vous choisissez librement le niveau de protection. Nous vous expliquons les différences entre les modèles avant toute pose.",
      ],
      "apres-effraction": [
        "Laissez la porte telle quelle et faites venir la police (117) pour le constat. Nous intervenons ensuite pour que la porte se verrouille de nouveau, et la facture détaillée sert de justificatif auprès de votre assureur.",
        "Pour un local d'activité de la Susette, l'accès est sécurisé en premier, la remise en état chiffrée ensuite. Si le bâtiment est surveillé, avertissez le service de sécurité du site.",
      ],
    },
    faqs: [
      {
        q: "Do you work in English for international residents of Le Grand-Saconnex?",
        a: "Absolutely. You talk directly to the locksmith, who is happy to discuss the problem, the price and the work in English. The price is confirmed on the phone before he sets off, and you can pay by card, TWINT, cash or invoice.",
      },
      {
        q: "Le chantier du tram des Nations a déplacé l'entrée de mon immeuble : pouvez-vous me trouver ?",
        a: "Oui. Décrivez l'accès provisoire (palissade, entrée par l'arrière, rue fermée) et laissez un numéro où vous joindre à notre arrivée. Les travaux sur la route de Ferney doivent durer jusqu'en 2028, et les accès changent au fil des étapes.",
      },
      {
        q: "J'ai acheté un appartement au Pommier : dois-je changer la serrure ?",
        a: "Rien ne vous y oblige, mais personne ne sait combien de clés l'ancien propriétaire a laissées en circulation. Un nouveau cylindre vous en rend la maîtrise ; demandez d'abord à l'administrateur de la PPE quel modèle est compatible.",
      },
      {
        q: "Intervenez-vous dans les bureaux de la Susette ou près de Palexpo ?",
        a: "Oui, pour les portes de bureaux, d'ateliers et de dépôts, y compris le soir et le week-end, au même tarif.",
      },
    ],
  },

  versoix: {
    metaTitle: "Serrurier à Versoix · 24h/24 | Serrurier Nova",
    metaDescription:
      "Serrurier à Versoix : Bourg, Port-Choiseul, Pont-Céard, Montfleury, Saint-Loup. 24h/24 sans majoration la nuit, prix annoncé avant le déplacement.",
    lead:
      "Au bord du lac, au nord du canton, Versoix mêle un vieux bourg, une ville neuve restée inachevée et de longues rues de villas. Nous y intervenons depuis Châtelaine, jour et nuit.",
    context: {
      title: "Versoix, deux histoires et beaucoup de villas",
      body: [
        "Versoix, plus de 14 000 habitants, est née de deux noyaux. Le Bourg, au bord du lac, a été rasé en 1589 pendant la guerre entre Genève et la Savoie, puis reconstruit. Versoix-la-Ville descend d'une ville neuve imaginée au XVIIIᵉ siècle dans l'entourage du duc de Choiseul, abandonnée en cours de route : seul le secteur de la route de Suisse, du chemin des Graviers et du chemin Huber-Saladin a vu le jour.",
        "Une majorité des bâtiments habités sont des maisons individuelles. Au Grand-Montfleury, dans le haut de la route de Saint-Loup ou le long de la route de Sauverny, les rues sont étroites, souvent sans trottoir, bordées de haies et de murets. Une maison y compte facilement plusieurs serrures : entrée, garage, cave, portail.",
        "Versoix abrite aussi le Collège du Léman, le campus secondaire de la Geneva English School et, à Sauverny, l'Observatoire de l'Université de Genève. Quand on s'installe dans une maison louée pour quelques années, savoir qui détient les doubles est le premier point à éclaircir.",
      ],
    },
    access: [
      "Versoix est à une dizaine de kilomètres au nord du centre de Genève. Depuis Châtelaine, nous rejoignons la route des Fayards, qui passe par Collex-Bossy et Bellevue avant de descendre sur Versoix par le hameau de Richelien, jusqu'à la route de Suisse.",
      "Selon l'adresse, nous longeons aussi le lac par la route de Lausanne. Dans le Bourg, la route de Suisse se charge aux heures de pointe.",
    ],
    quartiers: [
      { name: "Versoix-Bourg", note: "Le bourg au bord du lac, reconstruit après 1589 et traversé par la route de Suisse." },
      { name: "Versoix-la-Ville", note: "L'héritage de la ville neuve du XVIIIᵉ siècle, au nord de la commune." },
      { name: "Pont-Céard", note: "Autour de la halte Léman Express et de la cité Choiseul." },
      { name: "Petit- et Grand-Montfleury", note: "Rues de villas étroites et école de Montfleury." },
      { name: "Port-Choiseul", note: "Le grand port de plaisance de la commune, quelque 500 places, achevé en 1965." },
      { name: "Saint-Loup", note: "Le long de la route de Saint-Loup, avec le hameau de Petit-Saint-Loup." },
      { name: "Colombières", note: "Le quartier du cycle d'orientation des Colombières." },
      { name: "Écogia, Richelien et Sauverny", note: "À l'écart du centre ; à Sauverny, l'Observatoire de Genève, chemin Pegasi." },
    ],
    services: {
      "ouverture-de-porte": [
        "Une maison de Montfleury ou de Saint-Loup fermée à double tour, avec une serrure qui verrouille en haut, en bas et au milieu, ne s'ouvre pas comme une porte simplement tirée. Dites-nous si la clé a tourné : cela fixe la méthode et le prix annoncé.",
        "Bloqué par une porte de garage basculante ou un portail à serrure ? Précisez-le dès l'appel : ces mécanismes ne se travaillent pas comme une porte d'entrée, et nous vous dirons d'emblée ce qui est faisable.",
      ],
      "changement-de-serrure": [
        "Dans une maison, il est pratique que l'entrée, le garage et la cave s'ouvrent avec la même clé. Selon les marques et les serrures, c'est parfois possible avec des cylindres commandés ensemble : décrivez vos portes au téléphone, nous vous dirons si c'est faisable et à quel prix.",
        "Si vous louez votre maison, changer les cylindres entre deux locataires reste le moyen le plus simple de savoir exactement qui détient une clé.",
      ],
      "apres-effraction": [
        "Une effraction découverte au retour de vacances, dans une maison restée vide, ne s'explore pas seul : appelez la police (117) et attendez-la avant d'entrer. Le constat établi, nous rendons la porte verrouillable pour la nuit.",
        "La facture distingue la mise en sécurité provisoire de la réparation définitive. Si un portail ou une porte de garage a aussi été forcé, signalez-le pour que tout figure sur le même document.",
      ],
    },
    faqs: [
      {
        q: "Venez-vous jusqu'à Versoix la nuit ou un dimanche ?",
        a: "Oui, à toute heure, et sans aucune majoration pour les nuits, les dimanches ou les fêtes. Comme la circulation sur la route de Suisse varie beaucoup, le délai vous est donné à l'appel.",
      },
      {
        q: "Mes clés sont restées dans le Léman Express : faut-il changer la serrure ?",
        a: "Pas forcément. Déclarez d'abord la perte au service des objets trouvés des CFF. Si le trousseau ne porte ni nom ni adresse, le risque reste faible ; s'il permet de vous identifier, mieux vaut remplacer le cylindre sans attendre.",
      },
      {
        q: "J'habite un hameau comme Écogia, Richelien ou Sauverny : intervenez-vous aussi ?",
        a: "Oui, dans toute la commune, hameaux compris. La nuit, indiquez un repère visible (portail, nom sur la boîte aux lettres) pour trouver la maison sans hésiter.",
      },
      {
        q: "Nous venons d'emménager dans une maison louée : faut-il changer les cylindres ?",
        a: "Demandez d'abord au propriétaire combien de clés existent. S'il ne peut pas répondre, ou si des clés manquent à l'état des lieux, vous pouvez faire remplacer le cylindre en l'en informant : gardez l'ancien, il sera remis sur la porte à la fin du bail.",
      },
    ],
  },

  bernex: {
    metaTitle: "Serrurier à Bernex · 24h/24 | Serrurier Nova",
    metaDescription:
      "Serrurier à Bernex : village, Lully, Sézenove, Saint-Mathieu, Cressy. 24h/24, un artisan indépendant au téléphone, prix annoncé avant le déplacement.",
    lead:
      "Villages, champs et nouveaux immeubles le long du tram 14 : Bernex change vite. L'atelier de Châtelaine est de l'autre côté du Rhône, et nous venons à toute heure.",
    context: {
      title: "Sept villages et un quartier qui sort de terre",
      body: [
        "Bernex dépasse aujourd'hui 11 000 habitants, répartis entre sept villages et hameaux : Bernex même, Lully, Sézenove, Loëx, Chèvres, Cressy et Challoux. Près de 60 % du territoire reste agricole, et le Signal de Bernex, un peu au-dessus de 500 mètres, est le deuxième point le plus élevé du canton. La maison individuelle demeure la forme d'habitat la plus répandue.",
        "Le paysage change pourtant à l'est. Le tram 14 a été prolongé vers Bernex-Vailly en juillet 2021, et le quartier de Saint-Mathieu, près de la jonction autoroutière, accueille ses premiers habitants depuis 2023. Le grand projet cantonal prévoit encore plusieurs milliers de logements à Bernex-Est et à Vailly à l'horizon 2030.",
        "Deux mondes se côtoient donc : des portes anciennes dans des maisons parfois transmises d'une génération à l'autre, et des immeubles livrés avec des cylindres neufs, où la question n'est pas l'usure mais la gestion des clés.",
      ],
    },
    access: [
      "Bernex est sur la rive gauche, séparée de Vernier par le Rhône. Depuis Châtelaine, l'autoroute de contournement, prise à la jonction de Vernier, franchit le fleuve et ressort à la jonction de Bernex, près de Saint-Mathieu, sur la route de Chancy. L'autre itinéraire passe par le pont Butin, puis suit la route de Chancy à travers Onex.",
    ],
    quartiers: [
      { name: "Le village de Bernex", note: "Le bourg principal, près de 6 000 habitants, avec l'église Saint-Maurice (1864-1865)." },
      { name: "Saint-Mathieu", note: "Nouveau quartier de Bernex-Est, habité depuis 2023, dans le secteur du parc agro-urbain des Molliers." },
      { name: "Vailly", note: "Le secteur où le tram 14 a été prolongé en 2021 ; un nouveau quartier y est planifié." },
      { name: "Lully", note: "Le deuxième village de la commune, environ 1 700 habitants, au pied du Signal côté sud." },
      { name: "Sézenove", note: "Village d'environ 900 habitants, à l'ouest de Lully." },
      { name: "Loëx", note: "Hameau proche du Rhône, où se trouve l'hôpital de Loëx des HUG." },
      { name: "Chèvres", note: "Hameau d'une soixantaine d'habitants, voisin de Loëx." },
      { name: "Cressy", note: "Quartier à cheval sur Bernex, Confignon et Onex." },
    ],
    services: {
      "ouverture-de-porte": [
        "Les maisons de village de Bernex, de Lully ou de Sézenove ont parfois gardé une porte d'entrée ancienne, en bois, avec une serrure qui a beaucoup servi. L'ouverture y demande de la patience ; si le mécanisme est trop usé pour être réutilisé, vous le saurez avant la suite.",
        "Clé cassée dans un cylindre neuf à Saint-Mathieu ? Ne forcez pas avec le morceau restant. Le fragment s'extrait en général sans démonter la porte, et le cylindre peut être conservé s'il n'a pas été abîmé.",
      ],
      "changement-de-serrure": [
        "Après l'achat ou la reprise d'une maison de famille, on sait rarement où sont passés tous les doubles. Remplacer les cylindres des portes extérieures règle la question en une fois ; sur une porte ancienne aux dimensions inhabituelles, nous prenons d'abord les mesures.",
        "Dans un immeuble neuf de Saint-Mathieu, inutile de changer un cylindre qui vient d'être posé. Comparez plutôt les clés reçues avec le nombre indiqué sur le document de remise : s'il en manque, signalez-le à la gérance.",
      ],
      "apres-effraction": [
        "Avant toute réparation, photographiez la porte, la serrure et l'encadrement sous plusieurs angles. Ces images, jointes au constat de police et à notre facture, facilitent le dossier auprès de l'assurance.",
        "Pour un local de la zone d'activités des Rouettes ou un commerce du village, nous posons d'abord une fermeture provisoire si la porte ne peut pas être réparée sur-le-champ, puis nous chiffrons la remise en état.",
      ],
    },
    faqs: [
      {
        q: "Intervenez-vous dans les hameaux, comme Loëx, Chèvres ou Challoux ?",
        a: "Oui, dans toute la commune, des hameaux aux nouveaux immeubles de Saint-Mathieu. L'artisan qui répond au téléphone est celui qui se déplace : vous lui expliquez vous-même où vous vous trouvez.",
      },
      {
        q: "La serrure de mon appartement neuf à Saint-Mathieu fonctionne mal : qui appeler ?",
        a: "Si vous pouvez encore entrer, signalez d'abord le problème à la gérance ou au maître d'ouvrage : sur un bâtiment récent, un défaut d'origine peut relever de la garantie de construction. Si vous êtes bloqué dehors, appelez-nous ; la facture vous servira ensuite à faire valoir vos droits.",
      },
      {
        q: "J'habite à Cressy : dois-je chercher un serrurier pour Bernex, Confignon ou Onex ?",
        a: "Peu importe : Cressy s'étend sur les trois communes, et nous intervenons de part et d'autre des limites communales. Donnez simplement votre adresse exacte.",
      },
      {
        q: "Vous êtes à Vernier : venez-vous quand même à Bernex en pleine nuit ?",
        a: "Oui. Bernex est de l'autre côté du Rhône, accessible par l'autoroute ou par le pont Butin. Nous venons à toute heure, après vous avoir donné le prix au téléphone.",
      },
    ],
  },

  onex: {
    metaTitle: "Serrurier à Onex · 24h/24 | Serrurier Nova",
    metaDescription:
      "Serrurier à Onex : Cité-Nouvelle, Vieil-Onex, Belle-Cour, Pré-Longet, Cressy. 24h/24, ouverture de porte et cylindres, prix annoncé avant de venir.",
    lead:
      "De la Cité-Nouvelle aux villas du coteau sud, Onex est juste en face de Vernier, de l'autre côté du Rhône. Nous y intervenons à toute heure, en passant par le pont Butin.",
    context: {
      title: "Onex, une cité des années 1960 et un coteau de villas",
      body: [
        "En 1960, Onex n'était qu'un village agricole d'environ 2 000 habitants. Cette année-là, la commune cède une dizaine d'hectares à la Fondation Cité-Nouvelle pour y construire des logements sociaux : des barres et des tours de neuf à quinze étages, parmi les premiers grands ensembles de la périphérie genevoise. Cinq ans plus tard, Onex compte 10 000 habitants ; elle en a aujourd'hui plus de 19 000, sur moins de 3 km².",
        "La route de Chancy partage la commune en deux. Au nord, entre la route et le Rhône, la Cité-Nouvelle regroupe environ deux tiers des Onésiens et la grande majorité des logements. Au sud, l'habitat est essentiellement individuel : le Vieil-Onex, les villas qui descendent vers la plaine de l'Aire, et les quartiers de Pré-Longet et de Belle-Cour. Entre ces deux formes, presque rien d'intermédiaire.",
        "Pour un serrurier, ce sont deux métiers : dans la Cité, plusieurs immeubles appartiennent à des fondations ou à des bailleurs sociaux, et la gérance a son mot à dire dès qu'on touche au cylindre ; sur le coteau, c'est le propriétaire qui décide.",
      ],
    },
    access: [
      "Onex est sur la rive gauche, en face de Vernier. Depuis Châtelaine, nous descendons vers Aïre pour franchir le Rhône par le pont Butin, qui débouche au Petit-Lancy ; de là, la route de Chancy conduit au centre d'Onex en suivant la ligne du tram 14.",
    ],
    quartiers: [
      {
        name: "Cité-Nouvelle",
        heading: "Serrurier à la Cité-Nouvelle",
        note: "Les barres et tours des années 1960, entre la route de Chancy et le Rhône ; une partie déborde sur Lancy.",
        body: [
          "Construite à partir du début des années 1960, la Cité-Nouvelle loge la majorité des Onésiens ; c'est là, avenue des Grandes-Communes, que se tient le marché d'Onex-Cité. Dans ses immeubles, la porte palière, l'allée, la cave et le local à vélos dépendent souvent d'un même plan de fermeture : une clé perdue ne concerne alors pas seulement votre appartement, et la gérance doit être informée. Une ouverture sans casse de votre porte, elle, ne modifie rien à ce système.",
        ],
      },
      {
        name: "Vieil-Onex",
        heading: "Serrurier au Vieil-Onex et sur le coteau sud",
        note: "L'ancien village, au point le plus haut de la commune (426 m).",
        body: [
          "Le Vieil-Onex occupe le haut du plateau qui monte depuis le Rhône, au bord de la route de Chancy ; plus au sud, les villas s'étagent jusqu'à la plaine de l'Aire. Chaque maison a sa porte d'entrée, souvent une porte de garage et un accès au jardin, avec des serrures d'âges différents : une porte récente peut y côtoyer une serrure d'origine.",
        ],
      },
      { name: "Belle-Cour", note: "Le quartier le plus récent d'Onex, au sud de la route de Chancy." },
      { name: "Pré-Longet", note: "Quartier résidentiel du sud de la commune." },
      { name: "Gros-Chêne", note: "Autour du parc et de l'école du Gros-Chêne." },
      { name: "Les Évaux", note: "Le parc de 55 hectares au bord du Rhône, en contrebas de la Cité, avec ses terrains de sport." },
      { name: "Cressy – Marais", note: "Secteur en limite de Confignon et de Bernex, Cressy s'étendant sur les trois communes." },
    ],
    services: {
      "ouverture-de-porte": [
        "Porte claquée au dixième étage d'une tour de la Cité : en règle générale, le pêne se travaille sans percer et le cylindre ne bouge pas. Si un enfant est seul à l'intérieur, ou si une plaque est restée allumée, appelez sans attendre le 118 : c'est une urgence pour les pompiers, pas seulement pour un serrurier.",
        "Sur le coteau, la porte d'entrée d'une villa a parfois été renforcée après coup, avec une serrure supplémentaire ou une porte de sécurité. Décrivez-la au téléphone (bois ou métal, nombre de serrures) : la méthode et le prix en dépendent.",
      ],
      "changement-de-serrure": [
        "Trousseau perdu au parc des Évaux ou dans le tram, avec une étiquette portant votre nom ou votre adresse ? Une ouverture ne suffit pas : faites changer le cylindre dans la foulée, car celui qui trouve les clés sait aussi où elles servent.",
        "Sur le coteau, si vous ne voulez pas tout remplacer d'un coup, commencez par la porte d'entrée, puis par la porte de garage qui communique avec la maison : ce sont les deux accès les plus sensibles.",
      ],
      "apres-effraction": [
        "Une porte palière forcée au pied-de-biche garde souvent un encadrement déformé et une gâche arrachée. Une fois le constat fait par la police (117), nous la remettons en état de fermer à clé ; le remplacement définitif de la porte, qui appartient à l'immeuble, se règle avec la gérance.",
        "Dans une villa, une effraction ne passe pas toujours par la porte principale : nous vérifions aussi la porte de garage et l'accès au jardin, et la facture récapitule tout ce qui a été sécurisé.",
      ],
    },
    faqs: [
      {
        q: "Quel délai pour venir à Onex depuis Vernier ?",
        a: "Aucun délai fixe n'est affiché ici : tout dépend de l'heure, du trafic sur la route de Chancy et du chantier que nous terminons. Nous vous le communiquons à l'appel, en même temps que le prix, avant de prendre la route.",
      },
      {
        q: "Je suis locataire à la Cité-Nouvelle : puis-je faire changer mon cylindre ?",
        a: "Oui, mais parlez-en d'abord à votre gérance ou à la fondation propriétaire : si le cylindre fait partie du plan de fermeture, c'est elle qui commande la pièce compatible. En cas d'urgence, par exemple une clé perdue avec votre adresse, nous mettons la porte en sécurité dans l'intervalle.",
      },
      {
        q: "Intervenez-vous aussi du côté Lancy de la Cité ?",
        a: "Oui. La Cité-Nouvelle se prolonge sur Lancy, et nous intervenons des deux côtés de la limite communale. Indiquez simplement l'adresse exacte et l'étage.",
      },
      {
        q: "Ma porte palière a été forcée : qui paie la réparation, moi ou la gérance ?",
        a: "Cela dépend des contrats. Déclarez l'effraction à votre assurance ménage et signalez-la à la gérance, qui transmettra à l'assurance de l'immeuble si nécessaire. Le constat de police et notre facture détaillée servent de justificatifs dans les deux cas.",
      },
    ],
  },
}
