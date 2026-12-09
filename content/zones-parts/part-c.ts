import type { ZoneDetail } from "@/content/zones-detail"

/**
 * Commune pages, part C: Veyrier, Thônex, Chêne-Bougeries, Chêne-Bourg.
 *
 * Geography verified against official sources (ge.ch, commune websites,
 * Wikipédia FR/EN, cantonal road register rsg L 1 10.03). No arrival times,
 * no invented interventions, no prices, nothing about the French side.
 */
export const ZONES_PART_C: Record<string, ZoneDetail> = {
  veyrier: {
    metaTitle: "Serrurier à Veyrier · 24h/24 | Serrurier Nova",
    metaDescription:
      "Serrurier à Veyrier : village, Vessy, Sierne, Pinchat, Grands Esserts. Villas et immeubles neufs, 24h/24, prix annoncé au téléphone avant de partir.",
    lead:
      "Entre l'Arve et le pied du Salève, Veyrier est d'abord une commune de maisons, à laquelle s'ajoute le quartier neuf des Grands Esserts. Nous y venons à toute heure, en traversant le canton.",
    context: {
      title: "Veyrier : des villas, des hameaux anciens et un quartier neuf",
      body: [
        "Au début du XXᵉ siècle, Veyrier comptait environ 800 habitants ; ils sont aujourd'hui plus de 12 000. La commune occupe la rive gauche de l'Arve, et près d'un tiers de son territoire reste cultivé. Entre champs et forêts, ce sont surtout des villas qui ont poussé, à Bois-Gourmand comme sur une partie des plateaux de Pinchat et de Vessy.",
        "Le village s'est construit autour de son église depuis le Moyen Âge et conserve un château du XVIIIᵉ siècle. Avec le hameau de Sierne, il figure à l'Inventaire des sites construits à protéger en Suisse (ISOS) : derrière ces façades subsistent des vantaux épais et des serrures d'un autre âge.",
        "Sur le plateau de Vessy, l'État de Genève réalise le quartier des Grands Esserts : environ 1 200 logements à terme, une école et des commerces. Les premiers immeubles accueillent déjà leurs habitants, avec les questions propres à un bâtiment neuf : portes palières récentes, clés remises par la gérance.",
      ],
    },
    access: [
      "Veyrier se trouve à l'opposé de notre atelier sur la carte du canton. Depuis Châtelaine, on franchit le Rhône au pont Butin et l'on traverse Lancy, puis Carouge par la route de Saint-Julien et la route du Val-d'Arve, jusqu'au début de la route de Veyrier, qui borde le plateau de Vessy avant d'entrer au village.",
      "Vers la rive droite de l'Arve, seuls deux ponts relient la commune : celui de Vessy, signé Robert Maillart, et celui de Sierne, prolongé par la route du Pas-de-l'Échelle.",
    ],
    quartiers: [
      { name: "Veyrier-Village", note: "Place de l'Église et mairie : maisons anciennes, château, cafés." },
      { name: "Vessy", note: "La route de Vessy, du centre sportif jusqu'au pont de Maillart." },
      { name: "Les Grands Esserts", note: "Le nouveau quartier de l'État sur le plateau de Vessy, bordé par la route de Veyrier." },
      { name: "Sierne", note: "Hameau ancien inscrit à l'ISOS, au débouché du pont de Sierne." },
      { name: "Petit-Veyrier", note: "Voisin de Sierne, là où la route de l'Uche rejoint la route du Pas-de-l'Échelle." },
      { name: "Pinchat (côté Veyrier)", note: "Plateau partagé avec Carouge, théâtre d'une bataille contre les Savoyards en 1589." },
      { name: "Bois-Gourmand", note: "Quartier de villas organisé autour de son groupe scolaire, construit en 1999." },
      { name: "Grand-Donzel", note: "Au centre de la commune, autour du centre sportif communal." },
    ],
    services: {
      "ouverture-de-porte": [
        "Sur une porte de villa fermée à clé, la serrure multipoint bloque le vantail sur toute sa hauteur : l'ouverture demande alors davantage de travail. Avant d'en arriver là, repensez aux autres accès : l'entrée par le garage ou par la porte de service est parfois restée simplement tirée.",
        "Aux Grands Esserts, les serrures viennent d'être posées. Une porte claquée s'y ouvre en général sans dommage, et donc sans nouveau cylindre à faire commander par la gérance.",
      ],
      "changement-de-serrure": [
        "Quand vous reprenez une maison, personne ne sait vraiment qui a encore une clé : anciens propriétaires, agents immobiliers, entreprises de rénovation. Changer tous les cylindres extérieurs vous laisse un jeu dont vous connaissez chaque exemplaire.",
        "Une porte de maison donne directement sur l'extérieur : son cylindre subit pluie, gel et poussière. Si la clé entre mal ou doit être forcée, mieux vaut le remplacer avant qu'elle ne casse dedans.",
      ],
      "apres-effraction": [
        "Dans une maison, la porte d'entrée n'est pas forcément celle qui a été attaquée : vérifiez aussi le garage, la porte de service et les accès côté jardin. Quand la police a terminé son constat (117), nous faisons en sorte que chaque porte endommagée puisse de nouveau être fermée à clé.",
        "La facture décrit les dégâts constatés et le travail réalisé : joignez-la à votre déclaration de sinistre, avec les photos que vous aurez prises avant toute réparation.",
      ],
    },
    faqs: [
      {
        q: "Votre atelier est à Vernier : venez-vous vraiment jusqu'à Veyrier ?",
        a: "Oui. Veyrier est à l'autre extrémité du canton, et nous préférons le dire franchement : au téléphone, l'artisan vous donne un délai réaliste et le prix, puis c'est vous qui décidez s'il se met en route.",
      },
      {
        q: "Ma maison est en bordure des champs : comment vous guider de nuit ?",
        a: "Indiquez le nom exact du chemin et signalez un éventuel portail ou une allée privée. Allumez l'éclairage extérieur et gardez votre téléphone à portée de main.",
      },
      {
        q: "Une seule clé pour toute la maison, c'est possible ?",
        a: "C'est parfois possible, selon les marques et le type de serrure de chaque porte, avec une série de cylindres commandés ensemble. Décrivez vos portes au téléphone : nous vous dirons si c'est faisable et à quel prix.",
      },
      {
        q: "Intervenez-vous à Sierne, à Vessy et à Pinchat ?",
        a: "Partout dans la commune : le village, Vessy et les Grands Esserts, Sierne et Petit-Veyrier, Pinchat côté Veyrier, Bois-Gourmand et Grand-Donzel.",
      },
    ],
  },

  thonex: {
    metaTitle: "Serrurier à Thônex · 24h/24 | Serrurier Nova",
    metaDescription:
      "Serrurier à Thônex : Belle-Terre, Moillesulaz, Villette, Fossard, Petit-Thônex. Joignable 24h/24, sans majoration de nuit, prix annoncé avant de venir.",
    lead:
      "Des hameaux de Villette et de Fossard aux immeubles neufs de Belle-Terre, Thônex réunit plusieurs siècles d'habitat. Nous y intervenons de jour comme de nuit, une fois le prix convenu avec vous au téléphone.",
    context: {
      title: "Thônex : trois rivières, de vieux hameaux et un quartier sorti de terre",
      body: [
        "Près de 17 000 personnes vivent à Thônex, sur moins de 4 km² bordés par trois cours d'eau : la Seymaz à l'ouest, l'Arve au sud, le Foron à l'est. La commune actuelle date de 1869, quand Chêne-Bourg s'en est détaché. Au Moyen Âge pourtant, son centre était Villette, siège d'une seigneurie.",
        "Les noyaux villageois de Petit-Thônex, de Villette et de Fossard ont gardé leurs maisons anciennes, entourées de quartiers résidentiels peu denses et, au sud, de terres agricoles. Mais la commune compte aussi des milliers d'appartements : vieilles portes de village, portes de villa et portes palières s'y côtoient.",
        "Desservi par la route de Jussy et la route de Mon-Idée, Belle-Terre a accueilli ses premiers habitants fin 2021, avec 670 logements et une école. D'autres étapes doivent porter le quartier à environ 2 600 logements d'ici 2034.",
      ],
    },
    access: [
      "Thônex est à l'est du canton, de l'autre côté de la ville par rapport à Châtelaine. Après avoir franchi le Rhône, on suit la route de Chêne à travers Chêne-Bougeries, puis la rue de Genève, qui traverse Chêne-Bourg et Thônex jusqu'à Moillesulaz.",
      "Dans la commune, l'avenue Tronchet et la route de Jussy partent vers Belle-Terre et Mon-Idée, tandis que l'avenue de Thônex descend vers le pont de Sierne. La route de Malagnou, prolongée par la route Blanche, offre une autre entrée.",
    ],
    quartiers: [
      {
        name: "Belle-Terre",
        heading: "Serrurier à Belle-Terre",
        note: "Le quartier le plus récent de Thônex, desservi par la route de Jussy et la route de Mon-Idée.",
        body: [
          "Si la clé de votre appartement à Belle-Terre ouvre aussi l'entrée, le local à vélos ou la boîte aux lettres, elle appartient à un plan de clés propre au bâtiment. En cas de perte, prévenez d'abord la gérance : elle seule sait tout ce que cette clé permet d'ouvrir.",
        ],
      },
      { name: "Moillesulaz", note: "Ancien village-rue né du trafic de passage, au bout de la rue de Genève, au bord du Foron." },
      { name: "Villette", note: "Ancien centre seigneurial de la commune, au sud, entouré de terres agricoles." },
      { name: "Fossard", note: "Hameau du sud, dans la ceinture agricole qu'il partage avec Villette." },
      { name: "Petit-Thônex", note: "Noyau villageois ancien, aujourd'hui enserré par des quartiers résidentiels." },
      { name: "Pont-Bochet et Belle-Idée", note: "Au nord, le chemin du Pont-Bochet et le domaine de Belle-Idée, qui abrite l'Hôpital des Trois-Chêne." },
      { name: "Pierre-à-Bochet", note: "Carrefour où a été replacée la « pierre mouvante », un bloc préhistorique redécouvert en 1968." },
      { name: "Bois-des-Arts", note: "Quartier de la mairie historique, de l'école et de l'espace culturel du même nom." },
    ],
    services: {
      "ouverture-de-porte": [
        "Une porte palière récente, simplement tirée derrière vous, se rouvre en général sans toucher au cylindre, un vrai atout dans un immeuble à plan de clés, où tout remplacement passe par la gérance. Si elle a été verrouillée à clé, dites-le dès l'appel : on ne s'y prend pas de la même manière.",
        "Vous appelez pour un parent resté bloqué devant sa porte ? Donnez son adresse, l'étage et un numéro où le joindre. Le prix est convenu avec vous, et vous pouvez régler à sa place, sur facture.",
      ],
      "changement-de-serrure": [
        "Dans un immeuble à organigramme, ne remplacez pas votre cylindre de votre propre chef : un modèle standard n'ouvrirait plus les parties communes. La gérance commande le cylindre compatible ; nous pouvons ensuite le poser.",
        "Sac ou portefeuille volé avec les clés et une pièce où figure votre adresse ? Faites changer le cylindre de la porte d'entrée sans attendre, même si rien n'a été forcé, y compris la nuit ou le week-end.",
      ],
      "apres-effraction": [
        "Laissez les lieux en l'état et appelez le 117. Prenez des photos de la porte, du cylindre et du cadre, puis gardez le cylindre forcé une fois démonté : certaines assurances demandent à le voir.",
        "En vacances quand un voisin découvre la porte forcée ? Appelez-nous de là où vous êtes : nous convenons avec vous du prix et de la personne qui nous ouvrira, et la facture vous est adressée pour votre assureur.",
      ],
    },
    faqs: [
      {
        q: "Belle-Terre, Moillesulaz, Villette : couvrez-vous tout Thônex ?",
        a: "Oui, l'ensemble de la commune : Belle-Terre et Mon-Idée, Moillesulaz, Petit-Thônex, le Bois-des-Arts, les abords de l'Hôpital des Trois-Chêne et, au sud, Villette et Fossard.",
      },
      {
        q: "Combien coûte une ouverture de porte à Thônex ?",
        a: "Cela dépend de la porte et de sa fermeture : claquée ou verrouillée, appartement ou maison. Le montant exact vous est donné au téléphone avant tout déplacement, et il ne change pas la nuit, le dimanche ou un jour férié. La page Tarifs explique comment ce prix est établi.",
      },
      {
        q: "La porte de ma maison à Villette ferme avec une grosse clé ancienne : pouvez-vous l'ouvrir ?",
        a: "Le plus souvent, oui : ces serrures à l'ancienne s'ouvrent avec d'autres outils qu'un cylindre moderne. Décrivez la clé au téléphone (taille, forme du panneton) pour que l'artisan prépare la bonne méthode.",
      },
      {
        q: "J'emménage à Belle-Terre : dois-je changer le cylindre en arrivant ?",
        a: "Pas nécessairement. Dans un immeuble neuf, le nombre de clés remises figure dans l'état des lieux ; tant qu'aucune n'a été perdue, rien ne justifie un changement. Si le compte n'y est pas, signalez-le d'abord à la gérance.",
      },
    ],
  },

  "chene-bougeries": {
    metaTitle: "Serrurier à Chêne-Bougeries · 24h/24 | Serrurier Nova",
    metaDescription:
      "Serrurier à Chêne-Bougeries : Conches, Grange-Canal, Malagnou, la Gradelle, vieux village. 24h/24 sans majoration, prix annoncé avant le déplacement.",
    lead:
      "Villas de Conches et de Malagnou, ruelles pavées du vieux village, immeubles de la Gradelle : Chêne-Bougeries est une commune résidentielle et verte. Nous y intervenons 24h/24, prix annoncé d'avance.",
    context: {
      title: "Chêne-Bougeries : 225 ans de commune, des villas et un vieux village",
      body: [
        "Détachée de Thônex en 1801, Chêne-Bougeries fête en 2026 ses 225 ans de commune. Près de 15 000 habitants y vivent sur 4,13 km², entre la Ville de Genève à l'ouest, la Seymaz qui la sépare de Chêne-Bourg, et l'Arve qui dessine une boucle au sud de Conches.",
        "L'essentiel du territoire est classé en zone villas, de Conches à Malagnou. Les immeubles se regroupent dans quelques secteurs, la Gradelle et la Montagne en tête.",
        "Le cœur historique, autour de la rue du Vieux-Chêne et du pont du Péage sur la Seymaz, garde ses impasses pavées de galets de rivière. La commune possède aussi un temple elliptique inauguré en 1758, protégé depuis 1921. Dans ce bâti ancien, une même porte peut porter plusieurs serrures ajoutées au fil des générations.",
      ],
    },
    access: [
      "C'est la première commune que l'on rencontre en quittant la ville par la route de Chêne. Depuis Châtelaine, on traverse Genève et le Rhône avant de rejoindre l'un des trois axes qui y entrent : la route de Chêne par Grange-Canal, la route de Malagnou plus au sud, et la route de Florissant, côté Conches.",
      "La mairie est au 136 de la route de Chêne ; plus loin, la chaussée se resserre dans le goulet de Chêne-Bougeries avant de passer la Seymaz.",
    ],
    quartiers: [
      {
        name: "Conches",
        heading: "Serrurier à Conches",
        note: "Quartier de villas au sud, entre Florissant et la boucle de l'Arve.",
        body: [
          "Conches s'étend de Florissant jusqu'à la boucle de l'Arve, en bordure de Veyrier : des villas avec jardin, et l'ancienne maison Lombard, jadis annexe du Musée d'ethnographie, devenue Maison de la Créativité. Si votre propriété est fermée par un portail, expliquez au téléphone comment y accéder.",
        ],
      },
      { name: "Grange-Canal", note: "À l'ouest, à la limite de la ville, autour de la route de Chêne et du chemin de Grange-Canal." },
      { name: "Le vieux village", note: "Rue du Vieux-Chêne et pont du Péage : impasses pavées et maisons les plus anciennes." },
      { name: "La Gradelle", note: "Secteur d'immeubles, avec un parc et une maison de quartier au chemin de la Gradelle." },
      { name: "Malagnou et la Paumière", note: "Villas autour de la route de Malagnou ; la Paumière s'étend au sud de cette route." },
      { name: "Le Vallon", note: "Autour de la route du Vallon et des parcs Stagni et Audéoud." },
    ],
    services: {
      "ouverture-de-porte": [
        "Si votre villa de Conches ou de Malagnou est protégée par une alarme, pensez-y avant l'arrivée de l'artisan : l'ouverture de la porte la déclenchera. Ayez le code sous la main ou prévenez votre société de surveillance, pour éviter une sirène en pleine nuit.",
        "Dans les immeubles de la Gradelle ou de la Montagne, si vous êtes resté sur le palier, demandez à un voisin de nous ouvrir la porte de l'immeuble. Une porte palière simplement claquée s'ouvre alors en quelques minutes, en général sans perçage.",
      ],
      "changement-de-serrure": [
        "Dans les maisons du vieux village, il n'est pas rare qu'une porte cumule deux ou trois serrures d'époques différentes. Plutôt que de toutes les remplacer, mieux vaut souvent garder celle qui protège vraiment, en la dotant d'un cylindre moderne, et supprimer les autres en respectant le bois.",
        "Au fil des années, les clés d'une grande maison se dispersent : personnel de maison, jardinier, voisins qui arrosent pendant les vacances. Quand vous ne savez plus qui en détient une, changer les cylindres extérieurs permet de savoir à nouveau qui peut entrer.",
      ],
      "apres-effraction": [
        "Après un cambriolage, faites l'inventaire des clés : trousseau de secours rangé dans un tiroir, clés du garage ou d'une résidence secondaire. Si l'une d'elles a disparu, tous les cylindres qu'elle ouvre doivent être changés, y compris ceux des portes restées intactes.",
        "Faites d'abord constater l'effraction par la police (117). Nous refermons ensuite les portes touchées et vous remettons une facture détaillée, à transmettre sans tarder à votre assureur.",
      ],
    },
    faqs: [
      {
        q: "Conches fait-il partie de votre zone d'intervention ?",
        a: "Oui. Conches appartient bien à Chêne-Bougeries, et nous y intervenons comme dans le reste de la commune : Grange-Canal, Malagnou, le Vallon, la Gradelle, le vieux village.",
      },
      {
        q: "Puis-je faire changer mes cylindres avant de partir en vacances, sans urgence ?",
        a: "Bien sûr. Un changement de cylindre se planifie : convenez d'un moment, un soir de semaine ou un samedi, sans supplément. Indiquez le nombre de portes concernées pour que l'artisan prévoie le bon matériel.",
      },
      {
        q: "Ma porte du vieux village est ancienne : est-elle encore sûre ?",
        a: "Une porte en bois massif saine supporte très bien une serrure à cylindre récente ; c'est plus souvent la serrure que le vantail qui pèche. L'artisan regarde les deux sur place et vous dit sans détour ce qui mérite d'être remplacé.",
      },
      {
        q: "L'intervention peut-elle se dérouler en anglais ?",
        a: "Oui, l'artisan parle anglais : description de la porte, accord sur le prix et explications peuvent se faire dans cette langue.",
      },
    ],
  },

  "chene-bourg": {
    metaTitle: "Serrurier à Chêne-Bourg · 24h/24 | Serrurier Nova",
    metaDescription:
      "Serrurier à Chêne-Bourg : quartier de la gare, rue de Genève, Vieux-Bourg, Floraire, plateau de Bel-Air. 24h/24, prix annoncé avant le déplacement.",
    lead:
      "La plus petite commune du canton, et l'une des plus denses de Suisse : à Chêne-Bourg, on vit surtout en appartement, entre la rue de Genève et la gare du Léman Express. L'artisan y intervient 24h/24.",
    context: {
      title: "Chêne-Bourg : 1,28 km², une gare et beaucoup d'appartements",
      body: [
        "Avec 1,28 km², Chêne-Bourg est la plus petite commune genevoise par la surface. Près de 10 000 habitants s'y serrent. Séparée de Thônex en 1869, elle reste en partie entourée par sa voisine, tandis que la Seymaz marque sa limite avec Chêne-Bougeries.",
        "Le contraste est net : à Chêne-Bougeries comme à Thônex, la maison individuelle domine le bâti ; à Chêne-Bourg, les immeubles l'emportent. Depuis l'ouverture de la gare du Léman Express en 2019, le centre se densifie encore : la tour Opale, livrée en 2020, superpose commerces, bureaux et quatorze étages de logements, et un quartier d'environ 300 logements est planifié au chemin de la Mousse.",
        "Hormis les villas du plateau de Bel-Air, Chêne-Bourg, pour un serrurier, c'est donc avant tout des portes palières, des entrées d'immeuble à code ou à badge, et des arcades au pied des bâtiments récents.",
      ],
    },
    access: [
      "De Châtelaine, il faut traverser toute la ville, franchir le Rhône puis remonter la route de Chêne jusqu'au bout de Chêne-Bougeries. La rue de Genève est la rue principale de Chêne-Bourg.",
      "La gare et la place Favre sont toutes proches de cette rue, d'où part aussi la rue Jean-Pelletier. Au nord, l'avenue de Bel-Air dessert le plateau du même nom.",
    ],
    quartiers: [
      {
        name: "Quartier de la gare",
        heading: "Serrurier près de la gare de Chêne-Bourg",
        note: "Esplanade de la gare du Léman Express, tour Opale et immeubles récents.",
        body: [
          "Autour de la gare, plusieurs bâtiments récents mêlent logements, bureaux et commerces. Bloqué dehors dans ce secteur ? Donnez l'adresse précise de votre immeuble plutôt que « la gare », avec le nom de la sonnette : cela évite de chercher la bonne entrée au milieu de l'esplanade.",
        ],
      },
      { name: "Rue de Genève", note: "La rue principale, entre la Seymaz et Thônex." },
      { name: "Place Favre", note: "Baptisée en l'honneur de Louis Favre, l'ingénieur du tunnel ferroviaire du Gothard." },
      { name: "Vieux-Bourg", note: "Autour de l'avenue du Vieux-Bourg et du cimetière où repose le pianiste Dinu Lipatti." },
      { name: "Petit-Senn – Floraire", note: "Le secteur du parc Floraire, où se trouve la mairie." },
      { name: "Plateau de Bel-Air", note: "Zone de villas au nord, entre l'avenue de Bel-Air et le chemin du Petit-Bel-Air." },
    ],
    services: {
      "ouverture-de-porte": [
        "Sorti sur le palier sans clé ni téléphone, et la porte s'est refermée derrière vous ? Empruntez le portable d'un voisin et composez le 022 557 65 59. Précisez l'étage et s'il s'agit d'un immeuble ancien ou récent : la technique diffère.",
        "Une clé cassée dans le cylindre survient souvent sur une serrure déjà fatiguée. N'essayez pas de récupérer le morceau avec une pince ou de la colle : vous risquez de l'enfoncer davantage. Une fois le fragment extrait, nous vous disons si le cylindre peut rester.",
      ],
      "changement-de-serrure": [
        "Dans un appartement, le cylindre de la porte palière est la seule barrière entre votre logement et la cage d'escalier. S'il dépasse nettement de la porte ou si la clé force, un modèle protégé contre le perçage et l'arrachage, posé avec une rosace de sécurité, résiste bien mieux.",
        "Pour une arcade au pied des immeubles récents du centre, le cylindre peut être changé avant l'ouverture ou après la fermeture du magasin. Précisez si la porte est vitrée ou métallique.",
      ],
      "apres-effraction": [
        "Une tentative d'arrachage ou de perçage laisse un cylindre qui tourne peut-être encore, mais qui ne protège plus : il doit être remplacé, pas simplement remis en place. La facture précise la pièce changée et la raison du remplacement, ce que l'assurance ménage demande en général.",
        "Si la porte ne peut plus être verrouillée, une mise en sécurité provisoire évite que le logement reste ouvert jusqu'à la réparation définitive.",
      ],
    },
    faqs: [
      {
        q: "Intervenez-vous aussi sur le plateau de Bel-Air et au Vieux-Bourg ?",
        a: "Oui, sur tout le territoire, qui n'est pas grand : le quartier de la gare et la rue de Genève, la place Favre, le Vieux-Bourg, Floraire et le plateau de Bel-Air.",
      },
      {
        q: "Le dernier train est passé et je suis à la porte : venez-vous à 2 heures du matin ?",
        a: "Oui. L'artisan répond lui-même, de nuit comme de jour, au tarif de la journée, et vous annonce le prix avant de partir.",
      },
      {
        q: "Mon immeuble est récent : l'ouverture va-t-elle abîmer la porte ?",
        a: "Une porte d'appartement neuve qui a seulement claqué se rouvre d'ordinaire sans dégât ni perçage. Si elle est verrouillée à clé, l'artisan vous explique avant de commencer s'il faudra sacrifier le cylindre, et ce que cela coûte.",
      },
      {
        q: "Ma rue est-elle à Chêne-Bourg ou à Thônex ?",
        a: "Pour nous, cela ne change rien : les deux communes sont imbriquées et nous intervenons de part et d'autre aux mêmes conditions. Donnez simplement l'adresse complète.",
      },
    ],
  },
}
