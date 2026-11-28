import type { GuidesCopy } from "./types";

// TEXTES PROPOSÉS — en attente de validation avant mise en ligne.
const fr: GuidesCopy = {
  ui: {
    home: "Accueil",
    guides: "Guides",
    eyebrow: "Guide pour propriétaires",
    hubTitle: "Guides pour les propriétaires sur la Côte d'Azur",
    hubLead:
      "Des explications concrètes sur le fonctionnement des travaux et de la construction en France — pour les propriétaires qui n'y vivent pas à l'année, nourries de plus de 30 ans de chantiers azuréens.",
    hubMetaTitle: "Guides : rénover et construire sur la Côte d'Azur | Plan B Concept",
    hubMetaDescription:
      "Guides pratiques pour propriétaires : autorisations d'urbanisme, vérifier une entreprise, qui fait quoi sur un chantier, piloter une rénovation depuis l'étranger.",
    updated: "Dernière mise à jour : 28 novembre 2026",
    disclaimer:
      "Ce guide donne des informations générales sur les règles applicables en France ; le PLU de votre commune ou votre situation peuvent changer la réponse. Il ne constitue pas un conseil juridique.",
    faqTitle: "Réponses rapides",
    relatedServices: "Comment je peux vous aider",
    otherGuides: "Autres guides",
    cta: "Parlez-moi de votre projet",
  },

  guides: {
    "renovating-in-france": {
      name: "Rénover en France depuis l'étranger",
      teaser: "Les étapes, les surprises, et comment garder la main sur une rénovation que vous ne pouvez pas suivre chaque semaine.",
      metaTitle: "Rénover un bien en France quand on vit à l'étranger | Guide",
      metaDescription:
        "Comment se déroule une rénovation en France pour un propriétaire à l'étranger : avant l'achat, autorisations, entreprises, assurances, TVA, saison et suivi à distance.",
      h1: "Rénover un bien en France quand on est propriétaire à l'étranger",
      lead:
        "Acheter sur la Côte d'Azur est la partie facile. Rénover depuis un autre pays — dans une autre langue, avec d'autres règles — est là où la plupart des propriétaires ont besoin d'aide. Voici comment cela fonctionne, étape par étape, et où les projets dérapent le plus souvent.",
      sections: [
        {
          h: "1. Avant d'acheter : savoir ce qu'implique la rénovation",
          p: [
            "Le meilleur moment pour comprendre une rénovation, c'est avant de signer. Le vendeur doit fournir des diagnostics techniques (performance énergétique et, selon l'âge et la situation du bien, amiante, plomb, termites, électricité, gaz…). Ils apportent beaucoup d'informations, mais ne remplacent pas un regard de professionnel du bâtiment.",
            "Si vous prévoyez des travaux importants, faites visiter le bien par quelqu'un d'expérimenté : structure, toiture, réseaux, ce que permet le PLU, et un ordre de grandeur réaliste du budget. Si les travaux dépendent d'une autorisation — une extension ou une piscine par exemple — vous pouvez demander au notaire d'insérer dans le compromis une condition suspensive d'obtention du permis.",
          ],
        },
        {
          h: "2. Les autorisations d'abord",
          p: [
            "Beaucoup de travaux nécessitent une autorisation de la mairie avant de commencer : déclaration préalable pour les modifications modestes, permis de construire pour les plus importantes. Comptez un à trois mois d'instruction selon les cas, plus le délai pendant lequel les voisins peuvent contester un permis. Démarrer sans la bonne autorisation expose à un arrêt des travaux — et à des difficultés lors de la revente.",
          ],
        },
        {
          h: "3. La façon française de construire",
          p: [
            "En France, les rénovations sont généralement réparties en lots séparés — maçon, plombier, électricien, menuisier, peintre — chacun avec son devis et son contrat, plutôt que confiées à une entreprise générale. Cela laisse de la souplesse sur les prix et les choix, mais quelqu'un doit coordonner l'enchaînement, les interfaces entre corps d'état et le planning. Sinon, c'est le propriétaire qui s'en charge, souvent à distance.",
            "Un devis signé engage. Lisez-le attentivement : ce qui n'y figure pas n'est pas compris.",
          ],
        },
        {
          h: "4. Assurances et garanties",
          list: [
            "Chaque entreprise doit être assurée en décennale pour les travaux qu'elle réalise : demandez l'attestation avant de signer.",
            "Après la réception, la loi prévoit une garantie de parfait achèvement d'un an, une garantie biennale sur les équipements et une responsabilité décennale pour les désordres graves.",
            "Pour les travaux touchant à la structure, la loi impose aussi au maître d'ouvrage de souscrire une assurance dommages-ouvrage avant l'ouverture du chantier. Beaucoup de particuliers s'en dispensent ; la question mérite d'être posée, surtout si vous envisagez de revendre dans les dix ans.",
          ],
        },
        {
          h: "5. TVA et budget",
          p: [
            "La rénovation d'un logement achevé depuis plus de deux ans est en général facturée au taux réduit de 10 % (5,5 % pour certains travaux d'économie d'énergie), alors que la construction neuve et les travaux assimilés à une reconstruction relèvent du taux de 20 %. Vérifiez le taux sur chaque devis. Prévoyez une marge pour imprévus : les maisons anciennes de la Côte d'Azur réservent souvent des surprises à l'ouverture des murs et des toitures.",
          ],
        },
        {
          h: "6. Composer avec la saison",
          p: [
            "Plusieurs communes du littoral limitent les travaux bruyants en été, et les bonnes entreprises sont réservées des mois à l'avance. Pour une maison prête à un été donné, autorisation et entreprises doivent être calées bien plus tôt que la plupart des propriétaires ne l'imaginent.",
          ],
        },
        {
          h: "7. Piloter à distance",
          p: [
            "Un propriétaire à l'étranger a besoin de trois choses : quelqu'un sur place régulièrement, qui travaille pour lui et non pour les entreprises ; des comptes rendus écrits clairs avec photos ; et des décisions présentées avec options et coûts avant toute dépense. C'est précisément le rôle d'un maître d'ouvrage délégué.",
          ],
        },
      ],
      faq: [
        {
          q: "Peut-on rénover un bien en France sans y habiter ?",
          a: "Oui, beaucoup de propriétaires le font. L'essentiel est d'avoir sur place une personne de confiance qui vous représente, vous rend compte régulièrement et coordonne les entreprises.",
        },
        {
          q: "Faut-il un architecte pour une rénovation ?",
          a: "Pas toujours. Le recours à un architecte est obligatoire lorsqu'une demande de permis porte sur une surface de plancher totale supérieure à 150 m², et utile dès que la conception, la structure ou une autorisation sont en jeu. Des travaux purement intérieurs n'en nécessitent souvent pas.",
        },
        {
          q: "Combien de temps dure une rénovation sur la Côte d'Azur ?",
          a: "Tout dépend du périmètre. Prévoyez le temps de l'autorisation avant le démarrage et organisez les travaux en fonction de la saison estivale. Un planning réaliste s'établit une fois le bien et le projet connus.",
        },
      ],
      related: ["owners-representative", "villa-renovation", "construction-advisory"],
    },

    "planning-permission": {
      name: "Permis de construire ou déclaration préalable ?",
      teaser: "Quels travaux pour quelle autorisation, les délais, et ce qui vient après.",
      metaTitle: "Permis de construire ou déclaration préalable : le guide",
      metaDescription:
        "Quels travaux nécessitent une déclaration préalable ou un permis de construire, les seuils habituels, les délais d'instruction, le recours des tiers et la DAACT.",
      h1: "Permis de construire ou déclaration préalable : quelle autorisation pour vos travaux ?",
      lead:
        "Avant de nombreux travaux, la mairie doit donner son autorisation. Laquelle dépend de ce que vous construisez, de sa taille et de la situation du bien. Voici les règles générales et le déroulement de la procédure.",
      sections: [
        {
          h: "Trois cas de figure",
          list: [
            "Aucune autorisation : la plupart des travaux purement intérieurs qui ne modifient ni l'aspect extérieur ni la destination du bâtiment, et les très petites constructions.",
            "Déclaration préalable (DP) : les travaux modestes et les modifications d'aspect extérieur — nouvelles ouvertures, changement de couleur de façade ou de couverture, petite extension, la plupart des piscines.",
            "Permis de construire (PC) : les constructions neuves, les extensions plus importantes et certains travaux en secteur protégé.",
          ],
        },
        {
          h: "Les seuils habituels",
          p: [
            "Au niveau national, une extension créant entre 5 et 20 m² de surface de plancher ou d'emprise au sol relève en général de la déclaration préalable ; au-delà de 20 m², du permis de construire. En zone urbaine d'une commune couverte par un PLU, le seuil de la DP passe à 40 m² — sauf si l'extension porte la surface totale au-delà de 150 m², auquel cas un permis est nécessaire.",
            "Pour une piscine non couverte, schématiquement : moins de 10 m², aucune formalité ; de 10 à 100 m², déclaration préalable ; au-delà de 100 m², ou avec une couverture de plus de 1,80 m de haut, permis de construire.",
            "Ce sont les règles générales. Le PLU peut ajouter des exigences — matériaux, couleurs, hauteurs, reculs par rapport aux limites — et les secteurs protégés ont les leurs.",
          ],
        },
        {
          h: "L'architecte : quand est-il obligatoire ?",
          p: [
            "Pour un particulier, le recours à un architecte est obligatoire lorsque le permis porte sur une construction dont la surface de plancher totale dépasse 150 m² après travaux. En deçà, vous pouvez déposer le dossier vous-même, mais pour un projet significatif un architecte ou un concepteur qualifié fait généralement gagner du temps.",
          ],
        },
        {
          h: "Les délais d'instruction",
          list: [
            "Déclaration préalable : en général un mois à compter du dossier complet.",
            "Permis de construire pour une maison individuelle : en général deux mois.",
            "Des délais supplémentaires s'appliquent en secteur protégé, lorsque l'Architecte des Bâtiments de France doit donner son avis, et si la mairie réclame des pièces manquantes (le délai court à partir du dossier complet).",
          ],
        },
        {
          h: "Une fois l'autorisation obtenue",
          p: [
            "L'autorisation doit être affichée sur un panneau visible depuis la voie publique pendant toute la durée des travaux. Les voisins et les tiers disposent alors de deux mois à compter du premier jour d'affichage pour la contester. Beaucoup de propriétaires — et leurs banques — attendent la fin de ce délai avant d'engager des travaux importants.",
            "Un permis est valable trois ans et peut être prorogé deux fois d'un an. Les travaux doivent commencer dans ce délai et ne pas être interrompus plus d'un an.",
          ],
        },
        {
          h: "À la fin des travaux",
          p: [
            "Les travaux achevés, vous déposez en mairie la déclaration attestant l'achèvement et la conformité des travaux (DAACT). Elle clôt le dossier — et vous sera demandée lors de la revente.",
          ],
        },
        {
          h: "Sur la Côte d'Azur en particulier",
          p: [
            "Les communes littorales appliquent la loi Littoral, de nombreux secteurs sont des sites protégés et chaque PLU a ses propres règles. Dans l'arrière-pays, les zones de risque incendie peuvent aussi limiter les constructions. Mieux vaut vérifier ce qui est possible avant d'acheter ou de s'engager sur un projet.",
          ],
        },
      ],
      faq: [
        {
          q: "Faut-il une autorisation pour construire une piscine ?",
          a: "Le plus souvent, oui. En règle générale, une piscine non couverte de 10 à 100 m² nécessite une déclaration préalable, et une piscine plus grande ou couverte un permis de construire. Les secteurs protégés et le PLU peuvent ajouter des conditions.",
        },
        {
          q: "Peut-on commencer les travaux dès l'obtention du permis ?",
          a: "Juridiquement oui, une fois le permis affiché sur le terrain, mais il peut encore être contesté pendant deux mois. Beaucoup de propriétaires attendent la fin de ce délai avant d'engager des travaux importants.",
        },
        {
          q: "Que risque-t-on à construire sans autorisation ?",
          a: "La mairie peut ordonner l'arrêt des travaux, des amendes peuvent être prononcées et, dans certains cas, une mise en conformité ou une démolition peut être exigée. Des travaux non autorisés posent aussi problème lors de la vente.",
        },
      ],
      related: ["construction-advisory", "villa-renovation", "new-build"],
    },

    "checking-a-builder": {
      name: "Vérifier une entreprise du bâtiment",
      teaser: "Immatriculation, assurance décennale, lecture du devis et signaux d'alerte.",
      metaTitle: "Comment vérifier une entreprise du bâtiment avant de signer",
      metaDescription:
        "Les vérifications avant de choisir une entreprise de travaux : SIRET, attestation d'assurance décennale, devis détaillé, conditions de paiement et garanties légales.",
      h1: "Comment vérifier une entreprise du bâtiment avant de signer",
      lead:
        "La plupart des problèmes de chantier commencent avec une entreprise qui n'était pas adaptée — ou pas correctement assurée. Quelques vérifications avant de signer en évitent l'essentiel.",
      sections: [
        {
          h: "1. L'entreprise est-elle immatriculée ?",
          p: [
            "Toute entreprise française a un numéro SIRET, qui doit figurer sur son devis. Vous pouvez le vérifier gratuitement sur l'annuaire officiel des entreprises (annuaire-entreprises.data.gouv.fr) : l'entreprise est-elle active, depuis quand existe-t-elle, et son activité déclarée correspond-elle aux travaux demandés ?",
          ],
        },
        {
          h: "2. Est-elle assurée pour ces travaux ?",
          p: [
            "Les entreprises du bâtiment doivent souscrire une assurance décennale, qui couvre les désordres graves pendant dix ans après la réception. Demandez l'attestation de l'année en cours et lisez-la : elle liste les activités couvertes. Un couvreur assuré uniquement pour la peinture n'est pas couvert pour votre toiture. L'assureur et le contrat doivent aussi figurer sur le devis et la facture.",
          ],
        },
        {
          h: "3. Le devis est-il détaillé ?",
          list: [
            "Quantités, matériaux, marques ou références et prix unitaires — pas seulement un forfait par pièce.",
            "Ce qui est exclu, et qui se charge de la préparation, des protections, de l'évacuation des gravats et du nettoyage.",
            "Une date de début, une durée et la durée de validité du devis.",
            "Le taux de TVA appliqué et l'échéancier de paiement.",
          ],
        },
        {
          h: "4. Comparer ce qui est comparable",
          p: [
            "Deux devis pour « les mêmes » travaux le sont rarement : l'un comprend l'échafaudage, l'évacuation ou la préparation, l'autre non. Comparez-les ligne par ligne avant de comparer les totaux. Le devis le moins cher est souvent celui qui a le plus oublié.",
          ],
        },
        {
          h: "5. Les conditions de paiement",
          p: [
            "Un acompte à la signature est normal ; une part importante du total avant tout début de travaux est un signal d'alerte. Les paiements doivent suivre l'avancement. Le contrat peut aussi prévoir une retenue de garantie de 5 % maximum, conservée un an après la réception pour garantir la levée des réserves.",
          ],
        },
        {
          h: "6. Demander à voir des réalisations",
          p: [
            "Des références de clients récents et la visite d'un chantier terminé — ou en cours — en disent plus qu'une plaquette. Demandez combien de chantiers l'entreprise mène en parallèle et qui sera réellement sur le vôtre.",
          ],
        },
        {
          h: "Les garanties dont vous bénéficiez",
          list: [
            "Garantie de parfait achèvement : pendant un an après la réception, l'entreprise doit réparer les désordres signalés à la réception ou dans l'année.",
            "Garantie biennale : deux ans sur les équipements dissociables du bâti.",
            "Garantie décennale : dix ans pour les désordres qui compromettent la solidité de l'ouvrage ou le rendent impropre à sa destination.",
          ],
        },
      ],
      faq: [
        {
          q: "Comment vérifier le SIRET d'une entreprise ?",
          a: "Recherchez son nom ou son numéro sur l'annuaire officiel annuaire-entreprises.data.gouv.fr : vous verrez si elle est active, sa date de création et son activité déclarée.",
        },
        {
          q: "Qu'est-ce qu'une attestation d'assurance décennale ?",
          a: "La preuve que l'entreprise a souscrit l'assurance de responsabilité décennale obligatoire. Vérifiez l'année de validité et que les activités mentionnées correspondent aux travaux du devis.",
        },
        {
          q: "Quel acompte verser à une entreprise du bâtiment ?",
          a: "Il n'y a pas de règle unique, mais les paiements doivent suivre l'avancement des travaux. Méfiez-vous d'une demande portant sur une grande partie du total avant tout début de chantier.",
        },
      ],
      related: ["construction-advisory", "site-monitoring", "owners-representative"],
    },

    "who-does-what": {
      name: "Architecte, maître d'œuvre ou maître d'ouvrage délégué ?",
      teaser: "Les rôles sur un chantier, qui travaille pour qui, et lesquels vous sont vraiment utiles.",
      metaTitle: "Maître d'œuvre ou maître d'ouvrage délégué : qui fait quoi ?",
      metaDescription:
        "Qui fait quoi sur un projet de construction : l'architecte, le maître d'œuvre, les entreprises et le maître d'ouvrage délégué ou l'AMO qui représente le propriétaire.",
      h1: "Architecte, maître d'œuvre ou maître d'ouvrage délégué : qui fait quoi ?",
      lead:
        "Les rôles d'un chantier français ne correspondent pas toujours à ceux d'autres pays. Savoir qui conçoit, qui réalise et qui vous représente évite de payer deux fois — ou de découvrir que personne ne défend vos intérêts.",
      sections: [
        {
          h: "Vous : le maître d'ouvrage",
          p: [
            "Le propriétaire qui commande et finance les travaux est le maître d'ouvrage. Il prend les décisions, signe les contrats et porte les obligations légales du propriétaire — dont l'autorisation d'urbanisme et, pour les travaux de structure, l'assurance dommages-ouvrage.",
          ],
        },
        {
          h: "L'architecte",
          p: [
            "L'architecte conçoit le projet, prépare la demande d'autorisation et, selon la mission confiée, établit les documents de consultation des entreprises et assure le suivi technique du chantier. Il est obligatoire pour un particulier lorsque le permis porte sur une surface de plancher totale supérieure à 150 m².",
          ],
        },
        {
          h: "Le maître d'œuvre",
          p: [
            "Le maître d'œuvre désigne de façon générale celui qui conçoit et/ou dirige les travaux pour le compte du maître d'ouvrage : architecte, bureau d'études ou maître d'œuvre indépendant. Son rôle est de faire réaliser les travaux conformément au projet — planification des lots, réunions de chantier, contrôle des ouvrages et organisation de la réception.",
          ],
        },
        {
          h: "Les entreprises",
          p: [
            "Les entreprises réalisent les travaux, généralement par contrats séparés pour chaque lot. Une entreprise générale peut tout prendre en charge sous un seul contrat, souvent à un prix plus élevé. Certains constructeurs de maisons neuves travaillent sous un contrat spécifique (CCMI) qui inclut conception et réalisation.",
          ],
        },
        {
          h: "Le maître d'ouvrage délégué",
          p: [
            "Le maître d'ouvrage délégué travaille pour vous, et uniquement pour vous. Selon le niveau de délégation, la mission va du conseil et de l'assistance (assistance à maîtrise d'ouvrage, AMO) jusqu'à la représentation complète tout au long du projet. Il vous aide à constituer l'équipe, vérifie devis et contrats, suit budget et planning, et veille à ce que les décisions soient prises en connaissance de cause.",
            "La différence avec le maître d'œuvre compte lorsque les intérêts divergent : le maître d'œuvre est responsable des travaux eux-mêmes, le maître d'ouvrage délégué défend la position du propriétaire — sur les coûts, la qualité et les délais.",
          ],
        },
        {
          h: "Lesquels vous faut-il ?",
          list: [
            "Une petite rénovation intérieure : des entreprises compétentes, et quelqu'un pour vérifier les devis et coordonner si vous êtes à l'étranger.",
            "Une rénovation importante avec modifications extérieures : un architecte ou un concepteur pour l'autorisation et le projet, des lots coordonnés, et un maître d'ouvrage délégué si vous ne pouvez pas être sur place.",
            "Une villa neuve : architecte, bureaux d'études, entreprises — et, pour les propriétaires à l'étranger, un maître d'ouvrage délégué qui tient l'ensemble pour leur compte.",
          ],
        },
      ],
      faq: [
        {
          q: "Quelle différence entre maître d'œuvre et maître d'ouvrage ?",
          a: "Le maître d'ouvrage est le propriétaire qui commande les travaux. Le maître d'œuvre est le professionnel qui les conçoit et/ou les dirige pour son compte.",
        },
        {
          q: "Que signifie AMO dans le bâtiment ?",
          a: "Assistance à maîtrise d'ouvrage : un conseil indépendant qui assiste le propriétaire pour constituer l'équipe, vérifier les devis et suivre le projet, sans se substituer à l'architecte ni aux entreprises.",
        },
        {
          q: "Un maître d'ouvrage délégué remplace-t-il l'architecte ?",
          a: "Non. L'architecte conçoit et, selon sa mission, suit techniquement les travaux ; le maître d'ouvrage délégué représente le propriétaire. Les deux rôles sont complémentaires.",
        },
      ],
      related: ["owners-representative", "bilingual-liaison", "construction-advisory"],
    },
  },
};

export default fr;
