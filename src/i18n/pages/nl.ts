import type { PagesCopy } from "./types";

// VOORGESTELDE TEKSTEN — validatie (bij voorkeur door een Nederlandstalige) vóór publicatie.
const nl: PagesCopy = {
  ui: {
    home: "Home",
    services: "Diensten",
    areas: "Regio's",
    serviceEyebrow: "Dienst — Côte d'Azur",
    areaEyebrow: "Waar ik werk",
    cta: "Vertel me over uw project",
    faqTitle: "Veelgestelde vragen",
    otherServices: "Andere diensten",
    servicesInArea: "Mijn diensten — {{area}}",
    areasTitle: "Waar ik werk",
    otherAreas: "Andere regio's",
    communesTitle: "Gemeenten",
    learnMore: "Meer lezen",
    guidesTitle: "Voordat u begint",
    guidesName: "Gidsen voor eigenaren",
    guidesTeaser: "Franse bouwvergunningen, een aannemer controleren, wie wat doet in een bouwproject, en renoveren vanuit het buitenland.",
  },

  services: {
    "owners-representative": {
      name: "Vertegenwoordiging opdrachtgever",
      teaser: "Uw belangen vertegenwoordigd op de bouwplaats en in elke vergadering, terwijl u weg bent.",
      metaTitle: "Vertegenwoordiging opdrachtgever Côte d'Azur | Plan B Concept",
      metaDescription:
        "Onafhankelijke vertegenwoordiging van de opdrachtgever voor villaprojecten aan de Côte d'Azur: ik stuur architect, aannemers en vergunningen namens u aan.",
      h1: "Vertegenwoordiging van de opdrachtgever aan de Franse Rivièra",
      lead:
        "Als u niet elke week op de bouwplaats kunt zijn, moet iemand anders er zijn — aan uw kant. Ik treed voor u op tijdens uw renovatie of nieuwbouw in de Var en de Alpes-Maritimes: architect, aannemers, papierwerk, en heldere updates.",
      sections: [
        {
          h: "Wat een vertegenwoordiger van de opdrachtgever doet",
          p: [
            "In het Frans heet deze rol maître d'ouvrage délégué. De architect ontwerpt, de aannemers bouwen, en ik vertegenwoordig u — de opdrachtgever. Ik zit in elke vergadering aan uw kant van de tafel, controleer dat er gebouwd wordt wat is afgesproken en zorg dat beslissingen op tijd en op basis van duidelijke informatie worden genomen.",
            "De meeste van mijn klanten wonen buiten Frankrijk of verdelen hun tijd tussen de Rivièra en thuis. Ik werk in het Engels en het Frans.",
          ],
        },
        {
          h: "Wat ik voor u regel",
          list: [
            "Het projectteam samenstellen: hulp bij de keuze van architect, adviseurs en aannemers, en beoordeling van hun offertes.",
            "Contracten en scope: vergelijkbare offertes, zonder dat er iets essentieels ontbreekt.",
            "Vergunningen: opvolging van de permis de construire of déclaration préalable met de architect en de gemeente.",
            "Wekelijkse bouwplaatsbezoeken met fotorapporten.",
            "Bewaking van budget en planning; wijzigingen en meerwerk worden vóór uitvoering door u goedgekeurd.",
            "Oplevering: opleverpunten en de documenten die u daarna nodig hebt (verzekeringen, garanties, revisiegegevens).",
          ],
        },
        {
          h: "Waarom dit aan de Rivièra telt",
          p: [
            "Bouwen in Frankrijk volgt eigen regels en een eigen ritme. Vakdisciplines worden meestal apart gecontracteerd in plaats van via één hoofdaannemer, vergunningen kunnen maanden duren en veel kustgemeenten beperken lawaaiige werkzaamheden in het hoogseizoen. Kleine misverstanden — een afwerking, een hoeveelheid, een datum — lopen snel op als de eigenaar duizend kilometer verderop zit.",
            "Na meer dan 30 jaar samenwerken met vakmensen, leveranciers en gemeentehuizen aan de Rivièra weet ik hoe projecten hier werkelijk lopen, en waar ze meestal ontsporen.",
          ],
        },
        {
          h: "Onafhankelijk, aan de kant van de opdrachtgever",
          p: [
            "Ik word door u betaald, en alleen door u. Geen commissies van aannemers of leveranciers: mijn advies hangt nooit af van wie de opdracht krijgt. Ik begeleid elk project persoonlijk.",
          ],
        },
      ],
      faq: [
        {
          q: "Heb ik nog steeds een architect nodig?",
          a: "Ja. De architect ontwerpt het project en houdt, afhankelijk van de opdracht, technisch toezicht op de uitvoering. Ik vertegenwoordig u als opdrachtgever. De rollen vullen elkaar aan; ik werk samen met uw architect of help u er een te kiezen.",
        },
        {
          q: "Hoe word ik betaald?",
          a: "Als percentage van de projectwaarde of als vast maandbedrag, afhankelijk van omvang en duur. Het honorarium wordt na een eerste gesprek transparant geoffreerd.",
        },
        {
          q: "Kunt u een project overnemen dat al loopt?",
          a: "Ja. Ik word vaak ingeschakeld als de communicatie met de aannemers is vastgelopen of als er kwaliteitsproblemen zijn. Een onafhankelijke beoordeling kan meestal binnen een week worden geregeld.",
        },
      ],
    },

    "villa-renovation": {
      name: "Villarenovatie",
      teaser: "Van het eerste bezoek tot het laatste opleverpunt: één verantwoordelijke voor uw renovatie.",
      metaTitle: "Villarenovatie Côte d'Azur begeleiden | Plan B Concept",
      metaDescription:
        "Begeleiding van villarenovaties in Saint-Tropez, Cannes, Nice en de hele Rivièra: scope, vergunningen, vakmensen, budget en oplevering.",
      h1: "Coördinatie van villarenovaties aan de Côte d'Azur",
      lead:
        "Een villa aan de Rivièra renoveren betekent een tiental vakdisciplines, Franse bouwregels en een budget coördineren dat elke week aandacht vraagt. Ik leid de hele renovatie voor u, van het eerste bezoek tot de oplevering.",
      sections: [
        {
          h: "Van eerste bezoek tot oplevering",
          list: [
            "Verkenning: ik bezoek het pand met u (of voor u) om de staat, de randvoorwaarden en een realistisch budget te beoordelen.",
            "Team en offertes: zo nodig een architect, daarna aannemers per discipline, met vergelijkbare offertes.",
            "Vergunningen: of er een déclaration préalable of een permis de construire nodig is, en hoe lang dat waarschijnlijk duurt.",
            "Planning van de volgorde van de vakmensen, zodat elk komt wanneer de bouwplaats klaar is.",
            "Uitvoering: wekelijkse bezoeken, fotorapporten, beslissingen met duidelijke opties.",
            "Oplevering en afhandeling van opleverpunten, tot u de sleutels terug hebt.",
          ],
        },
        {
          h: "Wat renovaties aan de Rivièra anders maakt",
          p: [
            "Veel villa's zijn ouder dan ze lijken, en het openen van muren of daken levert vaak verrassingen op. Sommige liggen in beschermd gebied, waar de Architecte des Bâtiments de France wijzigingen aan de buitenkant moet goedkeuren; kustgemeenten passen de loi Littoral en hun eigen bestemmingsplan (PLU) toe. Verschillende gemeenten beperken lawaaiige bouwwerkzaamheden in de zomer — de data verschillen per plaats.",
            "Deze randvoorwaarden vanaf het begin inplannen houdt een renovatie op schema. Ze halverwege ontdekken laat haar uitlopen.",
          ],
        },
        {
          h: "Budget en kwaliteit, elke week bewaakt",
          p: [
            "Elke wijziging of elk meerwerk wordt vóór uitvoering geprijsd en door u goedgekeurd. Elke week krijgt u een kort rapport met foto's: wat er gedaan is, wat er komt en wat een beslissing vraagt. Problemen worden vroeg gemeld, zolang ze nog goedkoop op te lossen zijn.",
          ],
        },
      ],
      faq: [
        {
          q: "Moet ik tijdens de renovatie in Frankrijk zijn?",
          a: "Nee. De meeste klanten volgen hun renovatie vanuit het buitenland via de wekelijkse rapporten en gesprekken, en komen op belangrijke momenten — de keuze van afwerkingen bijvoorbeeld, of de oplevering.",
        },
        {
          q: "Heeft mijn renovatie een vergunning nodig?",
          a: "Dat hangt van de werkzaamheden af. Binnenwerk vraagt vaak geen vergunning; wijzigingen aan de buitenkant, nieuwe openingen, uitbreidingen of een zwembad vragen meestal een déclaration préalable of een permis de construire. Ik vertel het u zodra ik het project heb gezien.",
        },
        {
          q: "Kunt u werken met aannemers die ik al heb gekozen?",
          a: "Ja. Ik beoordeel eerst hun offertes en contracten en stuur ze daarna aan zoals elke andere aannemer op het project.",
        },
      ],
    },

    "new-build": {
      name: "Nieuwbouw",
      teaser: "Van eerste schop tot sleutel in de hand, met architect, adviseurs en alle vakmensen gecoördineerd.",
      metaTitle: "Projectmanagement nieuwbouw Côte d'Azur | Plan B Concept",
      metaDescription:
        "Projectmanagement voor nieuwe villa's in de Var en de Alpes-Maritimes: team, bouwvergunning, adviseurs, aannemers, budget en planning tot de ingebruikname.",
      h1: "Projectmanagement voor nieuwbouw aan de Franse Rivièra",
      lead:
        "Een nieuwe villa bouwen aan de Rivièra is een lang project met veel betrokkenen. Ik leid het namens u, van het perceel en de vergunning tot de dag dat u erin trekt.",
      sections: [
        {
          h: "Vóór de eerste steen",
          list: [
            "Haalbaarheid: wat het bestemmingsplan (PLU) op het perceel toestaat, toegang, helling, ondergrond en aansluitingen.",
            "Het team samenstellen: architect, constructeur en grondonderzoek, daarna de aannemers.",
            "Opvolging van de permis de construire met de architect, inclusief de termijn waarin buren bezwaar kunnen maken.",
            "Verzekeringen: controle van de tienjarige aansprakelijkheidsverzekering (décennale) van de aannemers en advies over de wettelijk verplichte opstalverzekering van de opdrachtgever (dommages-ouvrage).",
          ],
        },
        {
          h: "Tijdens de bouw",
          p: [
            "Bij nieuwbouw is de volgorde van de disciplines doorslaggevend: grondwerk, ruwbouw, dak, leidingen, kozijnen, afwerking, buitenaanleg. Ik coördineer de architect, de adviseurs en elke aannemer zodat de bouw doorloopt, en controleer het werk in elke fase aan de hand van de tekeningen en het bestek.",
            "U ontvangt elke week een fotorapport en de beslissingen die u moet nemen. Budget en planning worden continu gevolgd; elke wijziging wordt vóór goedkeuring geprijsd.",
          ],
        },
        {
          h: "De oplevering",
          p: [
            "Aan het einde doe ik met u de oplevering, volg ik de opleverpunten op en zorg ik dat u de documenten hebt die u later nodig hebt: garanties, verzekeringsbewijzen en technische informatie over het huis.",
          ],
        },
      ],
      faq: [
        {
          q: "Hoe lang duurt het bouwen van een villa aan de Rivièra?",
          a: "Dat hangt van het perceel en het project af. Reken op enkele maanden voor de vergunning en de bezwaartermijn vóór de start, en daarna meestal ruim een jaar bouwtijd voor een villa. Een realistische planning maak ik zodra ik het project ken.",
        },
        {
          q: "Vervangt u de architect?",
          a: "Nee. De architect ontwerpt het huis en dient de vergunning in; ik vertegenwoordig u en coördineer iedereen zodat het ontwerp wordt gebouwd zoals bedoeld, binnen budget.",
        },
        {
          q: "Kunt u helpen voordat ik het perceel koop?",
          a: "Ja. Een haalbaarheidscheck voordat u zich vastlegt is een van de nuttigste dingen die ik doe — zie bouwadvies.",
        },
      ],
    },

    "construction-advisory": {
      name: "Bouwadvies",
      teaser: "Een onafhankelijke mening voordat u koopt, tekent of een aannemer kiest.",
      metaTitle: "Bouwadvies en offertecontrole Côte d'Azur | Plan B Concept",
      metaDescription:
        "Onafhankelijk bouwadvies aan de Rivièra: haalbaarheid vóór aankoop, beoordeling van Franse offertes, keuze van aannemers en second opinions op plannen.",
      h1: "Onafhankelijk bouwadvies aan de Côte d'Azur",
      lead:
        "Sommige van de duurste fouten worden gemaakt voordat het werk begint. Ik geef u een onafhankelijke, praktische mening voordat u een pand koopt, een offerte tekent of een aannemer inschakelt.",
      sections: [
        {
          h: "Wanneer advies loont",
          list: [
            "Vóór aankoop: wat renoveren of uitbreiden van dit pand werkelijk inhoudt, en wat het ongeveer kost.",
            "Vóór ondertekening: zijn deze offertes volledig, vergelijkbaar en redelijk geprijsd? Wat ontbreekt er?",
            "Bij de keuze van een aannemer: wie past bij deze klus, en is correct verzekerd?",
            "Als second opinion: u hebt al plannen of een lopend project en wilt er een ervaren blik op.",
          ],
        },
        {
          h: "Wat u krijgt",
          p: [
            "Zo nodig een bezoek ter plaatse, een beoordeling van uw documenten — tekeningen, offertes, contracten, rapporten — en een duidelijke schriftelijke samenvatting in het Engels of Frans: wat solide is, wat riskant is, wat ik zou veranderen en welke vragen u aan de betrokkenen moet stellen.",
            "Het advies is onafhankelijk: geen commissies van aannemers of leveranciers; ik behartig alleen uw belangen.",
          ],
        },
        {
          h: "Een Franse aannemer controleren",
          p: [
            "Een paar eenvoudige controles helpen veel: een ingeschreven bedrijf (SIRET-nummer), een geldig décennale-verzekeringsbewijs voor de aangeboden discipline, en offertes met hoeveelheden en materialen in plaats van totaalbedragen. Dat controleer ik standaard, samen met de realiteitszin van prijzen en termijnen.",
          ],
        },
      ],
      faq: [
        {
          q: "Is advies een eenmalige dienst?",
          a: "Dat kan. Veel klanten vragen één beoordeling — een pand vóór aankoop of een reeks offertes. Als u mij daarna het project laat begeleiden, bouwt het werk daarop voort.",
        },
        {
          q: "Kunt u Franse offertes uitleggen?",
          a: "Ja, dat is een groot deel van het werk. Ik leg in het Engels uit wat elke regel omvat, wat ontbreekt en hoe de offertes zich verhouden.",
        },
        {
          q: "Bezoekt u het pand?",
          a: "Als het nuttig is, ja. Sommige beoordelingen kunnen op basis van documenten en foto's; voor een aankoop of een renovatieschatting is een bezoek meestal de moeite waard.",
        },
      ],
    },

    "site-monitoring": {
      name: "Bouwtoezicht",
      teaser: "Wekelijkse bezoeken en fotorapporten, zodat u weet wat er echt op de bouwplaats gebeurt.",
      metaTitle: "Bouwtoezicht aan de Côte d'Azur | Plan B Concept",
      metaDescription:
        "Regelmatige bouwplaatsbezoeken met gedetailleerde fotorapporten voor villaprojecten aan de Rivièra: voortgang, kwaliteit en planning gecontroleerd.",
      h1: "Bouwtoezicht en kwaliteitscontrole aan de Rivièra",
      lead:
        "Als u niet ter plaatse bent, bent u afhankelijk van wat u verteld wordt. Ik bezoek de bouwplaats regelmatig, controleer het werk aan de hand van de afspraken en stuur u een helder rapport met foto's.",
      sections: [
        {
          h: "Wat elk bezoek omvat",
          list: [
            "Voortgang ten opzichte van de planning, discipline per discipline.",
            "Kwaliteit van het werk ten opzichte van tekeningen, offertes en bestek.",
            "Geleverde en aangebrachte materialen en afwerkingen zoals afgesproken.",
            "Organisatie, veiligheid en netheid van de bouwplaats.",
            "Punten om met de aannemers te bespreken, en opvolging van eerdere punten.",
          ],
        },
        {
          h: "Het weekrapport",
          p: [
            "Na elk bezoek ontvangt u een kort rapport: foto's, uitgevoerd werk, volgende stappen en beslissingen. Het is in vijf minuten op een telefoon gelezen, in het Engels of Frans.",
            "Problemen worden gemeld zolang ze klein zijn. Een verkeerd geplaatste muur is makkelijk te corrigeren op de dag dat hij wordt gezet — veel minder als hij gestuukt en geschilderd is.",
          ],
        },
        {
          h: "Los of als onderdeel van volledige begeleiding",
          p: [
            "Bouwtoezicht is inbegrepen als ik uw project begeleid. Het kan ook los worden ingehuurd — bijvoorbeeld als een architect of hoofdaannemer de uitvoering al leidt en u gewoon een onafhankelijke blik op de bouwplaats wilt.",
          ],
        },
      ],
      faq: [
        {
          q: "Hoe vaak komt u langs?",
          a: "Tijdens de werkzaamheden in de regel wekelijks, in kritieke fasen vaker. Het ritme spreken we aan het begin af, afhankelijk van het project.",
        },
        {
          q: "Spreekt u de aannemers rechtstreeks aan?",
          a: "Ja, als u dat wilt. Ik kan alleen aan u rapporteren, of de punten namens u met de aannemers bespreken en opvolgen.",
        },
        {
          q: "Kunt u toezicht houden op een project dat een ander bureau leidt?",
          a: "Ja. Onafhankelijk toezicht naast een architect of hoofdaannemer is een veelgevraagde dienst.",
        },
      ],
    },

    "bilingual-liaison": {
      name: "Taalbemiddeling",
      teaser: "Geen taalbarrière tussen u, de Franse vakmensen, de architect en de gemeente.",
      metaTitle: "Bemiddeling met Franse aannemers en instanties | Plan B Concept",
      metaDescription:
        "Bemiddeling tussen internationale eigenaren en Franse architecten, aannemers en instanties: documenten, contracten en bouwvergaderingen, in het Engels.",
      h1: "De brug tussen u en de Franse vakmensen",
      lead:
        "Een bouwproject is al lastig genoeg in uw eigen taal. Ik overbrug de kloof tussen internationale eigenaren en de Franse architecten, aannemers en gemeentehuizen — nauwkeurig, en met het vakjargon dat ertoe doet. Mijn werktalen zijn Engels en Frans.",
      sections: [
        {
          h: "Waar taal problemen geeft",
          p: [
            "Offertes, contracten, vergunningsstukken en technische rapporten zijn in het Frans geschreven, vaak in compacte vaktaal. Bouwvergaderingen gaan snel. Een verkeerd begrepen voorschrift of een gemiste voorwaarde kan weken of duizenden euro's kosten — en automatische vertaling raakt het bouwjargon zelden.",
          ],
        },
        {
          h: "Wat ik voor u doe",
          list: [
            "Offertes, contracten en technische documenten in het Engels uitleggen, en wat ze de aannemer wel en niet verplichten.",
            "De correspondentie met aannemers, architect en gemeente in het Frans.",
            "Tolken bij bouwvergaderingen en belangrijke beslissingen.",
            "Ervoor zorgen dat uw keuzes — afwerkingen, indeling, prioriteiten — precies zo bij de vakmensen aankomen als u ze bedoelde.",
          ],
        },
        {
          h: "Meer dan vertalen",
          p: [
            "Na meer dan 30 jaar op bouwplaatsen aan de Rivièra vertaal ik niet alleen woorden; ik leg uit wat ze in de praktijk betekenen: wat gebruikelijk is, wat ongebruikelijk is en waar u op moet doorvragen. Die context is vaak meer waard dan de vertaling zelf.",
          ],
        },
      ],
      faq: [
        {
          q: "Spreekt u Nederlands?",
          a: "Nee — mijn werktalen zijn Engels en Frans. Met Nederlandstalige eigenaren werk ik in het Engels.",
        },
        {
          q: "Is dit een beëdigde vertaling?",
          a: "Nee. Voor officiële vertalingen kan ik u naar een beëdigd vertaler verwijzen. Mijn rol is ervoor te zorgen dat u tijdens het project begrijpt en begrepen wordt.",
        },
        {
          q: "Kan ik via video aan vergaderingen deelnemen?",
          a: "Ja. Ik ben ter plaatse bij de aannemers terwijl u via telefoon of video meedoet, en tolk in beide richtingen.",
        },
      ],
    },
  },

  areas: {
    "saint-tropez": {
      name: "Saint-Tropez",
      teaser: "Saint-Tropez, Ramatuelle, Gassin, Grimaud en de golf.",
      metaTitle: "Villarenovatie en bouwbegeleiding Saint-Tropez | Plan B Concept",
      metaDescription:
        "Vertegenwoordiging van de opdrachtgever en begeleiding van villarenovaties in Saint-Tropez, Ramatuelle, Gassin, Grimaud en Sainte-Maxime. Gevestigd in de Var.",
      h1: "Projectbegeleiding in Saint-Tropez en de golf",
      lead:
        "Ik ben gevestigd in de Var, en het schiereiland van Saint-Tropez is mijn thuisbasis. Ik begeleid villarenovaties en nieuwbouw voor eigenaren in Saint-Tropez, Ramatuelle, Gassin, Grimaud en rond de golf — vooral voor wie het grootste deel van het jaar in het buitenland woont.",
      sections: [
        {
          h: "Rekening houden met het seizoen",
          p: [
            "Rond de golf van Saint-Tropez bepaalt de kalender elk project. Veel gemeenten beperken lawaaiige bouwwerkzaamheden in de zomer, toegang en parkeren worden vanaf het voorjaar lastiger en de beste aannemers zijn ver vooruit volgeboekt. Een renovatie hier plannen betekent de planning vroeg vastleggen, terugrekenend vanaf de data die voor u belangrijk zijn.",
          ],
        },
        {
          h: "Bouwregels op het schiereiland",
          p: [
            "Een groot deel van de kust valt onder de loi Littoral en beschermde gebieden, en elke gemeente heeft haar eigen bestemmingsplan (PLU). Wijzigingen aan de buitenkant, uitbreidingen en zwembaden vragen vaak een zorgvuldige voorbereiding van het vergunningsdossier met de architect. Ik zorg dat deze vragen beantwoord zijn voordat u zich vastlegt op een ontwerp of budget.",
          ],
        },
        {
          h: "Lokaal aanwezig, voor eigenaren op afstand",
          p: [
            "Veel villa's rond de golf zijn tweede woningen. Terwijl u weg bent, ben ik elke week op de bouwplaats, stuur ik fotorapporten en leg ik u de beslissingen voor die u moet nemen — zodat het huis klaar is als u aankomt.",
          ],
        },
      ],
      communes: ["Saint-Tropez", "Ramatuelle", "Gassin", "Grimaud", "Cogolin", "Sainte-Maxime", "Saint-Raphaël", "Fréjus"],
    },

    cannes: {
      name: "Cannes",
      teaser: "Cannes, Le Cannet, Mandelieu-la-Napoule en Théoule-sur-Mer.",
      metaTitle: "Renovatie van villa's en appartementen in Cannes | Plan B Concept",
      metaDescription:
        "Onafhankelijke vertegenwoordiging van de opdrachtgever bij renovatie van villa's en appartementen in Cannes, Le Cannet, Mandelieu en Théoule.",
      h1: "Projectbegeleiding in Cannes",
      lead:
        "Van appartementen aan de Croisette tot villa's in de heuvels boven de baai begeleid ik renovaties en nieuwbouw in en rond Cannes, voor eigenaren die hun project goed geleid willen zien.",
      sections: [
        {
          h: "Villa's en appartementen",
          p: [
            "Cannes kent heel verschillende projecten: villa's op de heuvels met tuin en zwembad, en appartementen in residenties waar de werkzaamheden het reglement, de beheerder (syndic) en de buren moeten respecteren. Beide vragen een andere aanpak van toegang, planning en goedkeuringen, en daar houd ik vanaf het begin rekening mee.",
          ],
        },
        {
          h: "Goedkeuringen en beperkingen",
          p: [
            "Wijzigingen aan de buitenkant hangen af van het bestemmingsplan (PLU) en in sommige wijken van beschermingsregels. In appartementsgebouwen vragen werkzaamheden aan gemeenschappelijke delen of de constructie de instemming van de mede-eigenaren. Die goedkeuringen in de juiste volgorde regelen voorkomt dat de bouw halverwege stil komt te liggen.",
          ],
        },
        {
          h: "Dicht bij de luchthaven, dicht bij de bouwplaats",
          p: [
            "Cannes is goed bereikbaar via de luchthaven van Nice, maar de meeste klanten willen niet voor elke beslissing overkomen. Ik ben elke week ter plaatse en houd u op de hoogte met fotorapporten en gesprekken.",
          ],
        },
      ],
      communes: ["Cannes", "Le Cannet", "Mandelieu-la-Napoule", "Théoule-sur-Mer"],
    },

    antibes: {
      name: "Antibes en Cap d'Antibes",
      teaser: "Antibes, Juan-les-Pins, Cap d'Antibes, Biot en Vallauris.",
      metaTitle: "Villarenovatie Antibes en Cap d'Antibes | Plan B Concept",
      metaDescription:
        "Begeleiding van villarenovaties en nieuwbouw in Antibes, Cap d'Antibes, Juan-les-Pins en Biot. Onafhankelijke vertegenwoordiging van de opdrachtgever.",
      h1: "Projectbegeleiding in Antibes en op Cap d'Antibes",
      lead:
        "Ik begeleid renovaties en nieuwbouw in heel Antibes, van de villa's op de Cap tot panden in Juan-les-Pins en de heuvels van Biot, voor eigenaren die een betrouwbare persoon ter plaatse nodig hebben.",
      sections: [
        {
          h: "Projecten op de Cap",
          p: [
            "Cap d'Antibes behoort tot de meest gewilde plekken aan de Rivièra, vaak met grote percelen dicht bij zee. Projecten omvatten hier vaak tegelijk het huis, het zwembad, de tuin en de bijgebouwen, en de kust- en bouwregels moeten vanaf dag één in het ontwerp zitten.",
          ],
        },
        {
          h: "Een groot project gecoördineerd houden",
          p: [
            "Hoe meer disciplines, hoe belangrijker de coördinatie: ruwbouw, zwembadbouwer, hovenier, timmerman, elektricien, domotica. Ik zorg voor de juiste volgorde, controleer de kwaliteit in elke fase en zorg dat het geheel op tijd samenkomt.",
          ],
        },
        {
          h: "Rapporten waarop u kunt vertrouwen",
          p: [
            "Elke week ontvangt u een fotorapport met wat er gedaan is, wat er komt en welke beslissingen u moet nemen, in het Engels of Frans.",
          ],
        },
      ],
      communes: ["Antibes", "Juan-les-Pins", "Cap d'Antibes", "Biot", "Vallauris", "Golfe-Juan"],
    },

    nice: {
      name: "Nice en de oostelijke Rivièra",
      teaser: "Nice, Villefranche, Cap Ferrat, Beaulieu, Èze en Menton.",
      metaTitle: "Renovatiebegeleiding Nice en Cap Ferrat | Plan B Concept",
      metaDescription:
        "Vertegenwoordiging van de opdrachtgever bij renovaties in Nice, Villefranche-sur-Mer, Saint-Jean-Cap-Ferrat, Beaulieu, Èze en Menton.",
      h1: "Projectbegeleiding in Nice en aan de oostelijke Rivièra",
      lead:
        "Van appartementen in het centrum van Nice tot villa's op Cap Ferrat en de hellingen boven Èze en Villefranche begeleid ik renovaties voor eigenaren aan de hele oostelijke Rivièra.",
      sections: [
        {
          h: "Stadsappartementen en villa's op de helling",
          p: [
            "In Nice zijn veel projecten renovaties van appartementen in oudere gebouwen, waar toegang, werktijden, de beheerder en de buren de planning bepalen. Verder naar het oosten maken steile percelen en smalle toegangswegen van de logistiek een project op zich. Met beide houd ik vanaf het eerste bezoek rekening.",
          ],
        },
        {
          h: "Erfgoed en kustregels",
          p: [
            "Delen van Nice en van de dorpen langs de kust zijn beschermd, en wijzigingen aan de buitenkant kunnen de goedkeuring van de Architecte des Bâtiments de France vereisen. Kustpercelen vallen bovendien onder de loi Littoral. Ik zorg dat deze vragen met de architect zijn geregeld voordat het budget vastligt.",
          ],
        },
        {
          h: "Ideaal voor eigenaren in het buitenland",
          p: [
            "Met de luchthaven van Nice vlakbij is de oostelijke Rivièra populair bij eigenaren uit Noord-Europa en daarbuiten. Tussen hun bezoeken door ben ik hun persoon ter plaatse.",
          ],
        },
      ],
      communes: ["Nice", "Villefranche-sur-Mer", "Saint-Jean-Cap-Ferrat", "Beaulieu-sur-Mer", "Èze", "Menton"],
    },

    mougins: {
      name: "Mougins, Valbonne en Grasse",
      teaser: "Het achterland van Cannes: Mougins, Valbonne, Grasse en Mouans-Sartoux.",
      metaTitle: "Villarenovatie Mougins, Valbonne, Grasse | Plan B Concept",
      metaDescription:
        "Begeleiding van renovatie en nieuwbouw voor villa's, mas en bastides in Mougins, Valbonne, Grasse, Opio en Mouans-Sartoux.",
      h1: "Projectbegeleiding in Mougins, Valbonne en Grasse",
      lead:
        "In de heuvels achter Cannes begeleid ik renovaties van villa's, mas en bastides, en nieuwbouw op grotere percelen, voor eigenaren in Mougins, Valbonne, Grasse en de omliggende dorpen.",
      sections: [
        {
          h: "Grotere percelen, andere projecten",
          p: [
            "In het achterland gaat het vaak om meer grond: een oud stenen huis renoveren, uitbreiden, een zwembad, bijgebouwen of tuin aanleggen, of nieuw bouwen. Oudere Provençaalse panden vragen een zorgvuldige aanpak van constructie en materialen, en een realistische marge voor wat er tevoorschijn komt zodra het werk begint.",
          ],
        },
        {
          h: "Bouwregels en praktische zaken",
          p: [
            "Elke gemeente heeft haar eigen bestemmingsplan (PLU), en sommige gebieden vallen onder brandrisico- of landschapsregels die bepalen wat en hoe er gebouwd mag worden. Water, afvoer en toegang zijn het waard om vroeg te controleren op landelijke percelen. Ik zorg dat dit beantwoord is voordat u zich vastlegt.",
          ],
        },
        {
          h: "Eén verantwoordelijke",
          p: [
            "Of het nu om een volledige renovatie of een nieuwe villa gaat: ik coördineer architect, adviseurs en vakmensen, kom wekelijks langs en houd u op de hoogte met fotorapporten, in het Engels of Frans.",
          ],
        },
      ],
      communes: ["Mougins", "Valbonne", "Grasse", "Mouans-Sartoux", "Opio", "Châteauneuf-Grasse"],
    },

    monaco: {
      name: "Monaco",
      teaser: "Monaco en de naburige Franse gemeenten.",
      metaTitle: "Renovatiebegeleiding in Monaco | Plan B Concept",
      metaDescription:
        "Vertegenwoordiging van de opdrachtgever bij renovatie van appartementen en villa's in Monaco, Beausoleil, Cap-d'Ail en Roquebrune-Cap-Martin.",
      h1: "Projectbegeleiding in Monaco",
      lead:
        "Ik vertegenwoordig eigenaren die appartementen en villa's renoveren in Monaco en de naburige Franse gemeenten — waar ruimte schaars is, de regels streng zijn en elke werkweek telt.",
      sections: [
        {
          h: "Andere regels",
          p: [
            "Monaco is een aparte staat met eigen bouwregels, vergunningsprocedures en bouwplaatsvoorschriften, die verschillen van die in Frankrijk. Werktijden, geluid, leveringen en de bescherming van buren zijn streng geregeld, en in woongebouwen gelden daarnaast de regels van de mede-eigenaren. Projecten moeten daarop worden voorbereid.",
          ],
        },
        {
          h: "Logistiek als deel van het plan",
          p: [
            "Met heel weinig ruimte en dichte bebouwing is het aanvoeren van materiaal en vakmensen een onderdeel van het project zelf. De werkzaamheden goed op elkaar laten aansluiten, leveringen inplannen en de buren informeren houdt een renovatie in Monaco in beweging.",
          ],
        },
        {
          h: "Monaco en de Franse kant",
          p: [
            "Ik werk ook in de Franse gemeenten rond het Prinsdom — Beausoleil, Cap-d'Ail en Roquebrune-Cap-Martin — waar de Franse regels gelden. Wekelijkse bezoeken en fotorapporten houden u op de hoogte, waar u ook bent.",
          ],
        },
      ],
      communes: ["Monaco", "Beausoleil", "Cap-d'Ail", "Roquebrune-Cap-Martin"],
    },
  },
};

export default nl;
