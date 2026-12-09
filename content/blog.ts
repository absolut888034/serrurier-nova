export interface BlogSection {
  type: "p" | "h2" | "h3" | "ul" | "ol" | "callout" | "quote"
  content: string | string[]
}

export interface BlogFAQ {
  q: string
  a: string
}

export interface BlogPost {
  slug: string
  title: string
  /** <title> override when `title` + " | Serrurier Nova" would exceed 60 chars. */
  seoTitle?: string
  /** Used in card + meta description (~155 chars). */
  excerpt: string
  /** Longer paragraph shown on the /blog hub (what the article covers). */
  summary?: string
  /** Link to the matching service section, shown at the end of the article. */
  serviceLink?: { href: string; label: string }
  /** ISO 8601. */
  date: string
  dateDisplay: string
  category: "Sécurité" | "Urgence" | "Conseil" | "Choix matériel"
  readMinutes: number
  /** Image principale (illustration de la card). */
  image?: string
  /** Corps de l'article — sections successives. */
  body: BlogSection[]
  faqs?: BlogFAQ[]
  related?: string[]
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "comment-reconnaitre-un-faux-serrurier",
    title: "Comment reconnaître un faux serrurier à Genève",
    seoTitle: "Reconnaître un faux serrurier à Genève",
    serviceLink: { href: "/tarifs", label: "Nos tarifs : comment nous annonçons le prix avant de partir" },
    excerpt:
      "Quatre signes d'alerte pour démasquer une centrale d'arnaque avant qu'elle ne déplace un « technicien » chez vous. Et la bonne méthode pour appeler un vrai artisan.",
    summary:
      "Les annonces « serrurier urgence Genève » en tête de Google cachent souvent des plateformes téléphoniques qui sous-traitent l'intervention et gonflent la facture sur place. L'article décrit leur mode opératoire, les quatre signaux d'alerte à repérer dès l'appel (pas de prix avant déplacement, numéro inhabituel, aucune adresse dans le canton, espèces uniquement) et ce qu'un vrai serrurier fait autrement. À lire avant d'en avoir besoin.",
    date: "2026-04-22",
    dateDisplay: "22 avril 2026",
    category: "Sécurité",
    readMinutes: 6,
    image: "/images/svc-ouverture.png",
    body: [
      {
        type: "p",
        content:
          "Vous êtes enfermé dehors. Vous tapez « serrurier urgence Genève » dans Google. Le premier résultat sponsorisé annonce une intervention « dès 80 CHF » avec un numéro qui ressemble à un local. Vous appelez. Une voix professionnelle vous promet un technicien dans trente minutes. Trois heures plus tard, un homme arrive, perce votre cylindre en cinq minutes et vous présente une facture de 1 200 CHF. Vous êtes bloqué, il faut payer pour rentrer chez vous. Cette scène se rejoue plusieurs fois par semaine à Genève. Cet article vous donne les quatre signaux pour ne plus jamais vous faire avoir.",
      },
      {
        type: "h2",
        content: "Le mode opératoire des centrales d'arnaque",
      },
      {
        type: "p",
        content:
          "Les centrales d'arnaque ne sont pas des serruriers. Ce sont des plateformes téléphoniques, parfois basées à l'étranger, qui prennent votre appel, sous-traitent l'intervention à un « technicien » indépendant (souvent non qualifié, parfois sans certification) et touchent une commission sur la facture finale. Le « technicien » est rémunéré au pourcentage : plus la facture est élevée, plus il gagne. Toute la chaîne incitative pousse à la facture maximale.",
      },
      {
        type: "p",
        content:
          "Le procédé classique : devis flou au téléphone (« ça dépend, on verra sur place »), arrivée tardive volontaire (pour que vous soyez exaspéré et acceptiez tout), diagnostic alarmiste (« votre serrure est foutue »), perçage automatique (5 min, facturé comme une opération complexe), facture gonflée de prestations imaginaires (déplacement de nuit, supplément week-end, fourniture, main-d'œuvre étendue).",
      },
      {
        type: "h2",
        content: "Les quatre signaux d'alerte au téléphone",
      },
      {
        type: "h3",
        content: "1. Refus de donner un prix avant déplacement",
      },
      {
        type: "p",
        content:
          "Un vrai artisan vous donne une fourchette claire au téléphone — par exemple un prix forfaitaire pour une porte claquée, un prix annoncé pour une porte fermée à clé. Une centrale d'arnaque botte en touche : « il faut voir sur place ». C'est le signe le plus fiable, et le plus simple à tester. Si on ne vous donne pas un prix, raccrochez.",
      },
      {
        type: "h3",
        content: "2. Numéro surtaxé ou inhabituel",
      },
      {
        type: "p",
        content:
          "Les centrales utilisent souvent des numéros à 4 chiffres ou des préfixes 0800/0900 surtaxés. Un vrai serrurier genevois a un numéro fixe local (022) ou un mobile suisse (076, 077, 078, 079). Vérifiez aussi que le numéro affiché sur le site est le même que celui sur Google Business Profile et sur les autres annuaires (local.ch, search.ch, Pages Jaunes). Une cohérence stricte est le signe d'un vrai professionnel.",
      },
      {
        type: "h3",
        content: "3. Pas d'adresse physique vérifiable dans le canton",
      },
      {
        type: "p",
        content:
          "Demandez : « Quelle est l'adresse de votre atelier ? » Un vrai artisan répond en deux secondes. Une centrale hésite, donne une adresse vague (« on est à Genève, on intervient partout »), ou refuse. Faites le test inverse : tapez le nom de l'entreprise dans Google Maps. Si rien ne s'affiche, ou si l'adresse est différente de celle annoncée, c'est un mauvais signe.",
      },
      {
        type: "h3",
        content: "4. Paiement exigé uniquement en espèces",
      },
      {
        type: "p",
        content:
          "Un vrai serrurier accepte les cartes, TWINT, parfois la facture pour les régies et assurances. Une centrale d'arnaque pousse au paiement en espèces immédiat — c'est le seul moyen de garantir qu'il n'y aura pas de contestation a posteriori, ni de trace pour les autorités. Si on refuse votre carte, c'est très mauvais signe.",
      },
      {
        type: "h2",
        content: "Ce qu'un vrai serrurier fait différemment",
      },
      {
        type: "ul",
        content: [
          "Il décroche lui-même (pas un standard) et parle français sans accent commercial.",
          "Il vous donne une estimation honnête de délai avant de partir — pas une promesse miracle qu'il ne tiendra pas.",
          "Il vous donne un prix ferme, ou une fourchette serrée, basée sur ce que vous décrivez.",
          "Il commence par l'ouverture non destructive — perçage seulement si nécessaire, et toujours après vous avoir prévenu.",
          "Il vous remet une facture détaillée, conforme aux normes pour assurance ou régie.",
        ],
      },
      {
        type: "h2",
        content: "Les bons réflexes en cas d'urgence",
      },
      {
        type: "ol",
        content: [
          "Ne paniquez pas. Une porte claquée n'est jamais une urgence vitale.",
          "Avant d'appeler, vérifiez le statut du serrurier sur son Google Business Profile : note (cherchez 4,5 ★ et plus), nombre d'avis (au moins une vingtaine), ancienneté du profil (au moins deux ans).",
          "Au téléphone, exigez le prix et le délai. Si l'un des deux manque, raccrochez.",
          "Notez le nom et le prénom de la personne qui vient. Demandez sa carte professionnelle.",
          "Si quelque chose vous semble louche pendant l'intervention, vous pouvez refuser et appeler la police au 117.",
        ],
      },
      {
        type: "callout",
        content:
          "À Genève, un seul artisan répond à votre appel pour Serrurier Nova. Le prix et le délai sont annoncés au téléphone — pas de chiffre fantaisiste, pas de surfacturation une fois sur place. La facture est conforme aux assurances. Le 022 557 65 59 est répondu directement, sans standard.",
      },
    ],
    faqs: [
      {
        q: "Que faire si je me suis fait arnaquer par un faux serrurier ?",
        a: "Gardez la facture et tout document remis. Déposez plainte à la police (au 117 ou en commissariat). Si le paiement a été fait par carte, contactez votre banque pour signaler la transaction comme contestée. Pour les paiements en espèces, c'est plus difficile, mais une plainte bien documentée permet à la police de remonter à la centrale.",
      },
      {
        q: "Pourquoi tant de centrales d'arnaque opèrent-elles à Genève ?",
        a: "Marché à fort pouvoir d'achat, population stressée, urgences nocturnes fréquentes, beaucoup de touristes et d'expatriés peu familiers du marché local. Les centrales investissent massivement dans le référencement Google Ads pour apparaître en premier, ce qui leur permet de capter le trafic avant les artisans locaux.",
      },
      {
        q: "Les avis Google sont-ils fiables pour choisir un serrurier ?",
        a: "Ils le sont si vous les lisez en détail. Méfiez-vous des notes très élevées (5,0) avec très peu d'avis (3-5) — peuvent être fabriquées. Cherchez des avis détaillés, sur plusieurs années, qui mentionnent des situations concrètes. Un profil avec 30+ avis sur 3 ans, note 4,7+, est très probablement fiable.",
      },
    ],
    related: ["porte-claquee-que-faire", "cambriolage-points-faibles-porte"],
  },

  {
    slug: "porte-claquee-que-faire",
    title: "Porte claquée à Genève : que faire dans les dix premières minutes",
    seoTitle: "Porte claquée à Genève : que faire ?",
    serviceLink: { href: "/services/ouverture-de-porte#porte-claquee", label: "Ouverture d'une porte claquée : notre méthode" },
    excerpt:
      "Vous êtes sorti, la porte s'est refermée. Voici les bons gestes avant d'appeler, et ce qu'un serrurier fait à votre place pour ouvrir sans tout casser.",
    summary:
      "La porte claquée est l'urgence serrurerie la plus courante. Tout se joue sur une différence : la porte est-elle seulement claquée, ou fermée à clé ? L'article explique pourquoi cela change la méthode et le prix, les cinq gestes utiles avant d'appeler (une autre entrée ouverte, un double chez un voisin, la gérance et son service de nuit…), ce que fait le serrurier sur place et s'il faut changer la serrure ensuite.",
    date: "2026-03-15",
    dateDisplay: "15 mars 2026",
    category: "Urgence",
    readMinutes: 5,
    image: "/images/methode-01-appel.png",
    body: [
      {
        type: "p",
        content:
          "Le bruit sec de la porte qui se referme derrière vous. Le geste machinal pour la rouvrir. Le constat : vos clés sont à l'intérieur. À Genève, c'est l'une des urgences serrurerie les plus courantes — et l'une de celles qui se résolvent le mieux. Voici quoi faire dans les dix premières minutes pour éviter la panique, et la panique chère.",
      },
      {
        type: "h2",
        content: "Différence cruciale : claquée ou fermée à clé ?",
      },
      {
        type: "p",
        content:
          "Une porte claquée se referme par son simple pêne demi-tour (le pêne biseauté qui s'enfonce quand vous fermez sans tourner la clé). Une porte fermée à clé, en plus, a son pêne dormant engagé (qui sort en tournant la clé). Pour le serrurier, c'est une différence majeure : une porte claquée s'ouvre en quelques minutes avec une carte ou un by-pass ; une porte fermée à clé exige un crochetage plus fin.",
      },
      {
        type: "p",
        content:
          "Comment savoir laquelle vous avez ? Si vous êtes sûr de n'avoir pas tourné la clé en partant, c'est probablement une porte claquée. Si vous fermez systématiquement à clé (réflexe correct en Suisse), c'est une porte fermée à clé. Dites-le clairement au serrurier au téléphone — ça change l'outillage et la technique d'ouverture, et donc le devis.",
      },
      {
        type: "h2",
        content: "Les cinq gestes utiles avant d'appeler",
      },
      {
        type: "ol",
        content: [
          "Vérifiez toutes les autres entrées : fenêtre de cuisine, porte de balcon, porte de service. À Genève, les rez-de-chaussée et premiers étages avec balcons donnent parfois sur des accès oubliés.",
          "Demandez aux voisins immédiats s'ils ont un double de vos clés. Beaucoup de Genevois confient un double à un voisin de confiance — c'est le moment de tester si vous avez fait ce choix.",
          "Pour les locations : appelez la régie. Si vous êtes en heures ouvrables, c'est souvent la solution la plus rapide (et la moins chère).",
          "Si vous êtes en immeuble locatif, vérifiez le panneau d'affichage : certaines régies ont une astreinte de nuit pour ce type d'urgence.",
          "Si rien de tout cela ne fonctionne, appelez un serrurier indépendant. Évitez les premiers résultats sponsorisés Google — ce sont presque toujours des centrales d'appel.",
        ],
      },
      {
        type: "h2",
        content: "Ce que le serrurier fait à votre place",
      },
      {
        type: "p",
        content:
          "Un serrurier qualifié commence systématiquement par les techniques non destructives. Pour une porte claquée, l'outil principal est la carte de crédit (sur les serrures anciennes), la spatule fine ou le by-pass à boucle. Pour une porte fermée à clé, c'est le crochetage classique (pick + tension wrench), parfois le « bumping » contrôlé, ou le passage par un demi-cylindre pour les serrures qui le permettent.",
      },
      {
        type: "p",
        content:
          "Dans 9 cas sur 10, la serrure reste utilisable après l'intervention. Le perçage est le dernier recours — utilisé seulement pour les serrures haute sécurité fermées à clé qui résistent au crochetage. Un vrai serrurier vous prévient avant de percer et vous explique pourquoi cette option est devenue nécessaire.",
      },
      {
        type: "h2",
        content: "Combien de temps pour ouvrir une porte claquée ?",
      },
      {
        type: "p",
        content:
          "L'ouverture elle-même prend en général quelques minutes pour un professionnel équipé. Le délai total dépend surtout du temps de route, qui varie selon votre commune, l'heure et le trafic. Plutôt que de promettre un chiffre rond au téléphone qui se révélera faux une fois sur la route, un artisan honnête vous donne une estimation réaliste à l'appel et reste joignable s'il prend du retard.",
      },
      {
        type: "h2",
        content: "Et après ? Faut-il changer la serrure ?",
      },
      {
        type: "p",
        content:
          "Si la porte a juste été claquée et que la serrure est intacte (cas le plus fréquent), aucun remplacement n'est nécessaire. Si vous avez perdu vos clés et que vous craignez qu'elles soient utilisées par un tiers, le bon réflexe est de changer le cylindre — opération rapide, qui rend toutes vos anciennes clés inopérantes. Si l'ouverture a nécessité un perçage, le cylindre est à remplacer obligatoirement.",
      },
      {
        type: "callout",
        content:
          "À Genève, Serrurier Nova répond directement au 022 557 65 59, donne un prix au téléphone avant de partir, et tente toujours l'ouverture non destructive d'abord. Pas de centrale, pas de standard, pas de mauvaise surprise.",
      },
    ],
    faqs: [
      {
        q: "Mon assurance habitation couvre-t-elle l'intervention d'un serrurier pour une porte claquée ?",
        a: "Cela dépend de votre contrat. Beaucoup de polices d'assurance habitation en Suisse incluent une « assistance dépannage » qui couvre tout ou partie de la prestation, sous réserve de la franchise. Demandez la facture détaillée et soumettez-la à votre assureur — la grande majorité rembourse.",
      },
      {
        q: "Puis-je ouvrir moi-même une porte claquée avec une carte ?",
        a: "Pour les serrures anciennes (pêne biseauté simple), c'est techniquement possible, mais le risque de coincer la carte ou d'abîmer la gâche est réel. Pour les serrures modernes avec contre-pêne anti-carte (la majorité depuis 2010), c'est inutile. Mieux vaut appeler un professionnel.",
      },
      {
        q: "Combien coûte une intervention pour porte claquée à Genève ?",
        a: "Le prix dépend de l'heure, de la commune et du type de serrure. Un vrai artisan vous donne un prix forfaitaire au téléphone avant tout déplacement. Méfiez-vous des annonces « dès 80 CHF » : ce sont presque toujours des centrales d'appel qui facturent ensuite beaucoup plus.",
      },
    ],
    related: ["comment-reconnaitre-un-faux-serrurier", "cambriolage-points-faibles-porte"],
  },

  {
    slug: "cambriolage-points-faibles-porte",
    title: "Cambriolage à Genève : 5 points faibles d'une porte d'entrée",
    seoTitle: "Cambriolage : 5 points faibles d'une porte",
    serviceLink: { href: "/services/depannage-apres-effraction", label: "Dépannage après effraction à Genève" },
    excerpt:
      "Ce que les cambrioleurs cherchent en moins de trois minutes — et comment renforcer chaque faiblesse sans transformer votre entrée en bunker.",
    summary:
      "Une porte d'entrée cède rarement par où l'on croit. L'article passe en revue ses cinq points faibles — le cylindre, la fermeture sur un seul point, la gâche, les paumelles et le cadre — et, pour chacun, ce qui le rend vulnérable et comment le renforcer de façon proportionnée. Avec une dernière partie sur ce qu'il faut faire si vous avez déjà été cambriolé.",
    date: "2026-02-08",
    dateDisplay: "8 février 2026",
    category: "Sécurité",
    readMinutes: 7,
    image: "/images/svc-effraction.png",
    body: [
      {
        type: "p",
        content:
          "Un cambriolage par effraction dure rarement plus de cinq minutes. Si la porte résiste plus de trois minutes, dans 80 % des cas le cambrioleur abandonne et passe à la prochaine. La sécurité d'une porte d'entrée n'est pas une question d'absolu — c'est une question de temps qu'elle fait gagner. Voici les cinq points où la majorité des portes genevoises sont vulnérables, et comment les renforcer concrètement.",
      },
      {
        type: "h2",
        content: "1. Le cylindre : la cible principale",
      },
      {
        type: "p",
        content:
          "Le cylindre est la pièce que la clé fait tourner. C'est aussi la plus exposée : il dépasse souvent de la rosace, ce qui permet de l'attaquer au pied-de-biche (arrachement) ou à la pince-monseigneur (cassage). Un cylindre standard se brise en moins de 60 secondes pour un cambrioleur expérimenté.",
      },
      {
        type: "p",
        content:
          "La solution : un cylindre certifié anti-arrachement (norme A2P★, ★★ ou ★★★ selon le niveau de risque). Les marques de référence : Kaba expert, Mul-T-Lock, Bricard Octopus, Fichet Vertigo. Coût modéré pour une protection majeure, surtout si associée à une rosace renforcée qui masque le cylindre dans le dormant.",
      },
      {
        type: "h2",
        content: "2. Le point unique : un seul pêne, c'est trop peu",
      },
      {
        type: "p",
        content:
          "Beaucoup de portes anciennes en Suisse romande sont équipées d'une serrure « monopoint » : un seul pêne dormant. C'est suffisant contre une effraction opportuniste, insuffisant face à un cambrioleur déterminé. Une simple pesée au pied-de-biche entre l'ouvrant et le dormant peut suffire à arracher la gâche et ouvrir la porte.",
      },
      {
        type: "p",
        content:
          "La solution : passer en serrure multipoint (trois ou cinq points de fermeture, en haut, au milieu, en bas de la porte). La répartition des efforts rend la pesée inopérante. Pour les portes existantes, la pose d'un verrou supplémentaire en haut ou en bas est aussi efficace, à coût modéré.",
      },
      {
        type: "h2",
        content: "3. La gâche : le maillon faible souvent oublié",
      },
      {
        type: "p",
        content:
          "La gâche est la pièce métallique fixée sur le dormant qui reçoit le pêne. C'est elle qui « cède » sous la pesée si elle est mal fixée. Beaucoup de gâches standard sont vissées dans 10 mm de bois, ce qui ne résiste à rien.",
      },
      {
        type: "p",
        content:
          "La solution : une gâche renforcée, vissée dans le mur (pas seulement dans le chambranle), avec des vis de 60 mm minimum. C'est l'amélioration la moins chère du marché et l'une des plus efficaces. Comptez moins d'une heure d'intervention pour la pose.",
      },
      {
        type: "h2",
        content: "4. Les paumelles : la mauvaise surprise",
      },
      {
        type: "p",
        content:
          "Les paumelles (charnières) sont rarement vues comme un point faible. Pourtant, sur une porte qui s'ouvre vers l'intérieur, elles ne sont pas exposées — mais sur une porte qui s'ouvre vers l'extérieur (cas fréquent en immeubles collectifs à Genève), les axes des paumelles sont attaquables au pied-de-biche.",
      },
      {
        type: "p",
        content:
          "La solution : des paumelles anti-dégondage, avec axes intérieurs ou ergots qui retiennent la porte même si l'axe est cassé. Sur une porte blindée, c'est inclus d'origine. Sur une porte standard, c'est un upgrade simple à demander à votre serrurier.",
      },
      {
        type: "h2",
        content: "5. Le dormant lui-même : le plus difficile à renforcer",
      },
      {
        type: "p",
        content:
          "Le dormant est la structure fixe qui entoure la porte. Un dormant en bois ancien peut éclater sous pesée, peu importe la qualité de votre serrure. C'est le point le plus complexe à renforcer parce qu'il implique souvent une intervention sur le gros œuvre.",
      },
      {
        type: "p",
        content:
          "Les solutions, par ordre de coût croissant : (1) blindage de dormant (plaque acier vissée dans le bâti) ; (2) bloc-porte complet renforcé (ouvrant + dormant neufs, dormant scellé dans le gros œuvre) ; (3) porte blindée certifiée A2P BP1, BP2 ou BP3 selon le niveau de risque.",
      },
      {
        type: "h2",
        content: "Que faire si on a déjà été cambriolé ?",
      },
      {
        type: "p",
        content:
          "La première chose, c'est de ne toucher à rien et d'appeler la police au 117 — les traces (empreintes, ADN, traces d'outils) sont précieuses. Une fois le constat fait, le serrurier intervient en deux temps : d'abord la mise en sécurité (cylindre neuf ou fermeture provisoire), pour que la porte ferme de nouveau ; puis la remise en état définitive, avec si besoin un cylindre plus résistant. Notre page dépannage après effraction détaille chaque étape.",
      },
      {
        type: "callout",
        content:
          "Vous vous demandez si votre cylindre est vulnérable ? Appelez le 022 557 65 59 et décrivez votre porte : nous vous dirons si un changement de cylindre est utile, et à quel prix, avant tout déplacement.",
      },
    ],
    faqs: [
      {
        q: "Combien de temps gagne-t-on en passant en serrure A2P★★ ?",
        a: "La norme A2P certifie la résistance à l'effraction : ★ tient 5 minutes, ★★ tient 10 minutes, ★★★ tient 15 minutes. Au-delà de 3 minutes, la majorité des cambrioleurs abandonnent. Le passage à A2P★★ est donc le meilleur rapport qualité-prix pour un logement urbain.",
      },
      {
        q: "Mon assurance impose-t-elle un niveau de sécurité minimum ?",
        a: "Beaucoup de polices habitation suisses incluent une clause de « moyens de protection » : si votre serrure ne correspond pas aux exigences (souvent A2P★ minimum), l'assurance peut refuser ou réduire l'indemnisation en cas de cambriolage. Vérifiez votre contrat ou demandez à votre courtier.",
      },
      {
        q: "Une alarme remplace-t-elle une bonne porte ?",
        a: "Non, les deux sont complémentaires. La porte renforcée gagne du temps pendant lequel l'alarme alerte (police, voisins, centrale). Sans porte solide, l'alarme se déclenche après l'intrusion. Sans alarme, la porte solide retarde mais ne signale pas. L'idéal : les deux.",
      },
      {
        q: "Combien coûte une porte blindée A2P à Genève ?",
        a: "Le tarif dépend du niveau de certification (BP1, BP2 ou BP3) et de la marque (Fichet, Picard, Bricard). Un vrai serrurier vous donne un devis détaillé après visite de votre porte actuelle — c'est gratuit chez la plupart des artisans locaux. Méfiez-vous des prix annoncés sur internet sans visite.",
      },
    ],
    related: ["comment-reconnaitre-un-faux-serrurier", "porte-claquee-que-faire"],
  },
]

export const BLOG_CATEGORIES = ["Sécurité", "Urgence", "Conseil", "Choix matériel"] as const
