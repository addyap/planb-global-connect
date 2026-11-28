import type { GuidesCopy } from "./types";

// VORGESCHLAGENE TEXTE — Validierung vor der Veröffentlichung.
const de: GuidesCopy = {
  ui: {
    home: "Start",
    guides: "Ratgeber",
    eyebrow: "Ratgeber für Eigentümer",
    hubTitle: "Ratgeber für Immobilieneigentümer an der Riviera",
    hubLead:
      "Praxisnahe Erklärungen, wie Bauen und Renovieren in Frankreich funktioniert — für Eigentümer, die nicht das ganze Jahr hier leben, aus über 30 Jahren Erfahrung auf Riviera-Baustellen.",
    hubMetaTitle: "Ratgeber: Renovieren und Bauen an der Côte d'Azur | Plan B Concept",
    hubMetaDescription:
      "Praxisratgeber für ausländische Eigentümer: französische Baugenehmigungen, Handwerker prüfen, wer was am Bau macht, und eine Renovierung aus dem Ausland steuern.",
    updated: "Zuletzt aktualisiert am 28. November 2026",
    disclaimer:
      "Dieser Ratgeber gibt allgemeine Informationen zu den in Frankreich geltenden Regeln; der Bebauungsplan (PLU) Ihrer Gemeinde oder Ihre persönliche Situation können die Antwort ändern. Er ist keine Rechtsberatung.",
    faqTitle: "Kurze Antworten",
    relatedServices: "Wie ich helfen kann",
    otherGuides: "Weitere Ratgeber",
    cta: "Fragen Sie mich zu Ihrem Projekt",
  },

  guides: {
    "renovating-in-france": {
      name: "Renovieren in Frankreich aus dem Ausland",
      teaser: "Die Schritte, die Überraschungen und wie Sie die Kontrolle über eine Renovierung behalten, die Sie nicht jede Woche besuchen können.",
      metaTitle: "Renovierung in Frankreich als ausländischer Eigentümer | Ratgeber",
      metaDescription:
        "Renovieren in Frankreich aus dem Ausland: vor dem Kauf, Genehmigungen, Handwerker, Versicherungen, Mehrwertsteuer, Saison und Steuerung aus der Ferne.",
      h1: "Eine Immobilie in Frankreich renovieren — als ausländischer Eigentümer",
      lead:
        "Der Kauf an der Riviera ist der einfache Teil. Aus einem anderen Land zu renovieren — in einer anderen Sprache, nach anderen Regeln — ist der Punkt, an dem die meisten Eigentümer Hilfe brauchen. So funktioniert es, Schritt für Schritt, und hier laufen Projekte meist schief.",
      sections: [
        {
          h: "1. Vor dem Kauf: wissen, was die Renovierung bedeutet",
          p: [
            "Der beste Zeitpunkt, eine Renovierung zu verstehen, ist vor der Unterschrift. Der Verkäufer muss technische Gutachten vorlegen (Energieausweis und je nach Alter und Lage Asbest, Blei, Termiten, Elektrik, Gas und anderes). Sie sagen viel aus, ersetzen aber kein Baugutachten.",
            "Wenn Sie größere Arbeiten planen, lassen Sie die Immobilie von jemand Erfahrenem mit ansehen: Tragwerk, Dach, Leitungen, was der Bebauungsplan (PLU) erlaubt, und eine realistische Größenordnung für das Budget. Hängen die Arbeiten von einer Genehmigung ab — etwa ein Anbau oder ein Pool —, kann der Notar im Vorvertrag (compromis) eine aufschiebende Bedingung aufnehmen, die den Kauf von ihrer Erteilung abhängig macht.",
          ],
        },
        {
          h: "2. Zuerst die Genehmigungen",
          p: [
            "Viele Arbeiten brauchen vor Beginn eine Genehmigung der Gemeinde: eine déclaration préalable für kleinere Änderungen, einen permis de construire für größere. Rechnen Sie je nach Fall mit ein bis drei Monaten Bearbeitung, zuzüglich der Frist, in der Nachbarn eine Genehmigung anfechten können. Ohne die richtige Genehmigung zu beginnen riskiert einen Baustopp — und Probleme beim Verkauf.",
          ],
        },
        {
          h: "3. Wie in Frankreich gebaut wird",
          p: [
            "In Frankreich werden Renovierungen meist in einzelne Gewerke (lots) aufgeteilt — Maurer, Installateur, Elektriker, Schreiner, Maler —, jedes mit eigenem Angebot und Vertrag, statt an einen Generalunternehmer vergeben. Das bietet Flexibilität bei Preis und Auswahl, aber jemand muss Reihenfolge, Schnittstellen und Termine koordinieren. Sonst bleibt das am Eigentümer hängen, oft aus der Ferne.",
            "Ein unterschriebenes Angebot (devis) ist verbindlich. Lesen Sie es sorgfältig: Was nicht drinsteht, ist nicht enthalten.",
          ],
        },
        {
          h: "4. Versicherungen und Garantien",
          list: [
            "Jedes Unternehmen muss für sein Gewerk eine Zehnjahres-Haftpflichtversicherung (décennale) haben: Lassen Sie sich die Bescheinigung vor der Unterschrift zeigen.",
            "Nach der Abnahme sieht das Gesetz eine einjährige Gewährleistung für die Fertigstellung, zwei Jahre auf Ausstattung und eine zehnjährige Haftung für schwere Mängel vor.",
            "Bei Arbeiten am Tragwerk verlangt das Gesetz vom Bauherrn zudem eine Bauleistungs-Schadensversicherung (dommages-ouvrage) vor Baubeginn. Viele private Eigentümer verzichten darauf; das sollte man besprechen, besonders wenn ein Verkauf innerhalb von zehn Jahren denkbar ist.",
          ],
        },
        {
          h: "5. Mehrwertsteuer und Budget",
          p: [
            "Die Renovierung einer Wohnung oder eines Hauses, das älter als zwei Jahre ist, wird in der Regel mit dem ermäßigten Satz von 10 % abgerechnet (5,5 % für bestimmte energetische Arbeiten), Neubau und Arbeiten, die einem Neubau gleichkommen, mit 20 %. Prüfen Sie den Satz auf jedem Angebot. Planen Sie einen Puffer ein: Ältere Häuser an der Riviera bergen oft Überraschungen, sobald Wände und Dächer geöffnet werden.",
          ],
        },
        {
          h: "6. Mit der Saison planen",
          p: [
            "Mehrere Küstengemeinden schränken laute Bauarbeiten im Sommer ein, und gute Unternehmen sind Monate im Voraus ausgebucht. Soll das Haus zu einem bestimmten Sommer fertig sein, müssen Genehmigung und Unternehmen viel früher stehen, als die meisten Eigentümer erwarten.",
          ],
        },
        {
          h: "7. Steuerung aus der Ferne",
          p: [
            "Eigentümer im Ausland brauchen drei Dinge: jemanden, der regelmäßig vor Ort ist und für sie arbeitet, nicht für die Unternehmen; klare schriftliche Berichte mit Fotos; und Entscheidungen, die ihnen mit Optionen und Kosten vorgelegt werden, bevor Geld ausgegeben wird. Genau das leistet ein Bauherrenvertreter (maître d'ouvrage délégué).",
          ],
        },
      ],
      faq: [
        {
          q: "Kann man in Frankreich renovieren, ohne dort zu wohnen?",
          a: "Ja, viele Eigentümer tun das. Entscheidend ist eine Vertrauensperson vor Ort, die Sie vertritt, regelmäßig berichtet und die Unternehmen koordiniert.",
        },
        {
          q: "Brauche ich für eine Renovierung in Frankreich einen Architekten?",
          a: "Nicht immer. Ein Architekt ist Pflicht, wenn ein Bauantrag eine Gesamtwohnfläche (surface de plancher) von über 150 m² betrifft, und sinnvoll, sobald Entwurf, Tragwerk oder eine Genehmigung im Spiel sind. Reine Innenarbeiten brauchen oft keinen.",
        },
        {
          q: "Wie lange dauert eine Renovierung an der Riviera?",
          a: "Das hängt ganz vom Umfang ab. Planen Sie die Zeit für die Genehmigung vor Baubeginn ein und organisieren Sie die Arbeiten um die Sommersaison herum. Ein realistischer Zeitplan entsteht, sobald Immobilie und Projekt bekannt sind.",
        },
      ],
      related: ["owners-representative", "villa-renovation", "construction-advisory"],
    },

    "planning-permission": {
      name: "Baugenehmigung in Frankreich",
      teaser: "Déclaration préalable oder permis de construire? Was wofür nötig ist, wie lange es dauert und was danach kommt.",
      metaTitle: "Baugenehmigung in Frankreich erklärt | Ratgeber",
      metaDescription:
        "Welche Arbeiten in Frankreich eine déclaration préalable oder einen permis de construire brauchen: Schwellenwerte, Fristen, Anfechtung, Fertigstellung.",
      h1: "Baugenehmigung in Frankreich: déclaration préalable oder permis de construire?",
      lead:
        "Vor vielen Arbeiten muss in Frankreich die Gemeinde zustimmen. Welche Genehmigung Sie brauchen, hängt davon ab, was Sie bauen, wie groß es ist und wo die Immobilie liegt. Hier die allgemeinen Regeln und der Ablauf.",
      sections: [
        {
          h: "Drei Fälle",
          list: [
            "Keine Genehmigung: die meisten reinen Innenarbeiten, die weder das Äußere noch die Nutzung des Gebäudes ändern, sowie sehr kleine Bauten.",
            "Déclaration préalable (DP): kleinere Arbeiten und Änderungen am Äußeren — neue Fenster oder Türen, andere Fassaden- oder Dachfarbe, ein kleiner Anbau, die meisten Pools.",
            "Permis de construire (PC): Neubauten, größere Anbauten und manche Arbeiten in geschützten Lagen.",
          ],
        },
        {
          h: "Die üblichen Schwellenwerte",
          p: [
            "Landesweit braucht ein Anbau, der zwischen 5 und 20 m² Fläche oder Grundfläche schafft, in der Regel eine déclaration préalable; über 20 m² einen permis de construire. In städtischen Zonen mit Bebauungsplan (PLU) steigt die Schwelle für die DP auf 40 m² — es sei denn, das Haus überschreitet durch den Anbau insgesamt 150 m²; dann ist ein permis nötig.",
            "Für einen nicht überdachten Pool gilt grob: unter 10 m² keine Formalität; von 10 bis 100 m² déclaration préalable; über 100 m² oder mit einer Überdachung von mehr als 1,80 m Höhe permis de construire.",
            "Das sind die allgemeinen Regeln. Der Bebauungsplan kann Anforderungen ergänzen — Materialien, Farben, Höhen, Grenzabstände —, und Schutzgebiete haben eigene.",
          ],
        },
        {
          h: "Architekt: wann er Pflicht ist",
          p: [
            "Für Privatpersonen ist ein Architekt Pflicht, wenn der Antrag ein Gebäude betrifft, dessen Gesamtfläche nach den Arbeiten 150 m² übersteigt. Darunter können Sie den Antrag selbst stellen, doch bei allem Wesentlichen spart ein Architekt oder qualifizierter Planer meist Zeit.",
          ],
        },
        {
          h: "Wie lange es dauert",
          list: [
            "Déclaration préalable: in der Regel ein Monat ab vollständigem Antrag.",
            "Permis de construire für ein Einfamilienhaus: in der Regel zwei Monate.",
            "Mehr Zeit kommt hinzu, wenn die Immobilie in einem Schutzgebiet liegt, in dem der Architecte des Bâtiments de France Stellung nehmen muss, und wenn die Gemeinde fehlende Unterlagen anfordert (die Frist beginnt mit dem vollständigen Antrag).",
          ],
        },
        {
          h: "Nach der Erteilung",
          p: [
            "Die Genehmigung muss während der gesamten Bauzeit auf einem von der Straße aus sichtbaren Schild ausgehängt sein. Nachbarn und Dritte haben dann zwei Monate ab Beginn des Aushangs Zeit, sie anzufechten. Viele Eigentümer — und ihre Banken — warten diese Frist ab, bevor sie größere Arbeiten beginnen.",
            "Eine Genehmigung gilt drei Jahre und kann zweimal um ein Jahr verlängert werden. Die Arbeiten müssen in dieser Zeit beginnen und dürfen nicht länger als ein Jahr unterbrochen werden.",
          ],
        },
        {
          h: "Am Ende der Arbeiten",
          p: [
            "Sind die Arbeiten abgeschlossen, reichen Sie bei der Gemeinde die Fertigstellungs- und Konformitätserklärung (DAACT) ein. Sie schließt das Verfahren ab — und wird beim Verkauf verlangt.",
          ],
        },
        {
          h: "Speziell an der Riviera",
          p: [
            "Küstengemeinden wenden die loi Littoral an, viele Gebiete sind geschützte Stätten, und jeder Bebauungsplan hat eigene Regeln. Im Hinterland können Waldbrandschutzzonen das Bauen zusätzlich einschränken. Es lohnt sich zu prüfen, was möglich ist, bevor Sie kaufen oder sich auf einen Entwurf festlegen.",
          ],
        },
      ],
      faq: [
        {
          q: "Brauche ich in Frankreich eine Genehmigung für einen Pool?",
          a: "Meistens ja. In der Regel braucht ein nicht überdachter Pool von 10 bis 100 m² eine déclaration préalable und ein größerer oder überdachter Pool einen permis de construire. Schutzgebiete und der Bebauungsplan können Bedingungen hinzufügen.",
        },
        {
          q: "Darf ich sofort nach Erteilung mit den Arbeiten beginnen?",
          a: "Rechtlich ja, sobald die Genehmigung vor Ort ausgehängt ist — sie kann aber noch zwei Monate angefochten werden. Viele Eigentümer warten diese Frist ab, bevor sie größere Arbeiten beginnen.",
        },
        {
          q: "Was passiert, wenn ich ohne Genehmigung baue?",
          a: "Die Gemeinde kann einen Baustopp anordnen, es können Geldbußen verhängt und in manchen Fällen ein Rückbau oder eine Anpassung verlangt werden. Ungenehmigte Arbeiten verursachen auch Probleme beim Verkauf.",
        },
      ],
      related: ["construction-advisory", "villa-renovation", "new-build"],
    },

    "checking-a-builder": {
      name: "Französische Handwerker prüfen",
      teaser: "Handelsregister, Zehnjahresversicherung, das Angebot lesen und Warnsignale erkennen.",
      metaTitle: "Französische Handwerker vor der Unterschrift prüfen | Ratgeber",
      metaDescription:
        "Was Sie vor der Beauftragung eines Bauunternehmens in Frankreich prüfen sollten: SIRET, décennale-Bescheinigung, detailliertes Angebot, Zahlungsbedingungen und Garantien.",
      h1: "Ein französisches Bauunternehmen prüfen, bevor Sie unterschreiben",
      lead:
        "Die meisten Probleme auf der Baustelle beginnen mit einem Unternehmen, das nicht passte — oder nicht richtig versichert war. Ein paar Prüfungen vor der Unterschrift vermeiden das meiste davon.",
      sections: [
        {
          h: "1. Ist das Unternehmen eingetragen?",
          p: [
            "Jedes französische Unternehmen hat eine SIRET-Nummer, die auf dem Angebot stehen sollte. Sie können sie kostenlos im offiziellen Unternehmensverzeichnis (annuaire-entreprises.data.gouv.fr) prüfen: Ist das Unternehmen aktiv, seit wann besteht es, und passt die eingetragene Tätigkeit zu den angefragten Arbeiten?",
          ],
        },
        {
          h: "2. Ist es für diese Arbeiten versichert?",
          p: [
            "Bauunternehmen müssen eine Zehnjahresversicherung (décennale) haben, die schwere Mängel zehn Jahre nach der Abnahme abdeckt. Lassen Sie sich die Bescheinigung (attestation) für das laufende Jahr geben und lesen Sie sie: Sie listet die versicherten Tätigkeiten auf. Ein Dachdecker, der nur für Malerarbeiten versichert ist, ist für Ihr Dach nicht abgedeckt. Versicherer und Vertrag müssen auch auf Angebot und Rechnung stehen.",
          ],
        },
        {
          h: "3. Ist das Angebot detailliert?",
          list: [
            "Mengen, Materialien, Marken oder Referenzen und Einzelpreise — nicht nur ein Pauschalbetrag pro Raum.",
            "Was ausgeschlossen ist und wer Vorbereitung, Schutz, Schuttabfuhr und Reinigung übernimmt.",
            "Ein Startdatum, eine Dauer und die Gültigkeit des Angebots.",
            "Der angewandte Mehrwertsteuersatz und der Zahlungsplan.",
          ],
        },
        {
          h: "4. Gleiches mit Gleichem vergleichen",
          p: [
            "Zwei Angebote für „dieselbe“ Arbeit sind selten gleich: Eines enthält Gerüst, Schuttabfuhr oder Vorarbeiten, das andere nicht. Legen Sie sie Position für Position nebeneinander, bevor Sie die Summen vergleichen. Das günstigste Angebot ist oft das, in dem am meisten fehlt.",
          ],
        },
        {
          h: "5. Zahlungsbedingungen",
          p: [
            "Eine Anzahlung bei Unterschrift ist normal; ein großer Teil der Summe, bevor überhaupt gearbeitet wurde, ist ein Warnsignal. Zahlungen sollten dem Baufortschritt folgen. Der Vertrag kann zudem einen Sicherheitseinbehalt von bis zu 5 % des Preises vorsehen, der ein Jahr nach der Abnahme zur Absicherung der Mängelbeseitigung einbehalten wird.",
          ],
        },
        {
          h: "6. Referenzen ansehen",
          p: [
            "Referenzen aktueller Kunden und der Besuch eines fertigen Projekts — oder einer laufenden Baustelle — sagen mehr als jede Broschüre. Fragen Sie, wie viele Baustellen das Unternehmen gleichzeitig betreibt und wer tatsächlich auf Ihrer sein wird.",
          ],
        },
        {
          h: "Ihre Garantien",
          list: [
            "Garantie de parfait achèvement: ein Jahr nach der Abnahme muss das Unternehmen die bei der Abnahme festgestellten oder im Laufe des Jahres gemeldeten Mängel beheben.",
            "Garantie biennale: zwei Jahre auf Ausstattung, die sich ohne Beschädigung des Gebäudes entfernen lässt.",
            "Garantie décennale: zehn Jahre für Mängel, die die Standsicherheit beeinträchtigen oder das Gebäude unbenutzbar machen.",
          ],
        },
      ],
      faq: [
        {
          q: "Wie prüfe ich die SIRET-Nummer eines französischen Unternehmens?",
          a: "Suchen Sie Namen oder Nummer im offiziellen Verzeichnis annuaire-entreprises.data.gouv.fr. Dort sehen Sie, ob das Unternehmen aktiv ist, wann es gegründet wurde und welche Tätigkeit eingetragen ist.",
        },
        {
          q: "Was ist eine décennale-Versicherungsbescheinigung?",
          a: "Der Nachweis, dass das Unternehmen die vorgeschriebene zehnjährige Haftpflichtversicherung hat. Prüfen Sie das Gültigkeitsjahr und ob die aufgeführten Tätigkeiten zu den Arbeiten im Angebot passen.",
        },
        {
          q: "Wie hoch sollte die Anzahlung an ein französisches Unternehmen sein?",
          a: "Es gibt keine einheitliche Regel, aber Zahlungen sollten dem Baufortschritt folgen. Seien Sie vorsichtig, wenn ein großer Teil der Summe verlangt wird, bevor etwas geschehen ist.",
        },
      ],
      related: ["construction-advisory", "site-monitoring", "owners-representative"],
    },

    "who-does-what": {
      name: "Architekt, maître d'œuvre oder Bauherrenvertreter?",
      teaser: "Die Rollen bei einem französischen Bauprojekt, wer für wen arbeitet und welche Sie wirklich brauchen.",
      metaTitle: "Architekt, maître d'œuvre oder Bauherrenvertreter in Frankreich?",
      metaDescription:
        "Wer was bei einem französischen Bauprojekt macht: Architekt, maître d'œuvre, Unternehmen und Bauherrenvertreter (AMO / maître d'ouvrage délégué).",
      h1: "Architekt, maître d'œuvre oder Bauherrenvertreter: Wer macht was?",
      lead:
        "Französische Bauprojekte verwenden Rollen und Bezeichnungen, die nicht genau denen anderer Länder entsprechen. Wer weiß, wer plant, wer baut und wer ihn vertritt, vermeidet doppelte Kosten — oder die Erkenntnis, dass niemand seine Interessen wahrnimmt.",
      sections: [
        {
          h: "Sie: der maître d'ouvrage",
          p: [
            "Der Eigentümer, der die Arbeiten beauftragt und bezahlt, ist auf Französisch der maître d'ouvrage — der Bauherr. Er trifft die Entscheidungen, unterschreibt die Verträge und trägt die gesetzlichen Pflichten des Bauherrn, darunter die Genehmigung und bei Arbeiten am Tragwerk die dommages-ouvrage-Versicherung.",
          ],
        },
        {
          h: "Der Architekt",
          p: [
            "Der Architekt plant das Projekt, bereitet den Genehmigungsantrag vor und erstellt je nach Auftrag die Ausschreibungsunterlagen und übernimmt die technische Bauleitung. Für Privatpersonen ist er Pflicht, wenn der Antrag eine Gesamtfläche von über 150 m² betrifft.",
          ],
        },
        {
          h: "Der maître d'œuvre",
          p: [
            "Maître d'œuvre ist der allgemeine Begriff für denjenigen, der die Arbeiten im Auftrag des Bauherrn plant und/oder leitet: ein Architekt, ein Ingenieurbüro oder ein unabhängiger Bauleiter. Seine Aufgabe ist, die Arbeiten gemäß Entwurf umzusetzen — Gewerke planen, Baubesprechungen führen, Arbeiten prüfen und die Abnahme organisieren.",
          ],
        },
        {
          h: "Die Unternehmen",
          p: [
            "Die Gewerke (entreprises) führen die Arbeiten aus, meist mit getrennten Verträgen je Gewerk. Ein Generalunternehmer (entreprise générale) kann alles in einem Vertrag übernehmen, oft zu einem höheren Preis. Manche Anbieter neuer Häuser arbeiten mit einem besonderen Vertrag (CCMI), der Planung und Bau umfasst.",
          ],
        },
        {
          h: "Der Bauherrenvertreter",
          p: [
            "Der Bauherrenvertreter arbeitet für Sie, und nur für Sie. Je nachdem, wie viel Sie delegieren, reicht die Rolle von Beratung und Unterstützung (assistance à maîtrise d'ouvrage, AMO) bis zur Vertretung in Ihrem Namen über das gesamte Projekt (maître d'ouvrage délégué). Er hilft bei der Auswahl des Teams, prüft Angebote und Verträge, verfolgt Budget und Termine und sorgt dafür, dass Entscheidungen mit vollständigen Informationen fallen.",
            "Der Unterschied zum maître d'œuvre zählt, wenn Interessen auseinandergehen: Der maître d'œuvre ist für die Arbeiten selbst verantwortlich, der Bauherrenvertreter verteidigt die Position des Eigentümers — bei Kosten, Qualität und Zeit.",
          ],
        },
        {
          h: "Welche brauchen Sie?",
          list: [
            "Eine kleine Innenrenovierung: kompetente Unternehmen und jemanden, der Angebote prüft und koordiniert, wenn Sie im Ausland sind.",
            "Eine größere Renovierung mit Änderungen am Äußeren: einen Architekten oder Planer für Genehmigung und Entwurf, koordinierte Gewerke und einen Bauherrenvertreter, wenn Sie nicht vor Ort sein können.",
            "Eine neue Villa: Architekt, Fachplaner, Unternehmen — und für Eigentümer im Ausland einen Bauherrenvertreter, der alles in ihrem Auftrag zusammenhält.",
          ],
        },
      ],
      faq: [
        {
          q: "Was ist der Unterschied zwischen maître d'œuvre und maître d'ouvrage?",
          a: "Der maître d'ouvrage ist der Eigentümer, der die Arbeiten beauftragt. Der maître d'œuvre ist der Fachmann, der sie für ihn plant und/oder leitet.",
        },
        {
          q: "Was bedeutet AMO im französischen Bauwesen?",
          a: "Assistance à maîtrise d'ouvrage: ein unabhängiger Berater, der den Eigentümer bei der Auswahl des Teams, der Prüfung von Angeboten und der Projektbegleitung unterstützt, ohne Architekt oder Unternehmen zu ersetzen.",
        },
        {
          q: "Ist ein Bauherrenvertreter dasselbe wie ein Projektmanager?",
          a: "Die Begriffe überschneiden sich. In Frankreich steht der Bauherrenvertreter auf der Seite des Eigentümers, während die Leitung der Arbeiten selbst (maîtrise d'œuvre) eine eigene Rolle ist, meist die des Architekten.",
        },
      ],
      related: ["owners-representative", "bilingual-liaison", "construction-advisory"],
    },
  },
};

export default de;
