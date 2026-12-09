import type { ZoneDetail } from "@/content/zones-detail"

/**
 * Commune pages, part B: Lancy, Carouge, Plan-les-Ouates, Troinex.
 *
 * Geography verified against official sources (lancy.ch welcome brochure 2026,
 * Carouge and Lancy plans directeurs communaux, Troinex PDCom, Plan-les-Ouates
 * heritage map, ge.ch, Wikipédia FR) and OpenStreetMap for road links.
 * No arrival times, no invented interventions, no CHF amounts, no France content.
 */
export const ZONES_PART_B: Record<string, ZoneDetail> = {
  lancy: {
    metaTitle: "Serrurier à Lancy · 24h/24 | Serrurier Nova",
    metaDescription:
      "Serrurier à Lancy : Petit-Lancy, Grand-Lancy, Pont-Rouge, Palettes, La Chapelle. Joignable 24h/24, prix annoncé avant le déplacement.",
    lead:
      "Le Petit-Lancy sur son plateau, le Grand-Lancy et La Chapelle de l'autre côté du vallon de l'Aire : Lancy commence au bout du pont Butin, juste en face de Vernier et de notre atelier de Châtelaine.",
    context: {
      title: "Lancy, troisième commune du canton, entre cités des années 1960 et quartiers neufs",
      body: [
        "Avec plus de 37 000 habitants, Lancy est la troisième commune la plus peuplée du canton. Ses trois localités, le Petit-Lancy, le Grand-Lancy et La Chapelle, occupent deux plateaux séparés par le vallon de l'Aire. Le Petit-Lancy, le plus élevé, garde autour de la route de Chancy un tissu ancien, dont un groupe de maisons ouvrières protégé par un plan de site.",
        "Le Grand-Lancy a grandi autrement. Les immeubles des Palettes, prévus par un plan d'aménagement de 1958, sont sortis de terre dans les années 1960 : six étages sur rez, de la verdure autour, et des portes palières identiques d'un palier à l'autre. Les Semailles, les Pontets et les Morgines relèvent de la même famille de grands ensembles.",
        "La commune s'est ensuite fortement densifiée, avec plus de 20 % d'habitants supplémentaires entre 2008 et 2020. Près de la gare de Lancy-Pont-Rouge, desservie par le Léman Express depuis 2019, de nouveaux bureaux et logements sont sortis de terre, et La Chapelle s'est couverte d'immeubles récents. Portes neuves, cylindres livrés avec le bâtiment : rien à voir avec les Palettes.",
      ],
    },
    access: [
      "Seul le Rhône sépare l'atelier de Lancy. L'avenue de l'Ain conduit au pont Butin, limite entre Vernier et Lancy, puis la route du Pont-Butin monte au Petit-Lancy et croise la route de Chancy au carrefour des Esserts.",
      "Plus loin, la route du Grand-Lancy part vers la Praille et Pont-Rouge, et l'avenue des Communes-Réunies longe les Palettes jusqu'à la route de Saint-Julien, porte d'entrée du Bachet-de-Pesay et de La Chapelle.",
    ],
    quartiers: [
      {
        name: "Petit-Lancy",
        heading: "Serrurier au Petit-Lancy",
        note: "Le plateau le plus haut, entre le pont Butin et la route de Chancy.",
        body: [
          "Le Petit-Lancy mêle maisons anciennes, villas et immeubles de plusieurs époques. Entre la route de Chancy, le chemin de l'Épargne et le chemin des Pâquerettes, les maisons ouvrières ont gardé leur gabarit modeste et leurs jardins : sur leurs portes en bois, on préserve d'abord l'encadrement, souvent aussi ancien que la maison.",
        ],
      },
      {
        name: "Grand-Lancy",
        heading: "Serrurier au Grand-Lancy",
        note: "De l'ancien noyau villageois aux Palettes et aux Semailles.",
        body: [
          "Au Grand-Lancy, l'ancien noyau villageois voisine avec les barres des Palettes et des Semailles. Là, toutes les portes palières se ressemblent : au téléphone, donnez le numéro de l'entrée, l'étage et le nom sur la sonnette, pour ne réveiller personne d'autre en pleine nuit.",
        ],
      },
      { name: "Les Palettes", note: "Immeubles des années 1960 dans la verdure, prolongés vers le chemin des Fraisiers." },
      { name: "Les Semailles", note: "Immeubles des années 1980-1990, bâtis à la place de villas." },
      { name: "Pont-Rouge", note: "Gare du Léman Express, bureaux et logements de l'Adret." },
      { name: "La Chapelle", note: "Quartier partagé avec Plan-les-Ouates ; côté Lancy, immeubles livrés en 2014 et en 2018." },
      { name: "La Praille", note: "Le Stade de Genève, un grand centre commercial et des zones d'activités." },
      { name: "Bachet-de-Pesay", note: "Dépôt et centre technique des TPG, halte Lancy-Bachet." },
    ],
    services: {
      "ouverture-de-porte": [
        "Aux Palettes, la porte a des décennies d'usage et s'ouvre en général sans percer. À Pont-Rouge ou à La Chapelle, le battant neuf est plus rigide : nous choisissons une technique qui le préserve, et vous savez avant de commencer s'il faudra toucher au cylindre.",
        "Au Petit-Lancy, une porte en bois dans un encadrement ancien travaille avec les saisons. Si elle frottait déjà, elle peut rester coincée même avec la bonne clé : il s'agit alors de libérer le battant, pas d'ouvrir la serrure.",
      ],
      "changement-de-serrure": [
        "Un cylindre doit affleurer des deux côtés du battant : s'il dépasse côté palier, il offre une prise à l'arrachage. Entre une porte des Palettes et une porte récente, l'épaisseur varie beaucoup ; la mesure se prend donc sur place.",
        "Dans les immeubles neufs de Pont-Rouge, prévenez votre gérance avant de remplacer un cylindre : s'il appartient au système de clés de l'immeuble, elle vous dira quel modèle commander.",
      ],
      "apres-effraction": [
        "Aux Palettes ou aux Morgines, une porte palière forcée garde parfois un battant en état, avec une gâche arrachée ou un cylindre cassé. Après le constat de police, nous changeons ces pièces pour que la porte ferme de nouveau à clé ; chacune figure sur une facture détaillée, à joindre à votre déclaration d'assurance.",
        "Un sac volé avec vos clés et un document portant votre adresse, c'est une porte que quelqu'un d'autre peut ouvrir. Même sans trace d'effraction, signalez le vol à la police et faites remplacer le cylindre sans attendre.",
      ],
    },
    faqs: [
      {
        q: "Votre atelier est-il loin de Lancy ?",
        a: "Non. Il se trouve à Châtelaine, sur l'autre rive du Rhône, et le pont Butin relie directement Vernier au Petit-Lancy. C'est au téléphone, avec le prix, que vous saurez quand nous pouvons être chez vous.",
      },
      {
        q: "Intervenez-vous aussi au Grand-Lancy et à La Chapelle ?",
        a: "Oui, dans les trois localités de la commune, ainsi qu'à Pont-Rouge, aux Palettes, aux Semailles, à la Praille et au Bachet-de-Pesay.",
      },
      {
        q: "Un soir de match au Stade de Genève, pouvez-vous venir à la Praille ?",
        a: "Oui. La circulation peut être plus dense autour du stade ces soirs-là ; nous en tenons compte en vous annonçant le délai.",
      },
      {
        q: "Mon immeuble de La Chapelle est côté Plan-les-Ouates : cela change-t-il quelque chose ?",
        a: "Non. Le quartier est à cheval sur les deux communes, et nos conditions sont les mêmes des deux côtés de la limite, prix annoncé avant de venir compris.",
      },
    ],
  },

  carouge: {
    metaTitle: "Serrurier à Carouge · 24h/24 | Serrurier Nova",
    metaDescription:
      "Serrurier à Carouge : Vieux-Carouge, Tours, Fontenette, Val-d'Arve, Pinchat. Jour et nuit au même tarif, prix connu avant notre venue.",
    lead:
      "Ville sarde au bord de l'Arve, Carouge juxtapose les maisons basses du Vieux-Carouge, les Tours des années 1960 et des quartiers en pleine mutation. Nous y intervenons à toute heure, depuis notre atelier de Châtelaine.",
    context: {
      title: "Carouge, une ville sarde devenue genevoise",
      body: [
        "En 1754, le traité de Turin fait passer Carouge, alors un hameau de quelques maisons et auberges, au royaume de Sardaigne, qui veut en faire une rivale de Genève. Le plan Garella de 1772 organise la future ville, des architectes italiens dessinent ses maisons, et Carouge reçoit le titre de ville en 1786. Elle ne rejoint le canton de Genève qu'en 1816 ; la place de Sardaigne rappelle ce passé.",
        "Près de 23 000 personnes vivent aujourd'hui sur moins de trois kilomètres carrés, ce qui fait de Carouge l'une des communes les plus denses du canton. Le centre historique, protégé depuis 1950 et reconnu comme site construit d'importance nationale, forme un réseau d'îlots fermés sur des cours intérieures. Avec le quartier des Tours, ce secteur central compte environ 6 000 habitants.",
        "Autour de ce cœur, la ville change par secteurs. Les Tours de Carouge, élevées entre 1958 et 1963 au-dessus d'un vaste espace vert, ont fortement augmenté la population de l'époque. À l'est, d'anciens quartiers d'artisanat se renouvellent ; au sud, le plateau de Pinchat garde la petite zone de villas de la commune ; à l'ouest, Grosselin reste une zone d'ateliers et d'entreprises. Chaque secteur a ses portes, du battant de bois d'époque à la porte d'immeuble tout juste livrée.",
      ],
    },
    access: [
      "Depuis Châtelaine, l'avenue de l'Ain mène au pont Butin. La route du Pont-Butin, la route du Grand-Lancy puis la route des Jeunes traversent Lancy, et l'avenue de la Praille, qui passe devant la gare de Lancy-Pont-Rouge, conduit au nord de Carouge.",
      "Pour le sud de la commune, Pinchat, la Tambourine ou Grange-Collomb, l'itinéraire passe plutôt par le Rondeau de Carouge, carrefour de la route de Saint-Julien, de la route de Drize et de la route du Val-d'Arve.",
    ],
    quartiers: [
      {
        name: "Vieux-Carouge",
        heading: "Serrurier au Vieux-Carouge",
        note: "Le centre sarde : place du Marché, rue Saint-Joseph, rue Ancienne, place du Temple.",
        body: [
          "Le Vieux-Carouge se lit comme une suite d'îlots fermés : maisons de deux ou trois niveaux sur rue, balcons de bois côté cour, jardins cachés derrière les façades. Une partie des logements donne sur la cour plutôt que sur la rue, et un plan de site désigne les bâtiments à maintenir pour leur intérêt architectural ou historique.",
          "Au rez-de-chaussée, les arcades accueillent commerces, services et artisans. Certaines deviennent des bureaux, une évolution que la commune encadre depuis 2019 par un plan d'utilisation du sol.",
        ],
      },
      {
        name: "Fontenette",
        heading: "Serrurier à la Fontenette",
        note: "À l'est du centre, jusqu'aux rives de l'Arve, un secteur en plein renouvellement.",
        body: [
          "Entre le Vieux-Carouge et la rue de la Fontenette, les anciens quartiers d'artisanat, autour des rues de la Tannerie et des Moraines, se transforment par étapes. Si vous emménagez dans un bâtiment fraîchement terminé, demandez si les cylindres de chantier ont bien été remplacés par les définitifs : pendant les travaux, des clés provisoires passent entre de nombreuses mains.",
        ],
      },
      { name: "Tours de Carouge", note: "Cinq tours et 664 logements construits entre 1958 et 1963, autour d'un grand espace vert." },
      { name: "Val-d'Arve", note: "Le long de l'Arve : piscine, stade, berges et immeubles de plusieurs époques." },
      { name: "Pinchat", note: "Plateau au sud de la route de Saint-Julien : villas, cycle d'orientation, Clos de Pinchat." },
      { name: "Battelle et la Tambourine", note: "Campus universitaire et quartier de logements autour du parc Battelle." },
      { name: "Grange-Collomb", note: "Villas aux décors variés, entourées de grands jardins arborés." },
      { name: "Grosselin", note: "Zone d'ateliers et d'entreprises du secteur Praille-Acacias-Vernets." },
    ],
    services: {
      "ouverture-de-porte": [
        "Dans le Vieux-Carouge, une porte claquée, c'est parfois deux portes : celle de l'allée ou du passage vers la cour, puis celle du logement. Si la première est fermée à clé la nuit, dites-le en appelant ; un voisin peut parfois l'ouvrir, ce qui évite une seconde ouverture.",
        "Aux Tours, une porte palière simplement tirée derrière soi s'ouvre en principe sans dégât. La porte vitrée d'une arcade demande d'autres précautions : ouvrir sans fendre le verre ni marquer le profilé.",
      ],
      "changement-de-serrure": [
        "Reprendre une arcade du Vieux-Carouge, c'est hériter de clés dont vous ignorez le nombre : anciens exploitants, employés, propriétaire. Changer le cylindre de la porte sur rue, et celui de l'accès à la cour s'il dépend de vous, règle la question dès la remise des locaux.",
        "Sur une porte ancienne d'un immeuble protégé, le plus sûr est de garder la serrure et les ferrures d'origine et de ne remplacer que le cylindre, quand la serrure en possède un. Pour toute modification visible, parlez-en d'abord au propriétaire ou à la gérance.",
      ],
      "apres-effraction": [
        "Une arcade sur rue est plus exposée qu'un appartement en étage. Si votre boutique ou votre atelier a été forcé, appelez la police pour le constat ; nous faisons ensuite en sorte que la porte ferme de nouveau à clé, en attendant la réparation définitive.",
        "Une porte qui a résisté n'est pas forcément intacte : un cylindre attaqué à la pince ou à la perceuse peut encore tourner sans plus rien protéger. Après une tentative aux Tours ou à la Fontenette, faites-le contrôler.",
      ],
    },
    faqs: [
      {
        q: "Mon appartement donne sur une cour du Vieux-Carouge : que dois-je préciser ?",
        a: "L'adresse de l'entrée sur rue, le code ou la sonnette s'il y en a, puis le chemin jusqu'à votre porte : cour, escalier, étage. La nuit, ces détails évitent de chercher dans les passages.",
      },
      {
        q: "Mon immeuble est protégé : peut-on quand même changer la serrure ?",
        a: "Le cylindre, en général oui, car il ne modifie pas l'aspect de la porte. Pour remplacer une serrure ou une ferrure ancienne visible, demandez d'abord l'accord du propriétaire, qui connaît les contraintes de l'immeuble.",
      },
      {
        q: "Venez-vous aussi à Pinchat, à la Fontenette et au Val-d'Arve ?",
        a: "Oui, dans toute la commune : Vieux-Carouge, Tours, Fontenette, Val-d'Arve, Pinchat, Battelle, la Tambourine, Grange-Collomb et Grosselin.",
      },
      {
        q: "Le prix change-t-il si vous venez à Carouge un samedi soir ?",
        a: "Non. Nous ne majorons ni les nuits, ni les week-ends, ni les jours fériés ; vous connaissez le montant avant que nous prenions la route.",
      },
    ],
  },

  "plan-les-ouates": {
    metaTitle: "Serrurier à Plan-les-Ouates · 24h/24 | Serrurier Nova",
    metaDescription:
      "Serrurier à Plan-les-Ouates : village, Arare, Saconnex-d'Arve, La Chapelle-Les Sciers, ZIPLO. 24h/24, prix donné au téléphone avant de venir.",
    lead:
      "Fermes anciennes dans les hameaux, immeubles récents, manufactures horlogères : Plan-les-Ouates a plusieurs visages de part et d'autre de la route de Saint-Julien. Nous y intervenons 24h/24.",
    context: {
      title: "Plan-les-Ouates, de la plaine des milices aux manufactures",
      body: [
        "Le nom désigne une plaine marécageuse au sud de la route de Saint-Julien, où les habitants des hameaux menaient paître leurs bêtes. De 1819 à 1874, l'État de Genève y installe le camp d'exercice de ses milices, et les revenus de cette location finissent par diviser la grande commune de Compesières : en 1851, Plan-les-Ouates devient autonome. Le village, appelé « Vers » jusqu'au XVIIIᵉ siècle, s'est étiré le long de la route de Saint-Julien, une ancienne voie romaine.",
        "Longtemps agricole, la commune compte aujourd'hui plus de 12 000 habitants et environ un millier d'entreprises. Sa zone industrielle, la ZIPLO, est tournée vers l'industrie manufacturière et surtout l'horlogerie : des manufactures comme Rolex, Patek Philippe ou Vacheron Constantin sont implantées sur la commune, et l'École d'horlogerie de Genève s'est installée à l'Espace Tourbillon en 2023.",
        "Le logement suit deux logiques. D'un côté, les hameaux d'Arare et de Saconnex-d'Arve ont gardé leurs maisons paysannes accolées, leurs fontaines couvertes et des domaines des XVIIᵉ et XVIIIᵉ siècles. De l'autre, des immeubles plus récents entourent le village et forment, à La Chapelle-Les Sciers, un quartier entier achevé en 2021.",
      ],
    },
    access: [
      "Plan-les-Ouates se rejoint en traversant Lancy : pont Butin, route du Pont-Butin, puis avenue des Communes-Réunies jusqu'à la route de Saint-Julien, l'axe qui traverse le village.",
      "Pour Saconnex-d'Arve, la route du Camp quitte la route de Saint-Julien et rejoint la route de Saconnex-d'Arve, le long de laquelle s'alignent les deux hameaux.",
    ],
    quartiers: [
      { name: "Le village", note: "Village-rue de la route de Saint-Julien : mairie dans l'ancienne école de 1853, Château blanc, place des Bourneaux." },
      {
        name: "Arare",
        heading: "Serrurier à Arare",
        note: "Hameau d'environ 300 habitants sur la moraine, entre Arare-Dessus et Arare-Dessous.",
        body: [
          "Arare est l'un des plus anciens lieux habités de la commune. Autour de la fontaine et de l'ancienne laiterie d'Arare-Dessous, et le long du chemin Marc-Charrot, les maisons paysannes sont accolées les unes aux autres. Rénovées à plusieurs reprises, elles ont gardé beaucoup de traits de l'architecture rurale : une porte d'époque peut y cacher un cylindre récent, ou l'inverse.",
        ],
      },
      { name: "Saconnex-d'Arve", note: "Deux hameaux, Dessus et Dessous, le long de la route de Saconnex-d'Arve ; tour médiévale et distillerie de 1895." },
      { name: "La Chapelle-Les Sciers", note: "Quartier récent à cheval sur Lancy ; côté Plan-les-Ouates, immeubles terminés en 2021." },
      {
        name: "ZIPLO",
        heading: "Serrurier dans la ZIPLO",
        note: "La zone industrielle de Plan-les-Ouates : horlogerie, ateliers, bureaux.",
        body: [
          "Dans la zone industrielle, un même bâtiment réunit souvent entrée principale, accès de livraison, locaux techniques et bureaux. Les cylindres peuvent y faire partie d'un organigramme : une clé générale pour la direction, des clés limitées pour chaque service.",
        ],
      },
      { name: "Pré-du-Camp", note: "L'ancienne plaine des milices : école, piscine publique et promenade du mail." },
    ],
    services: {
      "ouverture-de-porte": [
        "À La Chapelle-Les Sciers, les portes palières sont neuves. Claquée sans tour de clé, une telle porte s'ouvre en principe sans laisser de trace ; verrouillée, elle demande plus de travail, et nous vous expliquons avant ce que cela implique pour la serrure.",
        "Dans une ferme d'Arare ou de Saconnex-d'Arve, la porte d'entrée peut être un lourd battant de bois à serrure ancienne. Nous privilégions les techniques qui ne marquent pas le bois, quitte à passer un peu plus de temps sur l'ouverture elle-même.",
      ],
      "changement-de-serrure": [
        "Sur une vieille porte paysanne, la fermeture se résume parfois à une serrure en applique vissée sur le battant. La remplacer par une serrure à cylindre de sécurité, en gardant la porte d'origine, renforce nettement une maison ancienne sans en changer le caractère.",
        "Dans la ZIPLO, si votre bâtiment a un organigramme, le cylindre de remplacement doit être commandé avec les références de l'installation, que détient votre service technique ou le fournisseur du système. Décrivez la situation au téléphone : nous vous dirons ce qui est possible pour la porte concernée.",
      ],
      "apres-effraction": [
        "Dans les maisons accolées des hameaux, l'effraction peut passer par une ancienne grange ou une dépendance moins bien fermée que l'entrée. Après le constat de police, nous sécurisons l'accès utilisé et vous signalons les autres portes qui présentent la même faiblesse.",
        "Pour un local d'entreprise forcé, la porte est d'abord remise en état de fermer. La réparation définitive fait l'objet d'un devis séparé, à transmettre à l'assureur de la société.",
      ],
    },
    faqs: [
      {
        q: "Plan-les-Ouates est loin de Vernier : vous déplacez-vous quand même ?",
        a: "Oui. La commune se rejoint par le pont Butin et la traversée de Lancy. Comme partout dans le canton, vous connaissez le prix avant notre départ.",
      },
      {
        q: "Pouvez-vous facturer à notre entreprise de la ZIPLO ?",
        a: "Oui. Vous pouvez régler sur place par carte, TWINT ou en espèces, ou demander une facture au nom de l'entreprise.",
      },
      {
        q: "Ma maison de Saconnex-d'Arve a une vieille porte en bois : faut-il la changer pour être en sécurité ?",
        a: "Pas forcément. Une porte ancienne en bon état peut recevoir une serrure moderne à cylindre ; ce sont le battant et son encadrement qui décident de ce qui est faisable. Le prix vous est donné sur place, avant de commencer.",
      },
      {
        q: "Intervenez-vous dans les hameaux, à Arare et à Saconnex-d'Arve ?",
        a: "Oui : au village, à Arare-Dessus et Arare-Dessous, à Saconnex-d'Arve-Dessus et Saconnex-d'Arve-Dessous, au Pré-du-Camp, à La Chapelle-Les Sciers et dans la ZIPLO.",
      },
    ],
  },

  troinex: {
    metaTitle: "Serrurier à Troinex · 24h/24 | Serrurier Nova",
    metaDescription:
      "Serrurier à Troinex : Grand-Cour, Troinex-Ville, Troinex-Dessus, Marsillon, Saussac. 24h/24, prix annoncé au téléphone avant de vous rejoindre.",
    lead:
      "Au sud du canton, au pied du Salève, Troinex garde un visage de village : hameaux anciens, rues de villas et grandes serres maraîchères. Nous y intervenons 24h/24, depuis Châtelaine.",
    context: {
      title: "Troinex, un village entre villas et serres",
      body: [
        "Troinex compte un peu plus de 3 000 habitants sur environ 3,4 km², dont près des deux tiers sont des terres agricoles. Son nom viendrait du latin « Trionus-villa », le domaine de Trionus, et une voie romaine traversait déjà son territoire. Le cœur historique tient en quelques hameaux : la Grand-Cour, Troinex-Ville, Troinex-Dessus, Troinex-Dessous et Marsillon. Jusqu'au milieu du XXᵉ siècle, la vie du village se concentrait à la Grand-Cour, où se trouvaient l'école et la mairie.",
        "Les marais qui couvraient une partie de la commune ont été asséchés entre 1939 et 1947, puis couverts de serres et de tunnels : Troinex abrite aujourd'hui, au pied du Salève, l'une des plus vastes zones maraîchères de Suisse. Un tram a desservi le village de 1907 à 1952.",
        "Depuis le milieu du XXᵉ siècle, Troinex est surtout résidentiel. Les villas individuelles avec jardin dominent, complétées par de petits immeubles villageois construits par la commune en 1958 et en 1968, puis par des immeubles plus récents. Une maison compte plusieurs portes, chacune avec sa serrure : entrée, garage, cave, parfois une porte de jardin.",
      ],
    },
    access: [
      "Depuis Châtelaine, le trajet traverse Lancy par le pont Butin et l'avenue des Communes-Réunies, puis suit la route de Saint-Julien jusqu'au Rondeau de Carouge. De là, la route de Drize puis la route de Troinex mènent au village et à la place de la Mairie.",
    ],
    quartiers: [
      {
        name: "La Grand-Cour",
        heading: "Serrurier à la Grand-Cour",
        note: "L'ancien cœur du village : mairie, place de la Mairie et parc Malbine.",
        body: [
          "Autour de la place de la Mairie se regroupent les bâtiments publics qui forment le centre de la commune, ainsi que le parc Malbine, ouvert en 2017. Sur la place se dresse une copie de la Pierre-aux-Dames, bloc de granit sculpté de figures féminines découvert à Troinex en 1819. Les maisons anciennes du centre n'ont pas les mêmes portes que les villas récentes : précisez l'âge de la maison quand vous appelez.",
        ],
      },
      { name: "Troinex-Ville", note: "Hameau d'origine, né à la fin du Moyen Âge le long de l'ancienne voie romaine." },
      { name: "Troinex-Dessus et Troinex-Dessous", note: "Deux des hameaux historiques, aujourd'hui entourés de quartiers résidentiels." },
      { name: "Marsillon", note: "Autre hameau ancien du noyau historique de la commune." },
      { name: "Saussac", note: "Secteur de villas au nord-ouest du village, autour des chemins de Saussac et du Claiset." },
      { name: "Les Dolens", note: "Au sud-ouest du centre, le long du chemin des Dolens." },
      { name: "Zone maraîchère", note: "Grandes serres de la zone agricole spéciale, au sud et au sud-est de la commune." },
    ],
    services: {
      "ouverture-de-porte": [
        "Une villa verrouillée à clé demande plus de travail qu'une porte d'immeuble simplement claquée, car la serrure d'entrée d'une maison est souvent plus résistante. Avant de toucher à cette porte, nous vérifions avec vous s'il existe un accès plus simple, comme une porte de garage ou de service.",
        "Une porte de maison claque aussi facilement qu'une autre, par exemple en sortant au jardin, la clé restée à l'intérieur. Si une fenêtre est restée entrouverte, n'essayez pas d'escalader : signalez-le au téléphone, cela peut simplifier l'ouverture.",
      ],
      "changement-de-serrure": [
        "Vous aimeriez qu'une seule clé ouvre l'entrée, le garage et la cave ? Selon les marques et les serrures, c'est parfois possible en commandant les cylindres ensemble. Comptez les serrures concernées et posez la question au téléphone.",
        "Vous venez d'acheter une maison à Troinex ? Les anciens propriétaires ont pu confier des doubles à des proches, à un voisin ou à un jardinier. Changer les cylindres extérieurs vous rend la maîtrise de toutes les clés en circulation.",
      ],
      "apres-effraction": [
        "Dans une villa, l'entrée principale n'est pas la seule porte visée : une porte-fenêtre côté jardin, une porte de garage ou de cave peuvent l'être aussi. Une fois la police passée, nous remettons en état la porte forcée et contrôlons les autres serrures extérieures.",
        "Une effraction pendant les vacances est parfois découverte par un voisin. Si vous êtes absent, une personne de confiance présente sur place peut nous accueillir après le passage de la police, pour que la maison soit refermée avant votre retour.",
      ],
    },
    faqs: [
      {
        q: "Troinex est au sud du canton : est-ce plus cher ?",
        a: "Le prix dépend de l'intervention, pas de la commune, et il vous est annoncé au téléphone avant que nous quittions l'atelier de Châtelaine.",
      },
      {
        q: "Peut-on ouvrir l'entrée, le garage et la cave avec une seule clé ?",
        a: "Selon les marques et les serrures, c'est parfois possible en remplaçant les cylindres par une série commandée ensemble. Dites-nous combien de portes sont concernées : nous vous dirons si c'est faisable et à quel prix.",
      },
      {
        q: "Répondez-vous vraiment le dimanche soir ?",
        a: "Oui. Le numéro sonne chez l'artisan lui-même, pas dans une centrale d'appel, tous les jours et à toute heure.",
      },
      {
        q: "Intervenez-vous à Troinex-Dessus, Troinex-Dessous et Marsillon ?",
        a: "Oui, dans toute la commune : la Grand-Cour, Troinex-Ville, Troinex-Dessus, Troinex-Dessous, Marsillon, ainsi que les secteurs de Saussac et des Dolens.",
      },
    ],
  },
}
