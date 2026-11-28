import type { GuidesCopy } from "./types";

// PROPOSED COPY — awaiting validation before going live.
const en: GuidesCopy = {
  ui: {
    home: "Home",
    guides: "Guides",
    eyebrow: "Guide for owners",
    hubTitle: "Guides for property owners on the Riviera",
    hubLead:
      "Practical explanations of how building and renovation work in France — written for owners who don't live here full time, from 30+ years on Riviera sites.",
    hubMetaTitle: "Guides for Owners on the French Riviera | Plan B Concept",
    hubMetaDescription:
      "Practical guides for foreign owners: French planning permission, checking a builder, who does what on a project, and managing a renovation from abroad.",
    updated: "Last updated 28 November 2026",
    disclaimer:
      "This guide gives general information on the rules that apply across France; your commune's local plan (PLU) or your own situation may change the answer. It is not legal advice.",
    faqTitle: "Quick answers",
    relatedServices: "How I can help",
    otherGuides: "Other guides",
    cta: "Ask me about your project",
  },

  guides: {
    "renovating-in-france": {
      name: "Renovating in France from abroad",
      teaser: "The steps, the surprises and how to keep control of a renovation you can't visit every week.",
      metaTitle: "Renovating a Property in France as a Foreign Owner | Guide",
      metaDescription:
        "How renovation works in France for owners living abroad: before you buy, permits, choosing builders, insurance, VAT, the summer season and managing remotely.",
      h1: "Renovating a property in France as a foreign owner",
      lead:
        "Buying on the Riviera is the easy part. Renovating from another country — in another language, under another set of rules — is where most owners need help. Here is how it works, step by step, and where projects usually go wrong.",
      sections: [
        {
          h: "1. Before you buy: know what the renovation involves",
          p: [
            "The best time to understand a renovation is before you sign. The seller must provide a set of technical diagnostics (energy performance, and depending on the age and location of the property, asbestos, lead, termites, electricity, gas and others). They tell you a lot, but they are not a building survey.",
            "If you plan significant works, have someone experienced look at the property with you: the structure, the roof, the networks, what the local plan (PLU) allows, and a realistic order of magnitude for the budget. If the works depend on a permit — an extension or a pool, for example — you can ask the notaire to include a condition in the preliminary contract (compromis) making the purchase subject to obtaining it.",
          ],
        },
        {
          h: "2. Permits come first",
          p: [
            "Many works need an authorisation from the mairie before they start: a déclaration préalable for smaller changes, a permis de construire for larger ones. Expect one to three months of processing depending on the case, plus the period during which neighbours can contest a permit. Starting without the right authorisation exposes you to having the works stopped — and to problems when you sell.",
          ],
        },
        {
          h: "3. The French way of building",
          p: [
            "In France, renovations are usually split into separate trades (lots) — mason, plumber, electrician, joiner, painter — each with its own quote and contract, rather than handed to one main contractor. That gives flexibility on price and choice, but someone has to coordinate the sequence, the interfaces between trades and the schedule. If nobody does, the owner ends up doing it, often from abroad.",
            "Quotes (devis) are detailed and binding once signed. Read them carefully: what isn't on the quote isn't included.",
          ],
        },
        {
          h: "4. Insurance and guarantees",
          list: [
            "Every builder must hold décennale insurance covering the trade they carry out: ask for the certificate before signing.",
            "After handover the law provides a one-year completion guarantee, a two-year guarantee on equipment and ten-year liability for serious defects.",
            "For works that affect the structure, the law also requires the owner to take out dommages-ouvrage insurance before works begin. Many private owners skip it; it is worth discussing, especially if you may sell within ten years.",
          ],
        },
        {
          h: "5. VAT and budget",
          p: [
            "Renovation of a home more than two years old is generally invoiced at a reduced VAT rate of 10% (5.5% for certain energy-saving works), while new construction and works that amount to rebuilding are charged at 20%. Check the rate on each quote. Keep a contingency in the budget: older Riviera houses often reveal surprises once walls and roofs are opened.",
          ],
        },
        {
          h: "6. Plan around the season",
          p: [
            "Several coastal communes restrict noisy building works in summer, and good contractors are booked months ahead. If you want the house ready for a given summer, the permit and the contractors need to be in place much earlier than most owners expect.",
          ],
        },
        {
          h: "7. Managing from a distance",
          p: [
            "Owners who live abroad need three things: someone on site regularly who works for them rather than for the contractors, clear written reports with photos, and decisions brought to them with options and costs before money is spent. That is what an owner's representative (maître d'ouvrage délégué) provides.",
          ],
        },
      ],
      faq: [
        {
          q: "Can I renovate a property in France without living there?",
          a: "Yes, and many owners do. The key is having someone you trust on site who represents you, reports regularly and keeps the contractors coordinated.",
        },
        {
          q: "Do I need an architect for a renovation in France?",
          a: "Not always. An architect is compulsory when a permit application concerns a total floor area above 150 m², and is useful whenever the design, the structure or a permit is involved. Purely interior works often don't need one.",
        },
        {
          q: "How long does a renovation take on the Riviera?",
          a: "It depends entirely on the scope. Allow time for the permit before works start, and plan the works around the summer season. A realistic schedule is drawn up once the property and the project are known.",
        },
      ],
      related: ["owners-representative", "villa-renovation", "construction-advisory"],
    },

    "planning-permission": {
      name: "French planning permission explained",
      teaser: "Déclaration préalable or permis de construire? What needs which, how long it takes, what comes after.",
      metaTitle: "French Planning Permission Explained: DP or Permis de Construire",
      metaDescription:
        "Which works need a déclaration préalable or a permis de construire in France, the usual thresholds, processing times, appeal period and what to do at the end.",
      h1: "French planning permission explained: déclaration préalable or permis de construire?",
      lead:
        "Before many works can start in France, the mairie has to authorise them. Which authorisation you need depends on what you build, how big it is and where the property is. Here are the general rules and how the process runs.",
      sections: [
        {
          h: "Three cases",
          list: [
            "No authorisation: most purely interior works that don't change the exterior or the use of the building, and very small constructions.",
            "Déclaration préalable (DP): smaller works and changes to the exterior — new windows or doors, a change of façade colour or roofing, a small extension, many swimming pools.",
            "Permis de construire (PC): new buildings and larger extensions, and works in some protected situations.",
          ],
        },
        {
          h: "The usual thresholds",
          p: [
            "Nationally, an extension creating between 5 and 20 m² of floor area or footprint generally needs a déclaration préalable; above 20 m², a permis de construire. In urban zones covered by a local plan (PLU), the DP threshold rises to 40 m² — unless the extension takes the house above 150 m² in total, in which case a permit is needed.",
            "For an uncovered swimming pool, roughly: under 10 m², no formality; from 10 to 100 m², a déclaration préalable; above 100 m², or with a cover more than 1.80 m high, a permis de construire.",
            "These are the general rules. The local plan can add requirements — materials, colours, heights, distances from boundaries — and protected areas have their own.",
          ],
        },
        {
          h: "Architect: when it's compulsory",
          p: [
            "For a private individual, using an architect is compulsory when the permit concerns a construction whose total floor area exceeds 150 m² after the works. Below that you can submit the file yourself, though for anything significant an architect or a qualified designer usually saves time.",
          ],
        },
        {
          h: "How long it takes",
          list: [
            "Déclaration préalable: generally one month from a complete file.",
            "Permis de construire for a house: generally two months.",
            "Add time when the property is in a protected area where the Architecte des Bâtiments de France must give an opinion, and if the mairie asks for missing documents (the clock restarts when the file is complete).",
          ],
        },
        {
          h: "After the permit is granted",
          p: [
            "The authorisation must be displayed on a panel visible from the street throughout the works. Neighbours and other third parties then have two months from the start of that display to contest it. Many owners — and their banks — wait for this period to pass before starting significant works.",
            "A permit is valid for three years and can be extended twice by one year. Works must start within that time and must not be interrupted for more than a year.",
          ],
        },
        {
          h: "At the end of the works",
          p: [
            "When the works are finished, you file a declaration of completion and conformity (DAACT) with the mairie. It closes the file — and you will need it when you sell.",
          ],
        },
        {
          h: "On the Riviera specifically",
          p: [
            "Coastal communes apply the loi Littoral, many areas are protected sites, and each commune's PLU has its own rules. Fire-risk zones inland can also restrict what is built. It pays to check what is possible before buying a property or committing to a design.",
          ],
        },
      ],
      faq: [
        {
          q: "Do I need permission to build a pool in France?",
          a: "Usually yes. As a rule, an uncovered pool of 10 to 100 m² needs a déclaration préalable and a larger or covered pool needs a permis de construire. Protected areas and the local plan can add conditions.",
        },
        {
          q: "Can works start as soon as the permit is granted?",
          a: "Legally yes, once it's displayed on site, but it can still be contested for two months. Many owners wait until that period has passed before committing to major works.",
        },
        {
          q: "What happens if I build without a permit?",
          a: "The mairie can order the works to stop, impose fines and in some cases demand the building be brought into line or demolished. Unauthorised works also cause problems when the property is sold.",
        },
      ],
      related: ["construction-advisory", "villa-renovation", "new-build"],
    },

    "checking-a-builder": {
      name: "How to check a French builder",
      teaser: "Company registration, décennale insurance, reading a quote and the warning signs to watch for.",
      metaTitle: "How to Check a French Builder Before You Sign | Guide",
      metaDescription:
        "Checks to make before hiring a builder in France: SIRET registration, décennale insurance certificate, a detailed quote, payment terms and the guarantees you get.",
      h1: "How to check a French builder before you sign",
      lead:
        "Most problems on a building site start with a contractor who wasn't the right fit — or wasn't properly covered. A few checks before you sign avoid most of them.",
      sections: [
        {
          h: "1. Is the company registered?",
          p: [
            "Every French company has a SIRET number, which should appear on its quote. You can look it up for free on the official business directory (annuaire-entreprises.data.gouv.fr): check that the company is active, how long it has existed and that its registered activity matches the work you're asking for.",
          ],
        },
        {
          h: "2. Is it insured for this work?",
          p: [
            "Builders must hold décennale insurance, which covers serious defects for ten years after handover. Ask for the certificate (attestation) for the current year and read it: it lists the activities covered. A roofer insured only for painting is not covered for your roof. The insurer and the policy should also be mentioned on the quote and the invoice.",
          ],
        },
        {
          h: "3. Is the quote detailed?",
          list: [
            "Quantities, materials, brands or references, and unit prices — not just a lump sum per room.",
            "What is excluded, and who handles preparation, protection, waste removal and cleaning.",
            "A start date, a duration and the validity period of the quote.",
            "The VAT rate applied, and the payment schedule.",
          ],
        },
        {
          h: "4. Compare like with like",
          p: [
            "Two quotes for 'the same' job are rarely the same: one may include the scaffolding, the waste removal or the preparation work and the other not. Put them side by side line by line before comparing totals. The cheapest quote is often the one that has left the most out.",
          ],
        },
        {
          h: "5. Payment terms",
          p: [
            "A deposit at signing is normal; a large share of the total before any work has been done is a warning sign. Payments should follow the progress of the works. The contract can also provide for a retention of up to 5% of the price, held for a year after handover to guarantee that any reserves are put right.",
          ],
        },
        {
          h: "6. Ask to see their work",
          p: [
            "References from recent clients and a visit to a finished project — or a site in progress — tell you more than any brochure. Ask how many sites they run at once and who will actually be on yours.",
          ],
        },
        {
          h: "The guarantees you get",
          list: [
            "Garantie de parfait achèvement: one year after handover, the builder must fix the defects noted at handover or reported during the year.",
            "Garantie biennale: two years on equipment that can be removed without damaging the building.",
            "Garantie décennale: ten years for defects that affect the solidity of the building or make it unfit for use.",
          ],
        },
      ],
      faq: [
        {
          q: "How do I check a French company's SIRET number?",
          a: "Search the name or number on the official directory annuaire-entreprises.data.gouv.fr. It shows whether the company is active, its creation date and its registered activity.",
        },
        {
          q: "What is a décennale insurance certificate?",
          a: "Proof that the builder holds the compulsory ten-year liability insurance. Check the year of validity and that the activities listed match the work on your quote.",
        },
        {
          q: "How much deposit should I pay a French builder?",
          a: "There is no single rule, but payments should follow the progress of the works. Be wary of being asked for a large part of the total before anything has been done.",
        },
      ],
      related: ["construction-advisory", "site-monitoring", "owners-representative"],
    },

    "who-does-what": {
      name: "Architect, maître d'œuvre or owner's representative?",
      teaser: "The roles on a French building project, who works for whom, and which ones you actually need.",
      metaTitle: "Architect, Maître d'Œuvre or Owner's Representative in France?",
      metaDescription:
        "Who does what on a French building project: the architect, the maître d'œuvre, contractors and the owner's representative (AMO / maître d'ouvrage délégué).",
      h1: "Architect, maître d'œuvre or owner's representative: who does what?",
      lead:
        "French building projects use roles and titles that don't map neatly onto those in other countries. Knowing who designs, who builds and who represents you avoids paying twice — or finding that nobody is looking after your interests.",
      sections: [
        {
          h: "You: the maître d'ouvrage",
          p: [
            "In French, the owner who commissions and pays for the works is the maître d'ouvrage. You take the decisions, sign the contracts and carry the legal obligations of the owner — including the permit and, for structural works, the dommages-ouvrage insurance.",
          ],
        },
        {
          h: "The architect",
          p: [
            "The architect designs the project, prepares the permit application and, depending on the mission you give them, prepares the tender documents and supervises the works technically. An architect is compulsory for private individuals when the permit concerns a total floor area above 150 m².",
          ],
        },
        {
          h: "The maître d'œuvre",
          p: [
            "Maître d'œuvre is the general name for whoever designs and/or directs the works on the owner's behalf: an architect, an engineering firm or an independent works manager. Their job is to make the works happen according to the design — planning the trades, running site meetings, checking the work and organising handover.",
          ],
        },
        {
          h: "The contractors",
          p: [
            "The trades (entreprises) carry out the works, usually under separate contracts per trade. A general contractor (entreprise générale) can take on everything under one contract, often at a higher price. Some builders of new houses work under a specific contract (CCMI) that includes design and construction.",
          ],
        },
        {
          h: "The owner's representative",
          p: [
            "The owner's representative works for you and only for you. Depending on how much you delegate, the role ranges from advice and assistance (assistance à maîtrise d'ouvrage, AMO) to acting in your name throughout the project (maître d'ouvrage délégué). They help you choose the team, check quotes and contracts, follow the budget and the schedule, and make sure decisions are taken with full information.",
            "The difference with the maître d'œuvre matters when interests diverge: the maître d'œuvre is responsible for the works themselves, while the owner's representative defends the owner's position — on cost, quality and time.",
          ],
        },
        {
          h: "Which ones do you need?",
          list: [
            "A small interior renovation: competent contractors, and someone to check quotes and coordinate if you're abroad.",
            "A significant renovation with exterior changes: an architect or designer for the permit and the design, coordinated trades, and an owner's representative if you can't be on site.",
            "A new villa: an architect, engineers, the contractors — and, for owners who live abroad, an owner's representative to hold it all together on their behalf.",
          ],
        },
      ],
      faq: [
        {
          q: "What is the difference between a maître d'œuvre and a maître d'ouvrage?",
          a: "The maître d'ouvrage is the owner who commissions the works. The maître d'œuvre is the professional who designs and/or directs the works for them.",
        },
        {
          q: "What does AMO mean in French construction?",
          a: "Assistance à maîtrise d'ouvrage: an independent adviser who assists the owner in choosing the team, checking quotes and following the project, without taking the place of the architect or the contractors.",
        },
        {
          q: "Is an owner's representative the same as a project manager?",
          a: "In English the terms overlap. In France, the owner's representative sits on the owner's side, while project management of the works themselves (maîtrise d'œuvre) is a separate role, usually the architect's.",
        },
      ],
      related: ["owners-representative", "bilingual-liaison", "construction-advisory"],
    },
  },
};

export default en;
