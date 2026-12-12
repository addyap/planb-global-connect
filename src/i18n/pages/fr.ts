import type { PagesCopy } from "./types";

// TEXTES PROPOSÉS — en attente de validation par Antony / Anthony avant mise en ligne.
const fr: PagesCopy = {
  ui: {
    home: "Accueil",
    services: "Prestations",
    areas: "Secteurs",
    serviceEyebrow: "Prestation — Côte d'Azur",
    areaEyebrow: "Secteur d'intervention",
    cta: "Présentez-moi votre projet",
    faqTitle: "Questions fréquentes",
    otherServices: "Autres prestations",
    servicesInArea: "Mes prestations — {{area}}",
    areasTitle: "Mes secteurs d'intervention",
    otherAreas: "Autres secteurs",
    communesTitle: "Communes couvertes",
    learnMore: "En savoir plus",
    guidesTitle: "Avant de vous lancer",
    guidesName: "Guides pour propriétaires",
    guidesTeaser: "Autorisations d'urbanisme, vérifier une entreprise, qui fait quoi sur un chantier, rénover depuis l'étranger.",
  },

  services: {
    "owners-representative": {
      name: "Maître d'ouvrage délégué",
      teaser: "Vos intérêts représentés sur le chantier et à chaque réunion, même à distance.",
      metaTitle: "Maître d'ouvrage délégué Côte d'Azur | Plan B Concept",
      metaDescription:
        "Maître d'ouvrage délégué indépendant pour vos projets de villa sur la Côte d'Azur : je pilote architecte, entreprises et autorisations pour votre compte.",
      h1: "Maître d'ouvrage délégué sur la Côte d'Azur",
      lead:
        "Quand vous ne pouvez pas être sur le chantier chaque semaine, quelqu'un doit y être — de votre côté. J'agis pour vous tout au long de votre rénovation ou construction dans le Var et les Alpes-Maritimes : architecte, entreprises, démarches, et des points réguliers clairs.",
      sections: [
        {
          h: "Le rôle du maître d'ouvrage délégué",
          p: [
            "L'architecte conçoit, les entreprises réalisent, et je vous représente, vous, le maître d'ouvrage. Je suis de votre côté de la table à chaque réunion, je vérifie que ce qui a été convenu est bien ce qui est construit, et je veille à ce que les décisions soient prises à temps, sur la base d'informations claires.",
            "Selon le niveau de délégation souhaité, la mission va du simple conseil (assistance à maîtrise d'ouvrage) à la représentation complète. Beaucoup de mes clients vivent hors de France ou partagent leur temps entre la Côte d'Azur et l'étranger.",
          ],
        },
        {
          h: "Ce que je prends en charge",
          list: [
            "Constituer l'équipe : choix de l'architecte, des bureaux d'études et des entreprises, analyse de leurs devis.",
            "Contrats et périmètre : des devis comparables, sans oubli des postes essentiels.",
            "Autorisations : suivi du permis de construire ou de la déclaration préalable avec l'architecte et la mairie.",
            "Visites de chantier hebdomadaires et comptes rendus photo.",
            "Suivi du budget et du planning, avec validation de tout avenant ou travaux supplémentaires avant exécution.",
            "Réception : levée des réserves et remise des documents utiles (assurances, garanties, dossier des ouvrages exécutés).",
          ],
        },
        {
          h: "Pourquoi c'est déterminant sur la Côte d'Azur",
          p: [
            "Les chantiers en France fonctionnent par lots séparés plutôt qu'avec une seule entreprise générale, les autorisations peuvent prendre des mois, et de nombreuses communes du littoral limitent les travaux bruyants en haute saison. Les petites incompréhensions — une finition, une quantité, une date — s'additionnent vite quand le propriétaire est loin.",
            "Après plus de 30 ans aux côtés des artisans, fournisseurs et mairies de la Côte d'Azur, je sais comment les projets se déroulent réellement ici, et où ils ont tendance à déraper.",
          ],
        },
        {
          h: "Indépendant, côté maître d'ouvrage",
          p: [
            "Je suis rémunéré par vous, et uniquement par vous. Aucune commission des entreprises ou fournisseurs : mes conseils ne dépendent jamais de qui obtient le marché. Je suis personnellement chaque projet — pas d'équipe de juniors qui gère votre villa.",
          ],
        },
      ],
      faq: [
        {
          q: "Ai-je toujours besoin d'un architecte ?",
          a: "Oui. L'architecte conçoit le projet et, selon sa mission, en assure le suivi technique. Je vous représente, vous le client. Les deux rôles sont complémentaires : je travaille avec votre architecte, ou vous aide à en choisir un.",
        },
        {
          q: "Comment êtes-vous rémunéré ?",
          a: "Soit en pourcentage de la valeur du projet, soit sous forme de forfait mensuel, selon l'envergure et la durée. Les honoraires sont chiffrés de manière transparente après un premier échange.",
        },
        {
          q: "Pouvez-vous reprendre un projet déjà commencé ?",
          a: "Oui. On fait souvent appel à moi lorsque la communication avec les entreprises s'est rompue ou que des problèmes de qualité apparaissent. Un audit indépendant peut généralement être organisé dans la semaine.",
        },
      ],
    },

    "villa-renovation": {
      name: "Rénovation de villa",
      teaser: "De la première visite à la dernière réserve levée, un seul responsable pour votre rénovation.",
      metaTitle: "Pilotage de rénovation de villa Côte d'Azur | Plan B Concept",
      metaDescription:
        "Pilotage de rénovation de villa à Saint-Tropez, Cannes, Nice et sur toute la Côte d'Azur : périmètre, autorisations, corps d'état, budget et réception.",
      h1: "Pilotage de rénovation de villa sur la Côte d'Azur",
      lead:
        "Rénover une villa sur la Côte d'Azur, c'est coordonner une dizaine de corps d'état, respecter les règles d'urbanisme et surveiller un budget chaque semaine. Je pilote l'ensemble de la rénovation pour vous, de la première visite à la livraison.",
      sections: [
        {
          h: "De la première visite à la livraison",
          list: [
            "Cadrage : visite du bien avec vous (ou pour vous) pour évaluer son état, les contraintes et un budget réaliste.",
            "Équipe et devis : architecte si nécessaire, puis entreprises par lot, avec des devis comparables.",
            "Autorisations : déclaration préalable ou permis de construire, et délais à prévoir.",
            "Planning des interventions, pour que chaque corps d'état arrive quand le chantier est prêt.",
            "Conduite des travaux : visites hebdomadaires, comptes rendus photo, décisions présentées avec des options claires.",
            "Réception et levée des réserves, jusqu'à la remise des clés.",
          ],
        },
        {
          h: "Ce qui rend les rénovations azuréennes particulières",
          p: [
            "Beaucoup de villas sont plus anciennes qu'il n'y paraît, et l'ouverture des murs ou des toitures réserve souvent des surprises. Certaines se trouvent en secteur protégé, où l'Architecte des Bâtiments de France doit valider les modifications extérieures ; les communes littorales appliquent la loi Littoral et leur propre PLU. Plusieurs communes limitent aussi les travaux bruyants en été, à des dates qui varient d'une ville à l'autre.",
            "Intégrer ces contraintes dès le départ, c'est ce qui permet de tenir les délais. Les découvrir en cours de route, c'est ce qui les fait déraper.",
          ],
        },
        {
          h: "Budget et qualité, suivis chaque semaine",
          p: [
            "Toute modification ou travaux supplémentaire est chiffré et validé par vous avant exécution. Chaque semaine, vous recevez un court compte rendu avec photos : ce qui a été fait, la suite, et ce qui demande une décision. Les problèmes sont signalés tôt, tant qu'ils coûtent peu à corriger.",
          ],
        },
      ],
      faq: [
        {
          q: "Dois-je être en France pendant la rénovation ?",
          a: "Non. La plupart de mes clients suivent leur rénovation à distance grâce aux comptes rendus et aux appels, et viennent aux moments clés — choix des finitions ou réception, par exemple.",
        },
        {
          q: "Ma rénovation nécessite-t-elle une autorisation d'urbanisme ?",
          a: "Cela dépend des travaux. L'aménagement intérieur n'en demande souvent pas ; les modifications de façade, créations d'ouvertures, extensions ou piscines nécessitent généralement une déclaration préalable ou un permis de construire. Je vous le confirme après avoir vu le projet.",
        },
        {
          q: "Pouvez-vous travailler avec des entreprises que j'ai déjà choisies ?",
          a: "Oui. J'analyse d'abord leurs devis et contrats, puis je les pilote comme toute autre entreprise du chantier.",
        },
      ],
    },

    "new-build": {
      name: "Construction neuve",
      teaser: "Du terrassement à la remise des clés, architecte, bureaux d'études et corps d'état coordonnés.",
      metaTitle: "Pilotage de construction neuve Côte d'Azur | Plan B Concept",
      metaDescription:
        "Pilotage de construction de villa neuve dans le Var et les Alpes-Maritimes : équipe, permis, bureaux d'études, entreprises, budget et planning.",
      h1: "Pilotage de construction neuve sur la Côte d'Azur",
      lead:
        "Construire une villa neuve sur la Côte d'Azur est un projet long, qui mobilise beaucoup d'intervenants. Je le pilote pour votre compte, du terrain et du permis jusqu'à votre emménagement.",
      sections: [
        {
          h: "Avant la première pierre",
          list: [
            "Faisabilité : ce que le PLU autorise sur le terrain, accès, pente, sol et réseaux.",
            "Constitution de l'équipe : architecte, bureaux d'études structure et sol, puis entreprises.",
            "Suivi du permis de construire avec l'architecte, y compris le délai de recours des tiers.",
            "Assurances : vérification des attestations décennales des entreprises, et conseil sur l'assurance dommages-ouvrage que la loi impose au maître d'ouvrage.",
          ],
        },
        {
          h: "Pendant la construction",
          p: [
            "Sur une construction neuve, l'enchaînement des lots est déterminant : terrassement, gros œuvre, toiture, réseaux, menuiseries, finitions, aménagements extérieurs. Je coordonne l'architecte, les bureaux d'études et chaque entreprise pour que le chantier avance, et je contrôle les ouvrages par rapport aux plans et au cahier des charges à chaque étape.",
            "Vous recevez chaque semaine un compte rendu photo et les décisions qui vous reviennent. Budget et planning sont suivis en continu, et toute modification est chiffrée avant validation.",
          ],
        },
        {
          h: "La réception",
          p: [
            "En fin de chantier, je mène la réception avec vous, suis la levée des réserves et m'assure que vous disposez des documents utiles pour la suite : garanties, attestations d'assurance et informations techniques sur la maison.",
          ],
        },
      ],
      faq: [
        {
          q: "Combien de temps pour construire une villa sur la Côte d'Azur ?",
          a: "Cela dépend du terrain et du projet, mais comptez plusieurs mois pour le permis et son délai de recours avant le démarrage, puis en général bien plus d'un an de chantier pour une villa. Je vous donne un planning réaliste une fois le projet connu.",
        },
        {
          q: "Remplacez-vous l'architecte ?",
          a: "Non. L'architecte conçoit la maison et prépare le permis ; je vous représente et coordonne l'ensemble pour que le projet soit réalisé comme prévu, dans le budget.",
        },
        {
          q: "Pouvez-vous intervenir avant l'achat du terrain ?",
          a: "Oui. Une étude de faisabilité avant de vous engager est l'un des services les plus utiles que je propose — voir le conseil en construction.",
        },
      ],
    },

    "construction-advisory": {
      name: "Conseil en construction",
      teaser: "Un avis indépendant avant d'acheter, de signer ou de choisir une entreprise.",
      metaTitle: "Conseil en construction Côte d'Azur | Plan B Concept",
      metaDescription:
        "Consultant en construction indépendant sur la Côte d'Azur : conseil avant achat, faisabilité, analyse de devis, choix des entreprises et second avis.",
      h1: "Conseil en construction sur la Côte d'Azur",
      lead:
        "Certaines des erreurs les plus coûteuses se commettent avant le début des travaux. Consultant en construction indépendant, je vous donne un avis concret avant d'acheter un bien, de signer un devis ou de vous engager avec une entreprise.",
      sections: [
        {
          h: "Quand demander conseil",
          list: [
            "Avant d'acheter : ce que rénover ou agrandir ce bien demandera vraiment, et à quel coût approximatif.",
            "Avant de signer : ces devis sont-ils complets, comparables, correctement chiffrés ? Que manque-t-il ?",
            "Pour choisir une entreprise : qui est adapté à ce chantier, et dispose des bonnes assurances ?",
            "Pour un second avis : vous avez déjà des plans ou un chantier en cours et souhaitez un regard expérimenté.",
          ],
        },
        {
          h: "Ce que vous obtenez",
          p: [
            "Une visite si nécessaire, l'analyse des documents dont vous disposez — plans, devis, contrats, rapports — et une synthèse écrite claire, en français ou en anglais : ce qui est solide, ce qui est risqué, ce que je changerais et les questions à poser aux intervenants.",
            "Le conseil est indépendant : aucune commission des entreprises ou fournisseurs, le seul intérêt que je représente est le vôtre.",
          ],
        },
        {
          h: "Un consultant indépendant, pas un grand cabinet",
          p: [
            "Vous cherchez un cabinet de conseil en construction ? Avec moi, vous avez un seul interlocuteur : c'est moi qui visite, analyse et vous réponds. Mon conseil couvre la construction, la rénovation et l'achat immobilier quand des travaux sont à prévoir.",
          ],
        },
        {
          h: "Vérifier une entreprise",
          p: [
            "Quelques vérifications simples évitent bien des déconvenues : une entreprise immatriculée (numéro SIRET), une attestation d'assurance décennale en cours couvrant les travaux chiffrés, et des devis détaillés en quantités et matériaux plutôt qu'au forfait. Je les contrôle systématiquement, avec le réalisme des prix et des délais.",
          ],
        },
      ],
      faq: [
        {
          q: "Le conseil peut-il être ponctuel ?",
          a: "Oui. Beaucoup de clients demandent une seule analyse — un bien avant achat ou une série de devis. Si vous me confiez ensuite le pilotage, le travail déjà fait est repris.",
        },
        {
          q: "Pouvez-vous expliquer des devis à un client anglophone ?",
          a: "Oui, c'est une grande partie de mon travail : j'explique en anglais ce que couvre chaque ligne, ce qui manque et comment les devis se comparent.",
        },
        {
          q: "Vous déplacez-vous sur le bien ?",
          a: "Quand c'est utile, oui. Certaines analyses se font sur documents et photos ; pour un achat ou une estimation de rénovation, une visite vaut généralement le déplacement.",
        },
      ],
    },

    "site-monitoring": {
      name: "Suivi de chantier",
      teaser: "Des visites hebdomadaires et des comptes rendus photo pour savoir où en est vraiment le chantier.",
      metaTitle: "Suivi de chantier et contrôle qualité Côte d'Azur | Plan B Concept",
      metaDescription:
        "Suivi de chantier sur la Côte d'Azur : visites régulières, comptes rendus photo détaillés, contrôle de l'avancement, de la qualité et du planning.",
      h1: "Suivi de chantier et contrôle qualité sur la Côte d'Azur",
      lead:
        "Quand vous n'êtes pas sur place, vous dépendez de ce qu'on vous dit. Je me rends régulièrement sur le chantier, contrôle les travaux par rapport à ce qui a été convenu et vous envoie un compte rendu clair avec photos.",
      sections: [
        {
          h: "Ce que couvre chaque visite",
          list: [
            "L'avancement par rapport au planning, lot par lot.",
            "La qualité des ouvrages par rapport aux plans, aux devis et au cahier des charges.",
            "Les matériaux et finitions livrés et posés comme prévu.",
            "L'organisation, la sécurité et la propreté du chantier.",
            "Les points à soulever auprès des entreprises, et le suivi des points précédents.",
          ],
        },
        {
          h: "Le compte rendu hebdomadaire",
          p: [
            "Après chaque visite, vous recevez un court compte rendu : photos, travaux réalisés, prochaines étapes et décisions à prendre. Il se lit en cinq minutes sur un téléphone, en français ou en anglais.",
            "Les problèmes sont signalés tant qu'ils sont petits. Une cloison mal placée se corrige facilement le jour où elle est montée, beaucoup moins une fois enduite et peinte.",
          ],
        },
        {
          h: "Seul ou dans le cadre d'un pilotage complet",
          p: [
            "Le suivi de chantier est inclus lorsque je pilote votre projet. Il peut aussi être commandé seul — par exemple si un architecte ou une entreprise générale conduit déjà les travaux et que vous souhaitez un regard indépendant.",
          ],
        },
      ],
      faq: [
        {
          q: "À quelle fréquence passez-vous ?",
          a: "Chaque semaine en règle générale pendant les travaux, plus souvent aux étapes critiques. Le rythme est convenu au départ selon le projet.",
        },
        {
          q: "Traitez-vous directement avec les entreprises ?",
          a: "Oui, si vous le souhaitez. Je peux simplement vous rendre compte, ou soulever et suivre les points avec les entreprises pour votre compte.",
        },
        {
          q: "Pouvez-vous suivre un chantier piloté par un autre intervenant ?",
          a: "Oui. Un suivi indépendant aux côtés d'un architecte ou d'une entreprise générale est une demande fréquente.",
        },
      ],
    },

    "bilingual-liaison": {
      name: "Interface bilingue",
      teaser: "Aucune barrière de langue entre le propriétaire, les entreprises, l'architecte et la mairie.",
      metaTitle: "Interface bilingue pour propriétaires anglophones | Plan B Concept",
      metaDescription:
        "Interface bilingue entre propriétaires anglophones et architectes, entreprises et administrations françaises : documents, contrats et réunions de chantier.",
      h1: "Interface bilingue entre propriétaires anglophones et entreprises",
      lead:
        "Un chantier est déjà complexe dans sa propre langue. Je fais le lien entre les propriétaires anglophones et les architectes, entreprises et mairies françaises — avec précision, et avec le vocabulaire technique qui compte.",
      sections: [
        {
          h: "Là où la langue pose problème",
          p: [
            "Devis, contrats, pièces du permis et rapports techniques sont rédigés en français, souvent dans un langage technique dense. Les réunions de chantier vont vite. Une prescription mal comprise ou une condition manquée peut coûter des semaines ou des milliers d'euros — et la traduction automatique maîtrise rarement le vocabulaire du bâtiment.",
          ],
        },
        {
          h: "Ce que je prends en charge",
          list: [
            "Expliquer en anglais les devis, contrats et documents techniques, et ce qu'ils engagent — ou non.",
            "La correspondance en français avec les entreprises, l'architecte et la mairie.",
            "L'interprétariat lors des réunions de chantier et des décisions importantes.",
            "S'assurer que les choix du client — finitions, aménagements, priorités — arrivent aux entreprises exactement comme il les a voulus.",
          ],
        },
        {
          h: "Plus qu'une traduction",
          p: [
            "Après plus de 30 ans sur les chantiers de la Côte d'Azur, je ne traduis pas seulement les mots : j'explique ce qu'ils signifient en pratique — ce qui est standard, ce qui est inhabituel, et ce qu'il faut contester. Ce contexte vaut souvent plus que la traduction elle-même.",
          ],
        },
      ],
      faq: [
        {
          q: "S'agit-il de traduction assermentée ?",
          a: "Non. Pour des traductions officielles, je peux vous orienter vers un traducteur assermenté. Mon rôle est que chacun comprenne et soit compris tout au long du projet.",
        },
        {
          q: "Pouvez-vous participer aux réunions à distance ?",
          a: "Oui. Je peux être sur place avec les entreprises pendant que le propriétaire participe par téléphone ou en visio, et interpréter dans les deux sens.",
        },
        {
          q: "Travaillez-vous uniquement avec des anglophones ?",
          a: "Principalement — le français et l'anglais sont mes langues de travail. Le site est disponible en plusieurs langues pour les clients d'autres pays.",
        },
      ],
    },
  },

  areas: {
    "saint-tropez": {
      name: "Saint-Tropez",
      teaser: "Saint-Tropez, Ramatuelle, Gassin, Grimaud et le golfe.",
      metaTitle: "Rénovation de villa et maison à Saint-Tropez | Plan B Concept",
      metaDescription:
        "Rénovation de villa, maison et appartement à Saint-Tropez, Ramatuelle, Gassin et Grimaud, pilotée pour vous par un maître d'ouvrage délégué indépendant.",
      h1: "Rénovation de villa, maison et appartement à Saint-Tropez et dans le golfe",
      lead:
        "Installé dans le Var, je connais bien la presqu'île de Saint-Tropez. Je pilote rénovations et constructions neuves pour des propriétaires à Saint-Tropez, Ramatuelle, Gassin, Grimaud et autour du golfe, en particulier ceux qui vivent à l'étranger une grande partie de l'année.",
      sections: [
        {
          h: "Villas, maisons et appartements du golfe",
          p: [
            "Je pilote des rénovations complètes, des réaménagements intérieurs, des extensions et des constructions neuves, du vieux Saint-Tropez aux collines de Ramatuelle, Gassin et Grimaud. Rénover un appartement dans le centre, c'est surtout gérer l'accès, le voisinage et la copropriété. Rénover une villa sur la presqu'île, c'est aussi composer avec l'urbanisme, le jardin et la piscine.",
            "Je ne suis ni constructeur ni entreprise de travaux. Je vous représente : je vous aide à choisir les entreprises, je compare leurs devis et je les coordonne sur le chantier.",
          ],
        },
        {
          h: "Composer avec la saison",
          p: [
            "Autour du golfe de Saint-Tropez, le calendrier structure chaque projet. De nombreuses communes limitent les travaux bruyants en été, l'accès et le stationnement se compliquent dès le printemps, et les meilleures entreprises sont réservées longtemps à l'avance. Planifier une rénovation ici, c'est fixer le calendrier tôt, à rebours des dates qui comptent pour vous.",
          ],
        },
        {
          h: "Les règles d'urbanisme de la presqu'île",
          p: [
            "Une grande partie du littoral relève de la loi Littoral et de sites protégés, et chaque commune a son propre PLU. Modifications extérieures, extensions et piscines demandent souvent une préparation soignée du dossier avec l'architecte. Je m'assure que ces questions sont réglées avant que vous ne vous engagiez sur un projet ou un budget.",
          ],
        },
        {
          h: "Une présence locale pour les propriétaires éloignés",
          p: [
            "Beaucoup de villas du golfe sont des résidences secondaires. Pendant votre absence, je suis sur le chantier chaque semaine, j'envoie des comptes rendus photo et je vous soumets les décisions qui vous reviennent — pour que la maison soit prête à votre arrivée.",
          ],
        },
      ],
      communes: ["Saint-Tropez", "Ramatuelle", "Gassin", "Grimaud", "Cogolin", "Sainte-Maxime", "Saint-Raphaël", "Fréjus"],
    },

    cannes: {
      name: "Cannes",
      teaser: "Cannes, Le Cannet, Mandelieu-la-Napoule et Théoule-sur-Mer.",
      metaTitle: "Rénovation de villa et d'appartement à Cannes | Plan B Concept",
      metaDescription:
        "Rénovation de villa, maison et appartement à Cannes, Le Cannet, Mandelieu et Théoule, pilotée par un maître d'ouvrage délégué indépendant et bilingue.",
      h1: "Rénovation de villa, maison et appartement à Cannes",
      lead:
        "Des appartements de la Croisette aux villas sur les hauteurs de la baie, je pilote rénovations et constructions à Cannes et alentour, pour des propriétaires qui veulent un projet bien mené, en français ou en anglais.",
      sections: [
        {
          h: "Rénover ou construire à Cannes",
          p: [
            "Je pilote la rénovation d'appartements, de maisons et de villas, les extensions et la construction de maisons à Cannes, au Cannet, à Mandelieu et à Théoule. Je suis indépendant des constructeurs et des entreprises : je compare leurs devis poste par poste, vérifie leurs assurances et suis leurs travaux pour votre compte.",
          ],
        },
        {
          h: "Villas et appartements",
          p: [
            "Cannes réunit des projets très différents : villas à flanc de colline avec jardin et piscine, et appartements en résidence où les travaux doivent respecter le règlement de copropriété, le syndic et le voisinage. Chacun demande une approche différente de l'accès, du planning et des autorisations, que j'anticipe dès le départ.",
          ],
        },
        {
          h: "Autorisations et contraintes",
          p: [
            "Les modifications extérieures dépendent du PLU et, dans certains secteurs, des règles de protection des sites. En copropriété, les travaux touchant les parties communes ou la structure nécessitent l'accord des copropriétaires. Obtenir ces accords dans le bon ordre évite les chantiers arrêtés en cours de route.",
          ],
        },
        {
          h: "Près de l'aéroport, près du chantier",
          p: [
            "Cannes est facilement accessible pour les propriétaires étrangers via l'aéroport de Nice, mais la plupart préfèrent ne pas venir pour chaque décision. Je suis sur place chaque semaine et vous tiens informé par comptes rendus photo et appels.",
          ],
        },
      ],
      communes: ["Cannes", "Le Cannet", "Mandelieu-la-Napoule", "Théoule-sur-Mer"],
    },

    antibes: {
      name: "Antibes et Cap d'Antibes",
      teaser: "Antibes, Juan-les-Pins, Cap d'Antibes, Biot et Vallauris.",
      metaTitle: "Rénovation de villa Antibes et Cap d'Antibes | Plan B Concept",
      metaDescription:
        "Rénovation de villa, maison et appartement, extension et construction à Antibes, Cap d'Antibes, Juan-les-Pins et Biot. Maître d'ouvrage délégué bilingue.",
      h1: "Rénovation et construction de villa à Antibes et au Cap d'Antibes",
      lead:
        "Je pilote rénovations et constructions neuves sur tout Antibes, des villas du Cap aux propriétés de Juan-les-Pins et des collines de Biot, pour des propriétaires qui ont besoin d'un relais fiable sur place.",
      sections: [
        {
          h: "Rénovation, extension ou construction",
          p: [
            "À Antibes, je pilote trois types de projets : la rénovation d'une villa, d'une maison ou d'un appartement, l'extension d'une maison existante et la construction d'une villa neuve. Je commence toujours par les mêmes questions — ce que le PLU autorise, l'état réel du bien, le budget réaliste — avant de choisir la moindre entreprise.",
            "Je ne suis pas constructeur et je ne vends pas de travaux. Je vous représente auprès de l'architecte et des entreprises, des premiers devis à la réception.",
          ],
        },
        {
          h: "Les projets du Cap",
          p: [
            "Le Cap d'Antibes compte parmi les propriétés les plus recherchées de la Côte d'Azur, souvent sur de grands terrains proches de la mer. Les projets y portent fréquemment à la fois sur la maison, la piscine, les extérieurs et les dépendances, et les règles littorales et d'urbanisme doivent être intégrées dès la conception.",
          ],
        },
        {
          h: "Coordonner un projet d'envergure",
          p: [
            "Plus un projet mobilise de corps d'état, plus la coordination compte : gros œuvre, pisciniste, paysagiste, menuisier, électricien, domotique. Je les fais intervenir dans le bon ordre, contrôle la qualité à chaque étape et veille à ce que l'ensemble soit livré à temps.",
          ],
        },
        {
          h: "Des comptes rendus fiables",
          p: [
            "Chaque semaine, vous recevez un compte rendu photo : travaux réalisés, prochaines étapes et décisions à prendre, en français ou en anglais.",
          ],
        },
      ],
      communes: ["Antibes", "Juan-les-Pins", "Cap d'Antibes", "Biot", "Vallauris", "Golfe-Juan"],
    },

    nice: {
      name: "Nice et la Riviera est",
      teaser: "Nice, Villefranche, Cap Ferrat, Beaulieu, Èze et Menton.",
      metaTitle: "Rénovation de villa et appartement Nice, Cap Ferrat | Plan B Concept",
      metaDescription:
        "Rénovation de villa, maison et appartement à Nice, Villefranche-sur-Mer, Saint-Jean-Cap-Ferrat, Beaulieu, Èze et Menton. Pilotage indépendant et bilingue.",
      h1: "Rénovation de villa et d'appartement à Nice et au Cap Ferrat",
      lead:
        "Des appartements du centre de Nice aux villas du Cap Ferrat et des hauteurs d'Èze et de Villefranche, je pilote des rénovations pour des propriétaires de toute la Riviera est.",
      sections: [
        {
          h: "Les projets que je pilote",
          p: [
            "Rénover un appartement à Nice, réaménager une villa à Saint-Jean-Cap-Ferrat, coordonner tous les corps d'état d'une maison à Villefranche ou à Èze : j'interviens pour le propriétaire, aux côtés de l'architecte quand le projet en demande un. Je prépare le programme, compare les devis, coordonne les entreprises et contrôle les travaux jusqu'à la réception.",
          ],
        },
        {
          h: "Appartements en ville et villas à flanc de colline",
          p: [
            "À Nice, beaucoup de projets sont des rénovations d'appartements dans des immeubles anciens, où l'accès, les horaires, le syndic et le voisinage rythment le chantier. Plus à l'est, les terrains en pente et les accès étroits font de la logistique un projet à part entière. J'anticipe les deux dès la première visite.",
          ],
        },
        {
          h: "Patrimoine et règles littorales",
          p: [
            "Certains quartiers de Nice et des villages du littoral sont protégés, et les modifications extérieures peuvent nécessiter l'accord de l'Architecte des Bâtiments de France. Les terrains en bord de mer relèvent aussi de la loi Littoral. Je m'assure que ces questions sont réglées avec l'architecte avant de fixer le budget.",
          ],
        },
        {
          h: "Idéal pour les propriétaires à l'étranger",
          p: [
            "À quelques minutes de l'aéroport de Nice, la Riviera est attire des propriétaires installés au Royaume-Uni, en Europe du Nord et au-delà. Je suis leur relais sur place entre deux séjours.",
          ],
        },
      ],
      communes: ["Nice", "Villefranche-sur-Mer", "Saint-Jean-Cap-Ferrat", "Beaulieu-sur-Mer", "Èze", "Menton"],
    },

    mougins: {
      name: "Mougins, Valbonne et Grasse",
      teaser: "L'arrière-pays cannois : Mougins, Valbonne, Grasse et Mouans-Sartoux.",
      metaTitle: "Rénovation de villa Mougins, Valbonne, Grasse | Plan B Concept",
      metaDescription:
        "Rénovation de villa et de maison, extension et construction à Mougins, Valbonne, Grasse, Opio et Mouans-Sartoux. Pilotage indépendant et bilingue.",
      h1: "Rénovation, extension et construction de villa à Mougins, Valbonne et Grasse",
      lead:
        "Sur les collines derrière Cannes, je pilote la rénovation de villas, mas et bastides, et des constructions neuves sur de plus grands terrains, pour des propriétaires à Mougins, Valbonne, Grasse et dans les villages alentour.",
      sections: [
        {
          h: "Rénover, agrandir ou construire une maison",
          p: [
            "Pour la rénovation ou l'extension d'une maison à Mougins ou à Valbonne, je pars de l'état de l'existant et de la façon dont la partie neuve s'y raccordera. Pour une construction, je pars du terrain : ce que le PLU autorise, l'accès, la pente, le sol et les réseaux.",
            "Je ne suis pas constructeur : je vous représente, je réunis l'équipe et je coordonne l'architecte, les bureaux d'études et les entreprises, avec des devis réellement comparables.",
          ],
        },
        {
          h: "Des terrains plus grands, des projets différents",
          p: [
            "Dans l'arrière-pays, les projets portent souvent sur davantage de terrain : rénover une maison ancienne en pierre, l'agrandir, ajouter piscine, dépendances ou aménagements paysagers, ou construire du neuf. Les propriétés provençales anciennes demandent une approche attentive de leur structure et de leurs matériaux, et une provision réaliste pour ce que l'on découvre une fois les travaux lancés.",
          ],
        },
        {
          h: "Urbanisme et aspects pratiques",
          p: [
            "Chaque commune a son PLU, et certains secteurs sont soumis à des règles liées au risque incendie ou aux paysages qui encadrent ce qui peut être construit. Eau, assainissement et accès méritent d'être vérifiés tôt sur les terrains ruraux. Je m'assure que ces points sont réglés avant que vous ne vous engagiez.",
          ],
        },
        {
          h: "Un seul responsable",
          p: [
            "Rénovation complète ou villa neuve, je coordonne architecte, bureaux d'études et entreprises, passe chaque semaine sur le chantier et vous tiens informé par comptes rendus photo, en français ou en anglais.",
          ],
        },
      ],
      communes: ["Mougins", "Valbonne", "Grasse", "Mouans-Sartoux", "Opio", "Châteauneuf-Grasse"],
    },

    monaco: {
      name: "Monaco",
      teaser: "Monaco et les communes françaises voisines.",
      metaTitle: "Pilotage de rénovation à Monaco | Plan B Concept",
      metaDescription:
        "Maître d'ouvrage délégué pour la rénovation d'appartements et de villas à Monaco, Beausoleil, Cap-d'Ail et Roquebrune-Cap-Martin. Pilotage bilingue.",
      h1: "Pilotage de rénovation et de construction à Monaco",
      lead:
        "Je représente des propriétaires qui rénovent appartements et villas à Monaco et dans les communes françaises voisines, là où l'espace est rare, les règles strictes et chaque semaine de travaux compte.",
      sections: [
        {
          h: "Des règles différentes",
          p: [
            "Monaco est un État à part entière, avec ses propres règles d'urbanisme, procédures d'autorisation et réglementation des chantiers, distinctes de celles de la France. Horaires, bruit, livraisons et protection du voisinage y sont étroitement encadrés, et le règlement de copropriété s'applique en plus dans les immeubles. Les projets doivent être préparés en conséquence.",
          ],
        },
        {
          h: "La logistique fait partie du projet",
          p: [
            "Avec très peu d'espace et des immeubles denses, acheminer matériaux et entreprises fait partie du projet lui-même. Ordonnancer les travaux, réserver les livraisons et informer le voisinage, c'est ce qui fait avancer une rénovation à Monaco.",
          ],
        },
        {
          h: "Monaco et le côté français",
          p: [
            "J'interviens aussi dans les communes françaises autour de la Principauté — Beausoleil, Cap-d'Ail et Roquebrune-Cap-Martin — où les règles françaises s'appliquent. Visites hebdomadaires et comptes rendus photo vous tiennent informé où que vous soyez.",
          ],
        },
      ],
      communes: ["Monaco", "Beausoleil", "Cap-d'Ail", "Roquebrune-Cap-Martin"],
    },
  },
};

export default fr;
