import type { PagesCopy } from "./types";

// PROPOSED COPY — awaiting Antony / Anthony's validation before going live.
const en: PagesCopy = {
  ui: {
    home: "Home",
    services: "Services",
    areas: "Areas",
    serviceEyebrow: "Service — Côte d'Azur",
    areaEyebrow: "Where I work",
    cta: "Tell me about your project",
    faqTitle: "Common questions",
    otherServices: "Other services",
    servicesInArea: "My services in {{area}}",
    areasTitle: "Where I work",
    otherAreas: "Other areas I cover",
    communesTitle: "Communes covered",
    learnMore: "Read more",
    guidesTitle: "Before you start",
    guidesName: "Guides for owners",
    guidesTeaser: "French permits, checking a builder, who does what on a project, and renovating from abroad.",
  },

  services: {
    "owners-representative": {
      name: "Owner's Representative",
      teaser: "Your interests, represented on site and in every meeting while you're away.",
      metaTitle: "Owner's Representative French Riviera | Plan B Concept",
      metaDescription:
        "Independent owner's representative for villa projects on the Côte d'Azur. I manage architects, contractors and permits on your behalf, in English and French.",
      h1: "Owner's representative on the French Riviera",
      lead:
        "When you can't be on site every week, someone has to be — on your side. I act for you throughout your renovation or build in the Var and Alpes-Maritimes, managing the architect, the contractors and the paperwork, and keeping you informed in plain English.",
      sections: [
        {
          h: "What an owner's representative does",
          p: [
            "In French this role is called maître d'ouvrage délégué. The architect designs, the contractors build, and I represent you — the owner. I sit on your side of the table in every meeting, check that what was agreed is what gets built, and make sure decisions are taken on time and on the basis of clear information.",
            "Most of my clients live outside France, or split their time between the Riviera and home. They want their project run properly without flying in every time a question comes up on site.",
          ],
        },
        {
          h: "What I take care of",
          list: [
            "Building the project team: helping you choose an architect, engineers and contractors, and reviewing their quotes.",
            "Contracts and scope: making sure quotes compare like for like and that nothing essential is left out.",
            "Permits and administration: following the permis de construire or déclaration préalable with the architect and the mairie.",
            "Weekly site visits and photo reports, so you see progress without being there.",
            "Budget and schedule tracking, with changes and extras approved by you before they happen.",
            "Handover: snagging, lifting of reserves and the documents you need at the end (insurance, guarantees, as-built information).",
          ],
        },
        {
          h: "Why it matters on the Riviera",
          p: [
            "Construction in France follows its own rules and its own rhythm. Trades work in sequence rather than under one main contractor, permits can take months, and many coastal communes restrict noisy works in high season. Small misunderstandings — a finish, a quantity, a date — add up quickly when the owner is a thousand kilometres away.",
            "After more than 30 years working with Riviera trades, suppliers and town halls, I know how projects here actually run, and where they tend to go wrong.",
          ],
        },
        {
          h: "Independent and owner-side",
          p: [
            "I'm paid by you and only by you. I take no commission from contractors or suppliers, so my advice is never tied to who gets the work. I run every project personally — there is no team of juniors handling your villa.",
          ],
        },
      ],
      faq: [
        {
          q: "Do I still need an architect?",
          a: "Yes. The architect designs the project and, depending on the mission, supervises the works technically. I represent you, the client. The two roles are complementary and I work alongside your architect, or help you choose one.",
        },
        {
          q: "How are you paid?",
          a: "Either a percentage of the project value or a fixed monthly retainer, depending on the size and length of the project. I quote transparently after a first conversation.",
        },
        {
          q: "Can you step into a project that's already started?",
          a: "Yes. I'm often brought in when communication with the contractors has broken down or quality problems have appeared. An independent review can usually be arranged within a week.",
        },
      ],
    },

    "villa-renovation": {
      name: "Villa Renovation Management",
      teaser: "From the first scoping visit to the last snag, one person accountable for your renovation.",
      metaTitle: "Villa Renovation Project Manager Côte d'Azur | Plan B Concept",
      metaDescription:
        "Villa renovation management in Saint-Tropez, Cannes, Nice and across the Riviera: scope, permits, trades, budget and snagging, managed in English and French.",
      h1: "Villa renovation management on the Côte d'Azur",
      lead:
        "Renovating a villa on the Riviera means coordinating a dozen trades, French planning rules and a budget that needs watching every week. I manage the whole renovation for you, from the first scoping visit to final handover.",
      sections: [
        {
          h: "From first visit to handover",
          list: [
            "Scoping: I visit the property with you (or for you) to assess its condition, the constraints and a realistic budget.",
            "Team and quotes: architect if needed, then contractors for each trade, with quotes compared like for like.",
            "Permits: whether the works need a déclaration préalable or a full permis de construire, and how long that is likely to take.",
            "Planning the sequence of trades so each one arrives when the site is ready for it.",
            "Running the works: weekly site visits, photo reports, decisions brought to you with clear options.",
            "Snagging and handover, until every reserve is lifted and you have the keys back.",
          ],
        },
        {
          h: "What makes Riviera renovations different",
          p: [
            "Many villas here are older than they look, and opening walls or roofs often reveals surprises. Some sit in protected areas where the Architecte des Bâtiments de France must approve exterior changes, and coastal communes apply the loi Littoral and their own local plan (PLU). Several communes also restrict noisy building works during the summer season — the dates vary from town to town.",
            "Planning around these constraints from the start is what keeps a renovation on schedule. Discovering them halfway through is what makes it overrun.",
          ],
        },
        {
          h: "Budget and quality, watched every week",
          p: [
            "Every change or extra is priced and approved by you before it's done. Each week you get a short report with photos, what was done, what's next and anything that needs a decision. Issues are flagged early, while they're still cheap to fix.",
          ],
        },
      ],
      faq: [
        {
          q: "Do I need to be in France during the renovation?",
          a: "No. Most of my clients follow their renovation from abroad through the weekly reports and calls, and visit at key moments — choosing finishes, for example, or handover.",
        },
        {
          q: "Will my renovation need planning permission?",
          a: "It depends on the works. Interior work often needs no permit; changes to the exterior, openings, extensions or a pool usually need a déclaration préalable or a permis de construire. I'll tell you which applies once I've seen the project.",
        },
        {
          q: "Can you work with contractors I've already chosen?",
          a: "Yes. I'll review their quotes and contracts first, and then manage them like any other contractor on the project.",
        },
      ],
    },

    "new-build": {
      name: "New Build Project Management",
      teaser: "Ground-breaking to keys in hand, with the architect, engineers and every trade coordinated.",
      metaTitle: "New Build Project Management French Riviera | Plan B Concept",
      metaDescription:
        "Project management for new villas in the Var and Alpes-Maritimes: team, permits, engineers, trades, budget and schedule, from ground-breaking to occupation.",
      h1: "New build project management on the French Riviera",
      lead:
        "Building a new villa on the Riviera is a long project with a lot of people involved. I manage it on your behalf, from the plot and the permit to the day you move in.",
      sections: [
        {
          h: "Before the first stone",
          list: [
            "Feasibility: what the local plan (PLU) allows on the plot, access, slope, soil and services.",
            "Putting the team together: architect, structural and soil engineers, then the contractors.",
            "Following the permis de construire with the architect, including the period during which neighbours can contest it.",
            "Insurance: making sure contractors hold their décennale (ten-year liability) cover, and advising on the dommages-ouvrage policy the law requires of the owner.",
          ],
        },
        {
          h: "During construction",
          p: [
            "On a new build the sequence of trades matters more than anything: earthworks, structure, roof, networks, joinery, finishes, landscaping. I coordinate the architect, the engineers and every trade so the site keeps moving, and I check the work against the plans and the specifications at each stage.",
            "You receive a weekly report with photos and the decisions that need you. Budget and schedule are tracked continuously, and any change is priced before it's approved.",
          ],
        },
        {
          h: "Handover",
          p: [
            "At the end I run the snagging with you, follow the lifting of reserves, and make sure you leave with the documents you'll need later: guarantees, insurance certificates and technical information on the house.",
          ],
        },
      ],
      faq: [
        {
          q: "How long does a new villa take on the Riviera?",
          a: "It depends on the plot and the project, but count on several months for the permit and its appeal period before works start, then usually well over a year of construction for a villa. I'll give you a realistic timeline once I know the project.",
        },
        {
          q: "Do you replace the architect?",
          a: "No. The architect designs the house and handles the permit; I represent you and coordinate everyone so the design is built as intended, on budget.",
        },
        {
          q: "Can you help before I buy the plot?",
          a: "Yes. A feasibility check before you commit is one of the most useful things I do — see construction advisory.",
        },
      ],
    },

    "construction-advisory": {
      name: "Construction Advisory",
      teaser: "An independent opinion before you buy, sign or commit to a contractor.",
      metaTitle: "Construction Advisory & Quote Review Côte d'Azur | Plan B Concept",
      metaDescription:
        "Independent construction advice on the French Riviera: feasibility before you buy, quote analysis, contractor selection and second opinions on existing plans.",
      h1: "Independent construction advisory on the Côte d'Azur",
      lead:
        "Some of the most expensive mistakes are made before works start. I give you an independent, practical opinion before you buy a property, sign a quote or commit to a contractor.",
      sections: [
        {
          h: "When to ask for advice",
          list: [
            "Before buying: what it will really take to renovate or extend this property, and roughly what it will cost.",
            "Before signing: are these quotes complete, comparable and fairly priced? What's missing?",
            "Choosing a contractor: who is suited to this job, and do they hold the right insurance?",
            "Second opinion: you already have plans or a project underway and want an experienced eye on them.",
          ],
        },
        {
          h: "What you get",
          p: [
            "A site visit where needed, a review of the documents you have — plans, quotes, contracts, reports — and a clear written summary in English or French: what's solid, what's risky, what I'd change and what to ask the people involved.",
            "The advice is independent. I take no commission from contractors or suppliers, so the only interest I represent is yours.",
          ],
        },
        {
          h: "Checking a French contractor",
          p: [
            "A few basic checks go a long way: a registered company (SIRET number), a current décennale insurance certificate that covers the trade being quoted, and quotes that detail quantities and materials rather than lump sums. I look at these as a matter of routine, together with the realism of prices and timelines.",
          ],
        },
      ],
      faq: [
        {
          q: "Is advisory a one-off service?",
          a: "It can be. Many clients ask for a single review — a property before purchase, or a set of quotes. If you then want me to manage the project, the work already done carries over.",
        },
        {
          q: "Can you look at quotes written in French?",
          a: "Yes, that's a large part of it. I explain what each line covers, what's missing and how quotes compare, in English.",
        },
        {
          q: "Do you visit the property?",
          a: "When it's useful, yes. Some reviews can be done from documents and photos; for a purchase or a renovation estimate, a visit is usually worth it.",
        },
      ],
    },

    "site-monitoring": {
      name: "Site Monitoring & Quality Control",
      teaser: "Weekly visits and photo reports, so you know what's really happening on site.",
      metaTitle: "Construction Site Monitoring French Riviera | Plan B Concept",
      metaDescription:
        "Regular site visits with detailed photo reports for villa works on the Côte d'Azur. Progress, quality and schedule checked, issues flagged early. English & French.",
      h1: "Site monitoring and quality control on the Riviera",
      lead:
        "If you're not on site, you depend on what you're told. I visit regularly, check the work against what was agreed, and send you a clear report with photos, so you know where your project really stands.",
      sections: [
        {
          h: "What each visit covers",
          list: [
            "Progress against the schedule, trade by trade.",
            "Quality of the work against the plans, the quotes and the specifications.",
            "Materials and finishes delivered and installed as agreed.",
            "Site organisation, safety and cleanliness.",
            "Points to raise with the contractors, and follow-up of points raised before.",
          ],
        },
        {
          h: "The weekly report",
          p: [
            "After each visit you receive a short report: photos, what was done, what comes next, and anything that needs your decision. It's written to be read in five minutes on a phone, in English or French.",
            "Problems are flagged while they're still small. A wall in the wrong place is easy to fix the day it goes up, and expensive once it's plastered and painted.",
          ],
        },
        {
          h: "On its own or as part of full management",
          p: [
            "Site monitoring is included when I manage your project. It can also be booked on its own — for example when you already have an architect or a contractor running the works and simply want independent eyes on site.",
          ],
        },
      ],
      faq: [
        {
          q: "How often do you visit?",
          a: "Weekly is the norm while works are active, more often at critical stages. We agree the rhythm at the start depending on the project.",
        },
        {
          q: "Will you deal with the contractors directly?",
          a: "Yes, if you want me to. I can simply report to you, or raise and follow up the issues with the contractors on your behalf.",
        },
        {
          q: "Can you monitor a project run by another firm?",
          a: "Yes. Independent monitoring alongside an architect or a general contractor is a common request.",
        },
      ],
    },

    "bilingual-liaison": {
      name: "Bilingual Client Liaison",
      teaser: "No language gap between you and the French trades, the architect and the mairie.",
      metaTitle: "English-Speaking Construction Liaison France | Plan B Concept",
      metaDescription:
        "Bilingual liaison between English-speaking owners and French architects, contractors and authorities: documents, contracts and site meetings, on the Côte d'Azur.",
      h1: "Bilingual liaison between you and the French trades",
      lead:
        "A building project is hard enough in your own language. I bridge the gap between English-speaking owners and the French architects, contractors and town halls they work with — accurately, and with the technical vocabulary that matters.",
      sections: [
        {
          h: "Where language causes problems",
          p: [
            "Quotes, contracts, permit documents and technical reports are written in French, often in dense technical language. Site meetings move fast. A misunderstood specification or a missed condition can cost weeks or thousands of euros — and machine translation rarely gets construction vocabulary right.",
          ],
        },
        {
          h: "What I handle",
          list: [
            "Explaining quotes, contracts and technical documents in English, and what they do and don't commit the contractor to.",
            "Correspondence with contractors, the architect and the mairie, in French.",
            "Interpreting at site meetings and critical decisions.",
            "Making sure your choices — finishes, layout, priorities — reach the trades exactly as you meant them.",
          ],
        },
        {
          h: "More than translation",
          p: [
            "After 30+ years on Riviera sites, I don't just translate the words; I explain what they mean in practice: what's standard, what's unusual and what you should push back on. That context is often worth more than the translation itself.",
          ],
        },
      ],
      faq: [
        {
          q: "Is this a certified translation service?",
          a: "No. If you need sworn translations for official purposes, I can point you to a certified translator. My role is to make sure you understand and are understood throughout the project.",
        },
        {
          q: "Can you join meetings remotely?",
          a: "Yes. I can join on site with the contractors while you take part by phone or video, and interpret both ways.",
        },
        {
          q: "Do you only work with English speakers?",
          a: "Mostly, yes — English and French are my working languages. The site itself is available in several languages for clients from other countries.",
        },
      ],
    },
  },

  areas: {
    "saint-tropez": {
      name: "Saint-Tropez",
      teaser: "Saint-Tropez, Ramatuelle, Gassin, Grimaud and the Gulf.",
      metaTitle: "Villa & Home Renovation Saint-Tropez | Plan B Concept",
      metaDescription:
        "Villa, home and apartment renovation in Saint-Tropez, Ramatuelle, Gassin and Grimaud, managed for you by an independent, bilingual owner's representative.",
      h1: "Villa and home renovation in Saint-Tropez and the Gulf",
      lead:
        "I'm based in the Var, and the Saint-Tropez peninsula is home ground. I manage villa renovations and new builds for owners in Saint-Tropez, Ramatuelle, Gassin, Grimaud and around the Gulf, especially those who live abroad for most of the year.",
      sections: [
        {
          h: "Villas, houses and apartments around the Gulf",
          p: [
            "I manage full renovations, interior refits, extensions and new houses, from the old town of Saint-Tropez to the hills of Ramatuelle, Gassin and Grimaud. An apartment in the centre is mostly a question of access, neighbours and co-ownership rules. A villa on the peninsula brings in planning, the garden and the pool.",
            "I'm not a building company. I represent you: I help you choose the contractors, compare their quotes and coordinate them on site, whether you are renovating a home or building one.",
          ],
        },
        {
          h: "Working around the season",
          p: [
            "Around the Gulf of Saint-Tropez the calendar shapes every project. Many communes restrict noisy building works in summer, access and parking get harder from spring onwards, and the best contractors are booked well in advance. Planning a renovation here means fixing the schedule early and working backwards from the dates that matter to you.",
          ],
        },
        {
          h: "Planning rules on the peninsula",
          p: [
            "Much of the coastline is covered by the loi Littoral and by protected sites, and each commune has its own local plan (PLU). Exterior changes, extensions and pools often need careful preparation of the permit file with the architect. I make sure these questions are answered before you commit to a design or a budget.",
          ],
        },
        {
          h: "Local presence, for owners who are far away",
          p: [
            "Many villas around the Gulf are second homes. While you're away, I'm on site every week, sending photo reports and bringing you the decisions that need you — so the house is ready when you arrive, not still a building site.",
          ],
        },
      ],
      communes: ["Saint-Tropez", "Ramatuelle", "Gassin", "Grimaud", "Cogolin", "Sainte-Maxime", "Saint-Raphaël", "Fréjus"],
    },

    cannes: {
      name: "Cannes",
      teaser: "Cannes, Le Cannet, Mandelieu-la-Napoule and Théoule-sur-Mer.",
      metaTitle: "Villa, Home & Apartment Renovation Cannes | Plan B Concept",
      metaDescription:
        "Home renovation in Cannes, Le Cannet, Mandelieu and Théoule: villas, houses and apartments, managed by an independent owner's representative in English or French.",
      h1: "Villa, home and apartment renovation in Cannes",
      lead:
        "From apartments on the Croisette to villas in the hills above the bay, I manage renovations and builds in and around Cannes for owners who want their project run properly, in English or French.",
      sections: [
        {
          h: "Renovating or building a home in Cannes",
          p: [
            "I manage apartment refurbishments, house and villa renovations, extensions and house construction in Cannes, Le Cannet, Mandelieu and Théoule. I'm independent of the builders: I compare their quotes line by line, check their insurance and follow their work on your behalf.",
          ],
        },
        {
          h: "Villas and apartments",
          p: [
            "Cannes mixes very different projects: hillside villas with gardens and pools, and apartments in residences where the works must respect the building's rules, the managing agent (syndic) and the neighbours. Each needs a different approach to access, scheduling and approvals, and I plan for them from the start.",
          ],
        },
        {
          h: "Approvals and constraints",
          p: [
            "Exterior changes depend on the local plan (PLU) and, in some areas, on protected-site rules. In apartment buildings, work on common parts or structure needs the agreement of the co-owners. Getting these approvals in the right order avoids works being stopped halfway.",
          ],
        },
        {
          h: "Close to the airport, close to the site",
          p: [
            "Cannes is easy to reach for overseas owners via Nice airport, but most clients still prefer not to fly in for every decision. I'm on site weekly and keep you informed with photo reports and calls.",
          ],
        },
      ],
      communes: ["Cannes", "Le Cannet", "Mandelieu-la-Napoule", "Théoule-sur-Mer"],
    },

    antibes: {
      name: "Antibes & Cap d'Antibes",
      teaser: "Antibes, Juan-les-Pins, Cap d'Antibes, Biot and Vallauris.",
      metaTitle: "Home & Villa Renovation Antibes, Cap d'Antibes | Plan B Concept",
      metaDescription:
        "Home and villa renovation, extensions and house construction in Antibes, Cap d'Antibes, Juan-les-Pins and Biot, managed by a bilingual owner's representative.",
      h1: "Villa renovation and house construction in Antibes and Cap d'Antibes",
      lead:
        "I manage renovations and new builds across Antibes, from the villas of the Cap to properties in Juan-les-Pins and the hills of Biot, acting for owners who need a reliable person on site.",
      sections: [
        {
          h: "Home renovation, extension or new house",
          p: [
            "In Antibes I manage three kinds of project: renovating a villa, house or apartment; extending an existing home; and building a new house. In each case I start with the same questions — what the local plan (PLU) allows, what the property's condition really is and what budget is realistic — before any contractor is chosen.",
            "I don't build myself and I don't sell building work. I represent you with the architect and the contractors, from the first quotes to handover.",
          ],
        },
        {
          h: "Projects on the Cap",
          p: [
            "Cap d'Antibes has some of the Riviera's most sought-after properties, often on large plots close to the sea. Projects here frequently involve the house, the pool, the landscaping and the outbuildings at once, and the coastal and planning rules need to be part of the design from day one.",
          ],
        },
        {
          h: "Keeping a large project coordinated",
          p: [
            "The more trades a project involves, the more coordination matters: structure, pool builder, landscaper, joiner, electrician, home automation. I keep them working in the right order, check the quality at each stage and make sure the whole comes together on time.",
          ],
        },
        {
          h: "Reporting you can rely on",
          p: [
            "Each week you receive a photo report with what was done, what's next and the decisions that need you, in English or French.",
          ],
        },
      ],
      communes: ["Antibes", "Juan-les-Pins", "Cap d'Antibes", "Biot", "Vallauris", "Golfe-Juan"],
    },

    nice: {
      name: "Nice & the eastern Riviera",
      teaser: "Nice, Villefranche, Cap Ferrat, Beaulieu, Èze and Menton.",
      metaTitle: "Villa & Apartment Renovation Nice, Cap Ferrat | Plan B Concept",
      metaDescription:
        "Villa, home and apartment renovation in Nice, Villefranche, Saint-Jean-Cap-Ferrat, Beaulieu, Èze and Menton, managed for you in English and French.",
      h1: "Villa and apartment renovation in Nice and on Cap Ferrat",
      lead:
        "From apartments in central Nice to villas on Cap Ferrat and the hillsides above Èze and Villefranche, I manage home renovations for owners across the eastern Riviera.",
      sections: [
        {
          h: "Which projects I manage",
          p: [
            "Refurbishing an apartment in Nice, renovating a villa on Cap Ferrat, coordinating the trades on a house in Villefranche or Èze: I act for the owner, alongside the architect when the project needs one. I prepare the scope, compare the contractors' quotes, coordinate the trades and check the work until handover.",
          ],
        },
        {
          h: "City apartments and hillside villas",
          p: [
            "In Nice, many projects are apartment renovations in older buildings, where access, working hours, the syndic and the neighbours shape the schedule. Further east, steep plots and narrow access roads make logistics a project in themselves. I plan for both from the first visit.",
          ],
        },
        {
          h: "Heritage and coastal rules",
          p: [
            "Parts of Nice and of the villages along the coast are protected, and exterior changes may need the approval of the Architecte des Bâtiments de France. Coastal plots are also subject to the loi Littoral. I make sure these questions are settled with the architect before the budget is fixed.",
          ],
        },
        {
          h: "Ideal for owners abroad",
          p: [
            "With Nice airport a short drive away, the eastern Riviera is popular with owners based in the UK, Northern Europe and beyond. I'm their person on site between visits.",
          ],
        },
      ],
      communes: ["Nice", "Villefranche-sur-Mer", "Saint-Jean-Cap-Ferrat", "Beaulieu-sur-Mer", "Èze", "Menton"],
    },

    mougins: {
      name: "Mougins, Valbonne & Grasse",
      teaser: "The hills behind Cannes: Mougins, Valbonne, Grasse and Mouans-Sartoux.",
      metaTitle: "Home & Villa Renovation Mougins, Valbonne | Plan B Concept",
      metaDescription:
        "House construction, home and villa renovation and extensions in Mougins, Valbonne, Grasse, Opio and Mouans-Sartoux. Independent, bilingual project management.",
      h1: "Villa renovation and house construction in Mougins, Valbonne and Grasse",
      lead:
        "In the hills behind Cannes, I manage renovations of villas, mas and bastides, and new builds on larger plots, for owners in Mougins, Valbonne, Grasse and the surrounding villages.",
      sections: [
        {
          h: "Building, extending or renovating a house",
          p: [
            "For house construction in Mougins or Valbonne, I start with the plot: what the local plan (PLU) allows, access, slope, soil and services. For a home renovation or an extension, I start with the condition of the existing house and how the new part will connect to it.",
            "I'm not a house builder. I represent you, put the team together and coordinate the architect, the engineers and the contractors, with quotes you can compare like for like.",
          ],
        },
        {
          h: "Larger plots, different projects",
          p: [
            "Inland, projects often involve more land: renovating an old stone house, extending it, adding a pool, outbuildings or landscaping, or building new. Older Provençal properties need a careful approach to their structure and materials, and a realistic allowance for what will be found once works begin.",
          ],
        },
        {
          h: "Planning and practicalities",
          p: [
            "Each commune has its own local plan (PLU), and some areas are subject to fire-risk or landscape rules that affect what can be built and how. Water, drainage and access are worth checking early on rural plots. I make sure these are answered before you commit.",
          ],
        },
        {
          h: "One person accountable",
          p: [
            "Whether it's a full renovation or a new villa, I coordinate the architect, engineers and trades, visit weekly and keep you informed with photo reports, in English or French.",
          ],
        },
      ],
      communes: ["Mougins", "Valbonne", "Grasse", "Mouans-Sartoux", "Opio", "Châteauneuf-Grasse"],
    },

    monaco: {
      name: "Monaco",
      teaser: "Monaco and the neighbouring French communes.",
      metaTitle: "Renovation Project Management Monaco | Plan B Concept",
      metaDescription:
        "Owner's representative for apartment and villa renovations in Monaco, Beausoleil, Cap-d'Ail and Roquebrune-Cap-Martin. Bilingual project management, EN/FR.",
      h1: "Renovation project management in Monaco",
      lead:
        "I represent owners renovating apartments and villas in Monaco and the neighbouring French communes, where space is tight, rules are strict and every week of works counts.",
      sections: [
        {
          h: "A different set of rules",
          p: [
            "Monaco is a separate state with its own planning rules, approval procedures and site regulations, which differ from those in France. Working hours, noise, deliveries and the protection of neighbours are closely regulated, and in residential buildings the co-owners' rules apply as well. Projects need to be prepared accordingly.",
          ],
        },
        {
          h: "Logistics as part of the plan",
          p: [
            "With very little space and dense buildings, getting materials and trades on site is part of the project itself. Sequencing the work, booking deliveries and keeping neighbours informed is what keeps a Monaco renovation moving.",
          ],
        },
        {
          h: "Monaco and the French side",
          p: [
            "I also cover the French communes around the Principality — Beausoleil, Cap-d'Ail and Roquebrune-Cap-Martin — where French rules apply. Weekly visits and photo reports keep you informed wherever you are.",
          ],
        },
      ],
      communes: ["Monaco", "Beausoleil", "Cap-d'Ail", "Roquebrune-Cap-Martin"],
    },
  },
};

export default en;
