import type { PagesCopy } from "./types";

// VORGESCHLAGENE TEXTE — Validierung (idealerweise durch einen deutschen Muttersprachler) vor der Veröffentlichung.
const de: PagesCopy = {
  ui: {
    home: "Start",
    services: "Leistungen",
    areas: "Regionen",
    serviceEyebrow: "Leistung — Côte d'Azur",
    areaEyebrow: "Wo ich arbeite",
    cta: "Erzählen Sie mir von Ihrem Projekt",
    faqTitle: "Häufige Fragen",
    otherServices: "Weitere Leistungen",
    servicesInArea: "Meine Leistungen — {{area}}",
    areasTitle: "Wo ich arbeite",
    otherAreas: "Weitere Regionen",
    communesTitle: "Abgedeckte Gemeinden",
    learnMore: "Mehr erfahren",
    guidesTitle: "Bevor Sie beginnen",
    guidesName: "Ratgeber für Eigentümer",
    guidesTeaser: "Französische Baugenehmigungen, Handwerker prüfen, wer was am Bau macht, und Renovieren aus dem Ausland.",
  },

  services: {
    "owners-representative": {
      name: "Bauherrenvertretung",
      teaser: "Ihre Interessen vertreten — auf der Baustelle und in jeder Besprechung, während Sie nicht vor Ort sind.",
      metaTitle: "Bauherrenvertretung an der Côte d'Azur | Plan B Concept",
      metaDescription:
        "Unabhängige Bauherrenvertretung für Villenprojekte an der Côte d'Azur: Ich steuere Architekten, Unternehmen und Genehmigungen in Ihrem Auftrag.",
      h1: "Bauherrenvertretung an der französischen Riviera",
      lead:
        "Wenn Sie nicht jede Woche auf der Baustelle sein können, muss jemand anderes dort sein — auf Ihrer Seite. Ich vertrete Sie während Ihrer Renovierung oder Ihres Neubaus im Var und in den Alpes-Maritimes, steuere Architekt, Unternehmen und Formalitäten und halte Sie klar auf dem Laufenden.",
      sections: [
        {
          h: "Was ein Bauherrenvertreter tut",
          p: [
            "Auf Französisch heißt diese Rolle maître d'ouvrage délégué. Der Architekt plant, die Unternehmen bauen, und ich vertrete Sie — den Bauherrn. Ich sitze in jeder Besprechung auf Ihrer Seite des Tisches, prüfe, dass gebaut wird, was vereinbart wurde, und sorge dafür, dass Entscheidungen rechtzeitig und auf Basis klarer Informationen fallen.",
            "Die meisten meiner Kunden leben außerhalb Frankreichs oder teilen ihre Zeit zwischen der Riviera und ihrem Zuhause. Ich arbeite auf Englisch und Französisch.",
          ],
        },
        {
          h: "Was ich übernehme",
          list: [
            "Das Projektteam zusammenstellen: Auswahl von Architekt, Fachplanern und Unternehmen sowie Prüfung ihrer Angebote.",
            "Verträge und Leistungsumfang: vergleichbare Angebote, ohne dass Wesentliches fehlt.",
            "Genehmigungen: Begleitung des permis de construire oder der déclaration préalable mit dem Architekten und der Gemeinde.",
            "Wöchentliche Baustellenbesuche mit Fotoberichten.",
            "Budget- und Terminkontrolle; Änderungen und Nachträge werden vor der Ausführung von Ihnen freigegeben.",
            "Abnahme: Mängelbeseitigung und Übergabe der Unterlagen, die Sie danach brauchen (Versicherungen, Garantien, Bestandsunterlagen).",
          ],
        },
        {
          h: "Warum das an der Riviera entscheidend ist",
          p: [
            "Bauen in Frankreich folgt eigenen Regeln und einem eigenen Rhythmus. Die Gewerke werden meist einzeln beauftragt statt über einen Generalunternehmer, Genehmigungen können Monate dauern, und viele Küstengemeinden schränken laute Arbeiten in der Hochsaison ein. Kleine Missverständnisse — eine Oberfläche, eine Menge, ein Termin — summieren sich schnell, wenn der Eigentümer tausend Kilometer entfernt ist.",
            "Nach über 30 Jahren Zusammenarbeit mit Handwerkern, Lieferanten und Rathäusern an der Riviera weiß ich, wie Projekte hier tatsächlich laufen — und wo sie typischerweise aus dem Ruder geraten.",
          ],
        },
        {
          h: "Unabhängig und auf Bauherrenseite",
          p: [
            "Ich werde von Ihnen bezahlt, und nur von Ihnen. Keine Provisionen von Unternehmen oder Lieferanten — meine Empfehlungen hängen nie davon ab, wer den Auftrag bekommt. Jedes Projekt begleite ich persönlich.",
          ],
        },
      ],
      faq: [
        {
          q: "Brauche ich trotzdem einen Architekten?",
          a: "Ja. Der Architekt plant das Projekt und übernimmt je nach Auftrag die technische Bauleitung. Ich vertrete Sie als Bauherrn. Beide Rollen ergänzen sich; ich arbeite mit Ihrem Architekten zusammen oder helfe Ihnen bei der Auswahl.",
        },
        {
          q: "Wie werden Sie bezahlt?",
          a: "Entweder als Prozentsatz des Projektvolumens oder als feste monatliche Pauschale, je nach Umfang und Dauer. Das Honorar wird nach einem ersten Gespräch transparent angeboten.",
        },
        {
          q: "Können Sie ein bereits begonnenes Projekt übernehmen?",
          a: "Ja. Oft werde ich hinzugezogen, wenn die Kommunikation mit den Unternehmen abgerissen ist oder Qualitätsprobleme auftreten. Eine unabhängige Prüfung lässt sich meist innerhalb einer Woche organisieren.",
        },
      ],
    },

    "villa-renovation": {
      name: "Villa-Renovierung",
      teaser: "Von der ersten Besichtigung bis zum letzten Mangel — eine verantwortliche Person für Ihre Renovierung.",
      metaTitle: "Villa-Renovierung an der Côte d'Azur steuern | Plan B Concept",
      metaDescription:
        "Steuerung von Villa-Renovierungen in Saint-Tropez, Cannes, Nizza und an der ganzen Riviera: Umfang, Genehmigungen, Gewerke, Budget und Abnahme.",
      h1: "Steuerung von Villa-Renovierungen an der Côte d'Azur",
      lead:
        "Eine Villa an der Riviera zu renovieren heißt, ein Dutzend Gewerke, französisches Baurecht und ein Budget zu koordinieren, das jede Woche im Blick bleiben muss. Ich steuere die gesamte Renovierung für Sie — von der ersten Besichtigung bis zur Übergabe.",
      sections: [
        {
          h: "Von der ersten Besichtigung bis zur Übergabe",
          list: [
            "Bestandsaufnahme: Ich besichtige die Immobilie mit Ihnen (oder für Sie) und bewerte Zustand, Rahmenbedingungen und ein realistisches Budget.",
            "Team und Angebote: Architekt falls nötig, dann Unternehmen je Gewerk, mit vergleichbaren Angeboten.",
            "Genehmigungen: ob eine déclaration préalable oder ein permis de construire nötig ist, und wie lange das voraussichtlich dauert.",
            "Planung der Reihenfolge der Gewerke, damit jedes kommt, wenn die Baustelle bereit ist.",
            "Bauausführung: wöchentliche Besuche, Fotoberichte, Entscheidungen mit klaren Optionen.",
            "Abnahme und Mängelbeseitigung, bis Sie die Schlüssel zurückhaben.",
          ],
        },
        {
          h: "Was Renovierungen an der Riviera besonders macht",
          p: [
            "Viele Villen sind älter, als sie aussehen, und das Öffnen von Wänden oder Dächern bringt oft Überraschungen. Manche liegen in Schutzgebieten, in denen der Architecte des Bâtiments de France Änderungen am Äußeren genehmigen muss; Küstengemeinden wenden die loi Littoral und ihren eigenen Bebauungsplan (PLU) an. Mehrere Gemeinden schränken laute Bauarbeiten im Sommer ein — die Termine unterscheiden sich von Ort zu Ort.",
            "Diese Rahmenbedingungen von Anfang an einzuplanen hält eine Renovierung im Zeitplan. Sie mittendrin zu entdecken, lässt sie ausufern.",
          ],
        },
        {
          h: "Budget und Qualität — jede Woche im Blick",
          p: [
            "Jede Änderung oder Zusatzleistung wird vor der Ausführung beziffert und von Ihnen freigegeben. Jede Woche erhalten Sie einen kurzen Bericht mit Fotos: was erledigt ist, was als Nächstes kommt und was eine Entscheidung braucht. Probleme werden früh gemeldet, solange sie noch günstig zu beheben sind.",
          ],
        },
      ],
      faq: [
        {
          q: "Muss ich während der Renovierung in Frankreich sein?",
          a: "Nein. Die meisten meiner Kunden verfolgen ihre Renovierung über die wöchentlichen Berichte und Telefonate aus dem Ausland und kommen zu wichtigen Momenten — etwa zur Auswahl der Oberflächen oder zur Abnahme.",
        },
        {
          q: "Braucht meine Renovierung eine Baugenehmigung?",
          a: "Das hängt von den Arbeiten ab. Innenarbeiten brauchen oft keine; Änderungen am Äußeren, neue Öffnungen, Anbauten oder ein Pool erfordern meist eine déclaration préalable oder einen permis de construire. Ich sage es Ihnen, sobald ich das Projekt kenne.",
        },
        {
          q: "Können Sie mit Unternehmen arbeiten, die ich schon ausgewählt habe?",
          a: "Ja. Ich prüfe zuerst ihre Angebote und Verträge und steuere sie dann wie jedes andere Unternehmen auf der Baustelle.",
        },
      ],
    },

    "new-build": {
      name: "Neubau",
      teaser: "Vom Spatenstich bis zur Schlüsselübergabe — Architekt, Fachplaner und alle Gewerke koordiniert.",
      metaTitle: "Projektsteuerung Neubau an der Côte d'Azur | Plan B Concept",
      metaDescription:
        "Projektsteuerung für neue Villen im Var und in den Alpes-Maritimes: Team, Baugenehmigung, Fachplaner, Gewerke, Budget und Termine bis zum Einzug.",
      h1: "Projektsteuerung für Neubauten an der französischen Riviera",
      lead:
        "Eine neue Villa an der Riviera zu bauen ist ein langes Projekt mit vielen Beteiligten. Ich steuere es in Ihrem Auftrag — vom Grundstück und der Genehmigung bis zu Ihrem Einzug.",
      sections: [
        {
          h: "Vor dem ersten Stein",
          list: [
            "Machbarkeit: was der Bebauungsplan (PLU) auf dem Grundstück erlaubt, Zufahrt, Hanglage, Baugrund und Anschlüsse.",
            "Das Team zusammenstellen: Architekt, Tragwerks- und Bodengutachter, dann die Unternehmen.",
            "Begleitung des permis de construire mit dem Architekten, einschließlich der Frist, in der Nachbarn ihn anfechten können.",
            "Versicherungen: Prüfung der Zehnjahres-Haftpflichtversicherung (décennale) der Unternehmen und Beratung zur gesetzlich vorgeschriebenen Bauleistungs-Schadensversicherung des Bauherrn (dommages-ouvrage).",
          ],
        },
        {
          h: "Während des Baus",
          p: [
            "Beim Neubau zählt die Reihenfolge der Gewerke mehr als alles andere: Erdarbeiten, Rohbau, Dach, Leitungen, Fenster und Türen, Ausbau, Außenanlagen. Ich koordiniere Architekt, Fachplaner und jedes Unternehmen, damit die Baustelle vorankommt, und prüfe die Arbeiten in jeder Phase anhand der Pläne und der Leistungsbeschreibung.",
            "Sie erhalten jede Woche einen Fotobericht und die Entscheidungen, die Sie treffen müssen. Budget und Termine werden laufend verfolgt, jede Änderung wird vor der Freigabe beziffert.",
          ],
        },
        {
          h: "Die Übergabe",
          p: [
            "Am Ende führe ich mit Ihnen die Abnahme durch, verfolge die Mängelbeseitigung und sorge dafür, dass Sie die Unterlagen erhalten, die Sie später brauchen: Garantien, Versicherungsnachweise und technische Informationen zum Haus.",
          ],
        },
      ],
      faq: [
        {
          q: "Wie lange dauert ein Villenneubau an der Riviera?",
          a: "Das hängt von Grundstück und Projekt ab. Rechnen Sie mit mehreren Monaten für Genehmigung und Anfechtungsfrist vor Baubeginn und danach meist deutlich über einem Jahr Bauzeit für eine Villa. Einen realistischen Zeitplan erstelle ich, sobald ich das Projekt kenne.",
        },
        {
          q: "Ersetzen Sie den Architekten?",
          a: "Nein. Der Architekt plant das Haus und reicht die Genehmigung ein; ich vertrete Sie und koordiniere alle Beteiligten, damit wie geplant und im Budget gebaut wird.",
        },
        {
          q: "Können Sie schon vor dem Grundstückskauf helfen?",
          a: "Ja. Eine Machbarkeitsprüfung, bevor Sie sich festlegen, gehört zum Nützlichsten, was ich anbiete — siehe Bauberatung.",
        },
      ],
    },

    "construction-advisory": {
      name: "Bauberatung",
      teaser: "Eine unabhängige Meinung, bevor Sie kaufen, unterschreiben oder ein Unternehmen beauftragen.",
      metaTitle: "Bauberatung und Angebotsprüfung an der Côte d'Azur | Plan B Concept",
      metaDescription:
        "Unabhängige Bauberatung an der Riviera: Machbarkeit vor dem Kauf, Prüfung französischer Angebote, Auswahl von Unternehmen und Zweitmeinungen zu Planungen.",
      h1: "Unabhängige Bauberatung an der Côte d'Azur",
      lead:
        "Manche der teuersten Fehler passieren, bevor die Arbeiten beginnen. Ich gebe Ihnen eine unabhängige, praxisnahe Einschätzung, bevor Sie eine Immobilie kaufen, ein Angebot unterschreiben oder ein Unternehmen beauftragen.",
      sections: [
        {
          h: "Wann sich Beratung lohnt",
          list: [
            "Vor dem Kauf: was eine Renovierung oder Erweiterung dieser Immobilie wirklich bedeutet und was sie ungefähr kostet.",
            "Vor der Unterschrift: Sind diese Angebote vollständig, vergleichbar und angemessen? Was fehlt?",
            "Bei der Auswahl eines Unternehmens: Wer passt zu diesem Auftrag, und ist richtig versichert?",
            "Als Zweitmeinung: Sie haben schon Pläne oder eine laufende Baustelle und möchten einen erfahrenen Blick darauf.",
          ],
        },
        {
          h: "Was Sie bekommen",
          p: [
            "Bei Bedarf eine Besichtigung, die Prüfung Ihrer Unterlagen — Pläne, Angebote, Verträge, Gutachten — und eine klare schriftliche Zusammenfassung auf Englisch oder Französisch: was solide ist, was riskant ist, was ich ändern würde und welche Fragen Sie den Beteiligten stellen sollten.",
            "Die Beratung ist unabhängig: keine Provisionen von Unternehmen oder Lieferanten — ich vertrete nur Ihre Interessen.",
          ],
        },
        {
          h: "Ein französisches Unternehmen prüfen",
          p: [
            "Einige einfache Prüfungen helfen viel: ein eingetragenes Unternehmen (SIRET-Nummer), eine gültige décennale-Versicherungsbescheinigung für das angebotene Gewerk und Angebote mit Mengen und Materialien statt Pauschalen. Ich prüfe das routinemäßig — zusammen mit der Plausibilität von Preisen und Terminen.",
          ],
        },
      ],
      faq: [
        {
          q: "Ist die Beratung eine einmalige Leistung?",
          a: "Das kann sie sein. Viele Kunden wünschen eine einzelne Prüfung — eine Immobilie vor dem Kauf oder eine Reihe von Angeboten. Wenn Sie mich danach mit der Steuerung beauftragen, baut die Arbeit darauf auf.",
        },
        {
          q: "Können Sie französische Angebote erklären?",
          a: "Ja, das ist ein großer Teil davon. Ich erkläre auf Englisch, was jede Position umfasst, was fehlt und wie sich die Angebote vergleichen.",
        },
        {
          q: "Besichtigen Sie die Immobilie?",
          a: "Wenn es sinnvoll ist, ja. Manche Prüfungen gehen anhand von Unterlagen und Fotos; vor einem Kauf oder für eine Renovierungsschätzung lohnt sich ein Besuch meistens.",
        },
      ],
    },

    "site-monitoring": {
      name: "Bauüberwachung",
      teaser: "Wöchentliche Besuche und Fotoberichte — damit Sie wissen, was auf der Baustelle wirklich passiert.",
      metaTitle: "Bauüberwachung an der Côte d'Azur | Plan B Concept",
      metaDescription:
        "Regelmäßige Baustellenbesuche mit ausführlichen Fotoberichten für Villenprojekte an der Riviera: Fortschritt, Qualität und Termine geprüft, Probleme früh gemeldet.",
      h1: "Bauüberwachung und Qualitätskontrolle an der Riviera",
      lead:
        "Wenn Sie nicht vor Ort sind, sind Sie auf das angewiesen, was man Ihnen erzählt. Ich besuche die Baustelle regelmäßig, prüfe die Arbeiten anhand des Vereinbarten und schicke Ihnen einen klaren Bericht mit Fotos.",
      sections: [
        {
          h: "Was jeder Besuch umfasst",
          list: [
            "Fortschritt im Vergleich zum Terminplan, Gewerk für Gewerk.",
            "Qualität der Arbeiten im Vergleich zu Plänen, Angeboten und Leistungsbeschreibung.",
            "Gelieferte und eingebaute Materialien und Oberflächen wie vereinbart.",
            "Organisation, Sicherheit und Sauberkeit der Baustelle.",
            "Punkte, die mit den Unternehmen zu klären sind, und Nachverfolgung früherer Punkte.",
          ],
        },
        {
          h: "Der Wochenbericht",
          p: [
            "Nach jedem Besuch erhalten Sie einen kurzen Bericht: Fotos, erledigte Arbeiten, nächste Schritte und anstehende Entscheidungen. Er ist in fünf Minuten auf dem Handy gelesen, auf Englisch oder Französisch.",
            "Probleme werden gemeldet, solange sie klein sind. Eine falsch gesetzte Wand ist am Tag ihres Baus leicht zu korrigieren — verputzt und gestrichen deutlich weniger.",
          ],
        },
        {
          h: "Einzeln oder als Teil der Gesamtsteuerung",
          p: [
            "Die Bauüberwachung ist enthalten, wenn ich Ihr Projekt steuere. Sie kann auch einzeln beauftragt werden — etwa wenn bereits ein Architekt oder Generalunternehmer die Arbeiten leitet und Sie einfach einen unabhängigen Blick auf die Baustelle möchten.",
          ],
        },
      ],
      faq: [
        {
          q: "Wie oft kommen Sie auf die Baustelle?",
          a: "Während der Arbeiten in der Regel wöchentlich, in kritischen Phasen öfter. Den Rhythmus legen wir zu Beginn je nach Projekt fest.",
        },
        {
          q: "Sprechen Sie direkt mit den Unternehmen?",
          a: "Ja, wenn Sie das möchten. Ich kann Ihnen nur berichten oder die Punkte in Ihrem Auftrag mit den Unternehmen klären und nachverfolgen.",
        },
        {
          q: "Können Sie eine Baustelle überwachen, die ein anderes Büro leitet?",
          a: "Ja. Unabhängige Überwachung neben einem Architekten oder Generalunternehmer ist eine häufige Anfrage.",
        },
      ],
    },

    "bilingual-liaison": {
      name: "Sprachliche Vermittlung",
      teaser: "Keine Sprachbarriere zwischen Ihnen, den französischen Handwerkern, dem Architekten und der Gemeinde.",
      metaTitle: "Vermittlung mit französischen Handwerkern | Plan B Concept",
      metaDescription:
        "Vermittlung zwischen internationalen Eigentümern und französischen Architekten, Unternehmen und Behörden: Dokumente, Verträge und Baustellentermine auf Englisch.",
      h1: "Vermittlung zwischen Ihnen und den französischen Gewerken",
      lead:
        "Ein Bauprojekt ist schon in der eigenen Sprache anspruchsvoll. Ich überbrücke die Lücke zwischen internationalen Eigentümern und den französischen Architekten, Unternehmen und Rathäusern — präzise und mit dem Fachvokabular, auf das es ankommt. Meine Arbeitssprachen sind Englisch und Französisch.",
      sections: [
        {
          h: "Wo Sprache zum Problem wird",
          p: [
            "Angebote, Verträge, Genehmigungsunterlagen und technische Berichte sind auf Französisch verfasst, oft in dichter Fachsprache. Baustellenbesprechungen sind schnell. Eine missverstandene Vorgabe oder eine übersehene Bedingung kann Wochen oder Tausende Euro kosten — und maschinelle Übersetzung trifft das Bauvokabular selten.",
          ],
        },
        {
          h: "Was ich übernehme",
          list: [
            "Angebote, Verträge und technische Unterlagen auf Englisch erklären — und was sie das Unternehmen verpflichten und was nicht.",
            "Die Korrespondenz mit Unternehmen, Architekt und Gemeinde auf Französisch.",
            "Dolmetschen bei Baustellenbesprechungen und wichtigen Entscheidungen.",
            "Sicherstellen, dass Ihre Entscheidungen — Oberflächen, Grundriss, Prioritäten — genau so bei den Gewerken ankommen, wie Sie sie gemeint haben.",
          ],
        },
        {
          h: "Mehr als Übersetzung",
          p: [
            "Nach über 30 Jahren auf Riviera-Baustellen übersetze ich nicht nur Worte, sondern erkläre, was sie in der Praxis bedeuten: was üblich ist, was ungewöhnlich ist und wo Sie nachhaken sollten. Dieser Kontext ist oft mehr wert als die Übersetzung selbst.",
          ],
        },
      ],
      faq: [
        {
          q: "Sprechen Sie Deutsch?",
          a: "Nein — meine Arbeitssprachen sind Englisch und Französisch. Mit deutschsprachigen Eigentümern arbeite ich auf Englisch.",
        },
        {
          q: "Ist das eine beglaubigte Übersetzung?",
          a: "Nein. Für amtliche Übersetzungen kann ich Ihnen einen beeidigten Übersetzer empfehlen. Meine Aufgabe ist, dass Sie während des Projekts verstehen und verstanden werden.",
        },
        {
          q: "Kann ich per Video an Besprechungen teilnehmen?",
          a: "Ja. Ich bin mit den Unternehmen vor Ort, während Sie per Telefon oder Video teilnehmen, und dolmetsche in beide Richtungen.",
        },
      ],
    },
  },

  areas: {
    "saint-tropez": {
      name: "Saint-Tropez",
      teaser: "Saint-Tropez, Ramatuelle, Gassin, Grimaud und der Golf.",
      metaTitle: "Villa-Renovierung in Saint-Tropez | Plan B Concept",
      metaDescription:
        "Bauherrenvertretung und Steuerung von Villa-Renovierungen in Saint-Tropez, Ramatuelle, Gassin, Grimaud und Sainte-Maxime. Ansässig im Var.",
      h1: "Projektsteuerung in Saint-Tropez und am Golf",
      lead:
        "Ich bin im Var ansässig, und die Halbinsel von Saint-Tropez ist mein Heimatgebiet. Ich steuere Villa-Renovierungen und Neubauten für Eigentümer in Saint-Tropez, Ramatuelle, Gassin, Grimaud und rund um den Golf — besonders für jene, die den größten Teil des Jahres im Ausland leben.",
      sections: [
        {
          h: "Mit der Saison planen",
          p: [
            "Rund um den Golf von Saint-Tropez bestimmt der Kalender jedes Projekt. Viele Gemeinden schränken laute Bauarbeiten im Sommer ein, Zufahrt und Parken werden ab dem Frühjahr schwieriger, und die besten Unternehmen sind lange im Voraus ausgebucht. Eine Renovierung hier zu planen heißt, den Zeitplan früh festzulegen — rückwärts von den Terminen, die Ihnen wichtig sind.",
          ],
        },
        {
          h: "Baurecht auf der Halbinsel",
          p: [
            "Ein großer Teil der Küste unterliegt der loi Littoral und Schutzgebieten, und jede Gemeinde hat ihren eigenen Bebauungsplan (PLU). Änderungen am Äußeren, Anbauten und Pools erfordern oft eine sorgfältige Vorbereitung des Genehmigungsantrags mit dem Architekten. Ich sorge dafür, dass diese Fragen geklärt sind, bevor Sie sich auf einen Entwurf oder ein Budget festlegen.",
          ],
        },
        {
          h: "Präsenz vor Ort für Eigentümer in der Ferne",
          p: [
            "Viele Villen am Golf sind Zweitwohnsitze. Während Sie weg sind, bin ich jede Woche auf der Baustelle, schicke Fotoberichte und lege Ihnen die Entscheidungen vor, die Sie treffen müssen — damit das Haus bei Ihrer Ankunft fertig ist.",
          ],
        },
      ],
      communes: ["Saint-Tropez", "Ramatuelle", "Gassin", "Grimaud", "Cogolin", "Sainte-Maxime", "Saint-Raphaël", "Fréjus"],
    },

    cannes: {
      name: "Cannes",
      teaser: "Cannes, Le Cannet, Mandelieu-la-Napoule und Théoule-sur-Mer.",
      metaTitle: "Villa- und Wohnungsrenovierung in Cannes | Plan B Concept",
      metaDescription:
        "Unabhängige Bauherrenvertretung für die Renovierung von Villen und Wohnungen in Cannes, Le Cannet, Mandelieu und Théoule. Projektsteuerung auf Englisch.",
      h1: "Projektsteuerung in Cannes",
      lead:
        "Von Wohnungen an der Croisette bis zu Villen in den Hügeln über der Bucht steuere ich Renovierungen und Neubauten in und um Cannes — für Eigentümer, die ihr Projekt in guten Händen wissen wollen.",
      sections: [
        {
          h: "Villen und Wohnungen",
          p: [
            "Cannes vereint sehr unterschiedliche Projekte: Hangvillen mit Garten und Pool und Wohnungen in Residenzen, in denen die Arbeiten die Hausordnung, die Hausverwaltung (syndic) und die Nachbarn respektieren müssen. Beides erfordert einen anderen Umgang mit Zugang, Terminplanung und Genehmigungen — das plane ich von Anfang an ein.",
          ],
        },
        {
          h: "Genehmigungen und Einschränkungen",
          p: [
            "Änderungen am Äußeren hängen vom Bebauungsplan (PLU) und in manchen Vierteln von Schutzvorschriften ab. In Wohnanlagen brauchen Arbeiten an Gemeinschaftsteilen oder am Tragwerk die Zustimmung der Miteigentümer. Diese Zustimmungen in der richtigen Reihenfolge einzuholen verhindert, dass Arbeiten mittendrin gestoppt werden.",
          ],
        },
        {
          h: "Nah am Flughafen, nah an der Baustelle",
          p: [
            "Cannes ist über den Flughafen Nizza gut erreichbar, doch die meisten Kunden möchten nicht für jede Entscheidung anreisen. Ich bin jede Woche vor Ort und halte Sie mit Fotoberichten und Telefonaten auf dem Laufenden.",
          ],
        },
      ],
      communes: ["Cannes", "Le Cannet", "Mandelieu-la-Napoule", "Théoule-sur-Mer"],
    },

    antibes: {
      name: "Antibes und Cap d'Antibes",
      teaser: "Antibes, Juan-les-Pins, Cap d'Antibes, Biot und Vallauris.",
      metaTitle: "Villa-Renovierung Antibes und Cap d'Antibes | Plan B Concept",
      metaDescription:
        "Steuerung von Villa-Renovierungen und Neubauten in Antibes, Cap d'Antibes, Juan-les-Pins und Biot. Unabhängige Bauherrenvertretung an der Riviera.",
      h1: "Projektsteuerung in Antibes und am Cap d'Antibes",
      lead:
        "Ich steuere Renovierungen und Neubauten in ganz Antibes — von den Villen am Cap bis zu Immobilien in Juan-les-Pins und den Hügeln von Biot — für Eigentümer, die eine verlässliche Person vor Ort brauchen.",
      sections: [
        {
          h: "Projekte am Cap",
          p: [
            "Das Cap d'Antibes zählt zu den begehrtesten Lagen der Riviera, oft mit großen Grundstücken nahe am Meer. Projekte umfassen hier häufig Haus, Pool, Außenanlagen und Nebengebäude zugleich, und Küsten- und Bauvorschriften müssen vom ersten Tag an Teil der Planung sein.",
          ],
        },
        {
          h: "Ein großes Projekt koordiniert halten",
          p: [
            "Je mehr Gewerke beteiligt sind, desto wichtiger ist die Koordination: Rohbau, Poolbauer, Gartenbau, Schreiner, Elektriker, Haustechnik. Ich sorge für die richtige Reihenfolge, prüfe die Qualität in jeder Phase und achte darauf, dass alles rechtzeitig zusammenkommt.",
          ],
        },
        {
          h: "Berichte, auf die Sie sich verlassen können",
          p: [
            "Jede Woche erhalten Sie einen Fotobericht: erledigte Arbeiten, nächste Schritte und anstehende Entscheidungen, auf Englisch oder Französisch.",
          ],
        },
      ],
      communes: ["Antibes", "Juan-les-Pins", "Cap d'Antibes", "Biot", "Vallauris", "Golfe-Juan"],
    },

    nice: {
      name: "Nizza und die östliche Riviera",
      teaser: "Nizza, Villefranche, Cap Ferrat, Beaulieu, Èze und Menton.",
      metaTitle: "Renovierung steuern in Nizza und am Cap Ferrat | Plan B Concept",
      metaDescription:
        "Bauherrenvertretung für Renovierungen in Nizza, Villefranche-sur-Mer, Saint-Jean-Cap-Ferrat, Beaulieu, Èze und Menton an der französischen Riviera.",
      h1: "Projektsteuerung in Nizza und an der östlichen Riviera",
      lead:
        "Von Wohnungen im Zentrum von Nizza bis zu Villen am Cap Ferrat und an den Hängen über Èze und Villefranche steuere ich Renovierungen für Eigentümer an der gesamten östlichen Riviera.",
      sections: [
        {
          h: "Stadtwohnungen und Hangvillen",
          p: [
            "In Nizza sind viele Projekte Wohnungsrenovierungen in älteren Gebäuden, wo Zugang, Arbeitszeiten, Hausverwaltung und Nachbarn den Ablauf bestimmen. Weiter östlich machen steile Grundstücke und enge Zufahrten die Logistik zu einem eigenen Projekt. Beides plane ich ab der ersten Besichtigung ein.",
          ],
        },
        {
          h: "Denkmal- und Küstenschutz",
          p: [
            "Teile von Nizza und der Dörfer an der Küste stehen unter Schutz, und Änderungen am Äußeren können die Zustimmung des Architecte des Bâtiments de France erfordern. Küstengrundstücke unterliegen zudem der loi Littoral. Ich kläre diese Fragen mit dem Architekten, bevor das Budget feststeht.",
          ],
        },
        {
          h: "Ideal für Eigentümer im Ausland",
          p: [
            "Mit dem Flughafen Nizza in kurzer Entfernung ist die östliche Riviera bei Eigentümern aus Nordeuropa und darüber hinaus beliebt. Zwischen ihren Aufenthalten bin ich ihre Person vor Ort.",
          ],
        },
      ],
      communes: ["Nizza", "Villefranche-sur-Mer", "Saint-Jean-Cap-Ferrat", "Beaulieu-sur-Mer", "Èze", "Menton"],
    },

    mougins: {
      name: "Mougins, Valbonne und Grasse",
      teaser: "Das Hinterland von Cannes: Mougins, Valbonne, Grasse und Mouans-Sartoux.",
      metaTitle: "Villa-Renovierung Mougins, Valbonne, Grasse | Plan B Concept",
      metaDescription:
        "Steuerung von Renovierungen und Neubauten für Villen, Mas und Bastiden in Mougins, Valbonne, Grasse, Opio und Mouans-Sartoux.",
      h1: "Projektsteuerung in Mougins, Valbonne und Grasse",
      lead:
        "In den Hügeln hinter Cannes steuere ich die Renovierung von Villen, Mas und Bastiden sowie Neubauten auf größeren Grundstücken — für Eigentümer in Mougins, Valbonne, Grasse und den umliegenden Dörfern.",
      sections: [
        {
          h: "Größere Grundstücke, andere Projekte",
          p: [
            "Im Hinterland umfassen Projekte oft mehr Land: ein altes Steinhaus renovieren, erweitern, Pool, Nebengebäude oder Garten anlegen oder neu bauen. Ältere provenzalische Häuser erfordern einen sorgfältigen Umgang mit Tragwerk und Materialien und einen realistischen Puffer für das, was beim Öffnen zum Vorschein kommt.",
          ],
        },
        {
          h: "Baurecht und Praktisches",
          p: [
            "Jede Gemeinde hat ihren eigenen Bebauungsplan (PLU), und manche Gebiete unterliegen Waldbrand- oder Landschaftsschutzvorschriften, die beeinflussen, was und wie gebaut werden darf. Wasser, Abwasser und Zufahrt sollten auf ländlichen Grundstücken früh geprüft werden. Ich kläre das, bevor Sie sich festlegen.",
          ],
        },
        {
          h: "Eine verantwortliche Person",
          p: [
            "Ob Komplettrenovierung oder neue Villa: Ich koordiniere Architekt, Fachplaner und Gewerke, bin jede Woche vor Ort und halte Sie mit Fotoberichten auf dem Laufenden, auf Englisch oder Französisch.",
          ],
        },
      ],
      communes: ["Mougins", "Valbonne", "Grasse", "Mouans-Sartoux", "Opio", "Châteauneuf-Grasse"],
    },

    monaco: {
      name: "Monaco",
      teaser: "Monaco und die benachbarten französischen Gemeinden.",
      metaTitle: "Renovierung steuern in Monaco | Plan B Concept",
      metaDescription:
        "Bauherrenvertretung für die Renovierung von Wohnungen und Villen in Monaco, Beausoleil, Cap-d'Ail und Roquebrune-Cap-Martin.",
      h1: "Projektsteuerung in Monaco",
      lead:
        "Ich vertrete Eigentümer, die Wohnungen und Villen in Monaco und den benachbarten französischen Gemeinden renovieren — wo der Platz knapp, die Regeln streng und jede Bauwoche wertvoll ist.",
      sections: [
        {
          h: "Andere Regeln",
          p: [
            "Monaco ist ein eigener Staat mit eigenen Bauvorschriften, Genehmigungsverfahren und Baustellenregeln, die sich von den französischen unterscheiden. Arbeitszeiten, Lärm, Anlieferungen und der Schutz der Nachbarn sind eng geregelt, und in Wohngebäuden gilt zusätzlich die Hausordnung der Miteigentümer. Projekte müssen entsprechend vorbereitet werden.",
          ],
        },
        {
          h: "Logistik als Teil der Planung",
          p: [
            "Bei sehr wenig Platz und dichter Bebauung ist es Teil des Projekts selbst, Material und Handwerker auf die Baustelle zu bringen. Die Arbeiten richtig zu takten, Anlieferungen zu buchen und die Nachbarn zu informieren hält eine Renovierung in Monaco in Gang.",
          ],
        },
        {
          h: "Monaco und die französische Seite",
          p: [
            "Ich betreue auch die französischen Gemeinden rund um das Fürstentum — Beausoleil, Cap-d'Ail und Roquebrune-Cap-Martin —, in denen französisches Recht gilt. Wöchentliche Besuche und Fotoberichte halten Sie auf dem Laufenden, wo immer Sie sind.",
          ],
        },
      ],
      communes: ["Monaco", "Beausoleil", "Cap-d'Ail", "Roquebrune-Cap-Martin"],
    },
  },
};

export default de;
