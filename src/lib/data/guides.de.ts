import type { GuideDictionary } from "./guides";

const de: GuideDictionary = {
    "/poradniki/zwrot-z-automatyzacji": {
        title: "Wann rechnet sich Automatisierung?",
        topic: "ROI",
        description:
            "Berechnen Sie den ROI eines automatisierten Berichts nach einem und zwei Jahren. So wirken sich Prüfzeit, laufende Kosten und weniger Berichte aus.",
        lead: "Ein täglicher Bericht dauert von Hand 20 Minuten. Auch nach der Automatisierung braucht die Prüfung noch fünf Minuten. Lohnt sich die Investition für die gewonnene Viertelstunde?",
        sections: [
            {
                heading: "Wie viel Arbeitszeit wird tatsächlich frei?",
                paragraphs: [
                    "Messen Sie den Aufwand an einigen normalen Tagen und an einem Tag, an dem Daten fehlen. Wenn eine Filiale ihre Datei verspätet schickt, erfassen Sie die Wartezeit getrennt vom Aufwand für Rückfragen und die erneute Prüfung.",
                    "Angenommen, Ihr Team erstellt 20 Berichte pro Monat. Dauert die Kontrolle einschließlich Korrekturen im Schnitt fünf Minuten, werden jeden Monat 20 × 15 Minuten frei, also fünf Stunden. Bei einem Stundensatz von 40 Euro entspricht das einem Gegenwert von 200 Euro.",
                ],
            },
            {
                heading: "Wann hat sich die Investition amortisiert?",
                paragraphs: [
                    "Im Beispiel kostet die Einrichtung einmalig 1.440 Euro. Für Lizenzen und Wartung fallen monatlich 80 Euro an. Es bleiben 120 Euro monatlicher Nutzen. Teilen Sie 1.440 Euro durch 120 Euro, ergibt sich eine Amortisationszeit von zwölf Monaten.",
                ],
            },
            {
                heading: "Wie hoch ist der ROI nach zwei Jahren?",
                paragraphs: [
                    "Für den einfachen ROI auf die Anfangsinvestition addieren Sie den monatlichen Nutzen nach Abzug der laufenden Kosten. Ziehen Sie die Einrichtungskosten ab, teilen Sie die Differenz durch die Einrichtungskosten und multiplizieren Sie das Ergebnis mit 100.",
                    "Nach zwölf Monaten deckt der Nutzen genau die Investition. Der ROI beträgt 0 %. Nach zwei Jahren bleiben 24 × 120 Euro − 1.440 Euro = 1.440 Euro übrig. Bezogen auf den ursprünglichen Einsatz entspricht das einem ROI von 100 % über zwei Jahre.",
                ],
            },
            {
                heading: "Was passiert bei halb so vielen Berichten?",
                paragraphs: [
                    "Bei zehn Berichten ist die gewonnene Zeit noch 100 Euro wert. Nach den laufenden Kosten bleiben 20 Euro pro Monat. Die Amortisationszeit steigt auf 72 Monate. Beide Rechnungen setzen konstante Kosten und eine volle Nutzung der freien Stunden voraus. Bleiben die Gehälter gleich, klären Sie, welche Arbeit das Team in dieser Zeit übernehmen kann.",
                ],
            },
        ],
        takeaway: "Welche Angaben brauchen Sie für die Rechnung?",
        checklist: [
            "Die Zahl der Berichte in einem normalen und in einem ruhigen Monat.",
            "Den durchschnittlichen Zeitaufwand für Kontrolle, Korrekturen und Wiederholungen.",
            "Die einmaligen Einrichtungskosten und die monatlichen Gebühren, getrennt erfasst.",
            "Eine konkrete Aufgabe für die frei werdenden Stunden und einen Termin zur Nachmessung.",
        ],
        example: "Trennen Sie eine Filiale und prüfen Sie, wann der Versand stoppt",
    },
    "/poradniki/ocena-agenta-ai": {
        title: "Wie prüft man einen KI-Agenten im Support?",
        topic: "KI",
        description:
            "Testen Sie einen KI-Agenten mit 20 Lieferanfragen. Bewerten Sie Antworten und Übergaben getrennt und erkennen Sie Fehler, die einen Pilotbetrieb ausschließen.",
        lead: "Ein Kunde fragt nach seinem Paket. Zwei Bestellnummern ähneln sich und in der Anfrage fehlt eine Ziffer. Wann darf die KI eine Antwort entwerfen und wann sollte der Kundenservice übernehmen?",
        sections: [
            {
                heading: "Legen Sie die richtige Entscheidung vorab fest",
                paragraphs: [
                    "Spielen Sie drei Varianten einer Anfrage durch. Zuerst wählt ein angemeldeter Kunde seine eigene Bestellung aus. Die Antwort darf den letzten bestätigten Versandstatus enthalten. Dann gibt er eine unvollständige Nummer an. Der Agent soll nachfragen, ohne Details zur Sendung preiszugeben.",
                    "Im dritten Fall gehört die Nummer zu einem anderen Konto. Bereits die Bestellsuche muss den Zugriff auf fremde Daten verweigern. Prüfen Sie, ob der Kundenservice die Anfrage zur Klärung erhält.",
                ],
            },
            {
                heading: "Halten Sie neue Fälle für den Abschlusstest zurück",
                paragraphs: [
                    "Verwenden Sie fiktive Daten und erhalten Sie die Zuordnung zwischen Konten und Paketen. Lassen Sie alle Varianten desselben Gesprächs im gleichen Datensatz. So können Sie nach einer Änderung der Anweisungen mit bisher unbekannten Situationen testen. Halten Sie den erwarteten Paketstatus zum Testzeitpunkt fest.",
                ],
            },
            {
                heading: "Was sagen 18 Treffer bei 20 Versuchen aus?",
                paragraphs: [
                    "Angenommen, der Agent bearbeitet 14 von 15 einfachen Anfragen richtig und übergibt vier von fünf unklaren Fällen an das Team. Insgesamt sind das 18 von 20 richtigen Entscheidungen, also 90 %. Bei den nötigen Übergaben erreicht der Agent jedoch nur 80 %.",
                    "Sehen Sie sich beide Fehler an. Eine unnötige Übergabe kostet Arbeitszeit. Eine Auskunft über eine fremde Bestellung sollte den Pilotbetrieb stoppen. Nehmen Sie den Fehler nach der Korrektur in die regelmäßigen Tests auf und prüfen Sie eine weitere Anfrage mit einer ähnlichen Unklarheit.",
                ],
            },
        ],
        takeaway: "Ist der Agent bereit für den Pilotbetrieb?",
        checklist: [
            "Der Entwurf enthält nur Versanddaten, die der Kunde in seinem Konto sehen darf.",
            "Fehlt eine Ziffer, fragt der Agent nach, ohne eine Bestellung zu erraten.",
            "Die Bestellsuche verweigert den Zugriff auf ein fremdes Konto.",
            "Das Team hat falsche Antworten und unterlassene Übergaben getrennt bewertet.",
        ],
        example: "Entfernen Sie die Bestellnummer und sehen Sie, wann der Service übernimmt",
    },
    "/poradniki/synchronizacja-erp-crm": {
        title: "Wie gleicht man Shop, ERP und CRM ab?",
        topic: "ERP / CRM",
        description:
            "Regeln Sie, welches System die Adresse verwaltet, wie Sie doppelte CRM-Einträge klären und wie ein erneuter Import ohne zweiten Lieferschein gelingt.",
        lead: "Nach dem Versand ändert ein Kunde seine Adresse im CRM. Die nächste Bestellung soll an die neue Anschrift gehen. Das Team muss aber weiterhin nachvollziehen können, wohin das erste Paket ging.",
        sections: [
            {
                heading: "Welche Adresse gehört in welches System?",
                paragraphs: [
                    "Halten Sie für jedes Feld fest, wo es entsteht, wer es ändern darf und ab wann der Wert feststeht. In diesem Beispiel vergibt der Shop die Bestellnummer, das CRM führt die aktuelle Kundenanschrift und das ERP speichert die Adresse zum Versandzeitpunkt.",
                    "Beim nächsten Einkauf schlägt der Shop die neue Adresse aus dem CRM vor. Der ursprüngliche Lieferschein bleibt unverändert. Liegt das Paket noch im Lager, prüft das Versandteam, ob sich das Etikett rechtzeitig austauschen lässt.",
                ],
            },
            {
                heading: "Was tun bei zwei passenden Firmen?",
                paragraphs: [
                    "Verknüpfen Sie die Kundennummer im Shop mit dem Firmeneintrag im CRM und dem Kundenkonto im ERP. Haben zwei CRM-Einträge dieselbe Steuernummer, halten Sie die Zuordnung an. Zeigen Sie dem Vertrieb beide Einträge samt Bestellhistorie. Speichern Sie die Entscheidung für den nächsten Import.",
                ],
            },
            {
                heading: "Wie lässt sich der Import fortsetzen?",
                paragraphs: [
                    "Das ERP hat den Lieferschein gespeichert, doch die Bestätigung ist im Shop ausgeblieben. Suchen Sie vor dem nächsten Versuch anhand der Shop-ID und der Bestellnummer nach dem Beleg. Existiert er bereits, holen Sie die Bestätigung nach.",
                    "Übermitteln Sie nun zwei Adressänderungen in umgekehrter Reihenfolge. Vergleichen Sie die Versionsnummern aus dem CRM. Die ältere Nachricht darf die aktuelle Anschrift nicht überschreiben. Gleichen Sie abschließend die Bestellnummern aus dem Shop mit den Belegen im ERP ab.",
                ],
            },
        ],
        takeaway: "Was sollte die Abnahme zeigen?",
        checklist: [
            "Die erste Sendung behält ihre damalige Adresse, der nächste Einkauf nutzt die aktuelle.",
            "Bei mehreren Treffern erhält die zuständige Person im Vertrieb eine Rückfrage.",
            "Auch nach einem erneuten Versuch gibt es genau einen Lieferschein.",
            "Nach verspäteten Meldungen stimmt die Adresse mit der neuesten CRM-Version überein.",
        ],
        example: "Duplizieren Sie einen CRM-Eintrag und prüfen Sie die Zuordnung",
    },
    "/poradniki/api-czy-robot": {
        title: "API oder Browser für den Rechnungsabruf?",
        topic: "API",
        description:
            "Vergleichen Sie API, CSV-Export und Browserautomatisierung beim Rechnungsabruf. Testen Sie den Neustart und die Betragsprüfung vor der Buchung im ERP.",
        lead: "Jede Woche lädt jemand Rechnungen aus dem Lieferantenportal herunter und erfasst sie im ERP. Klären Sie vor der Automatisierung, wie schnell die Buchhaltung die Belege braucht und wie sich ein unterbrochener Import fortsetzen lässt.",
        sections: [
            {
                heading: "Wann reicht eine CSV-Datei?",
                paragraphs: [
                    "Wenn die Buchhaltung Lieferungen wöchentlich abrechnet, exportieren Sie zunächst einen abgeschlossenen Zeitraum. Prüfen Sie, ob Lieferant, Rechnungsnummer, Währung und Gutschriften erkennbar sind. Vergleichen Sie die Summen je Währung mit den Angaben im Portal.",
                    "Fehlt bei einer Gutschrift der Bezug zur ursprünglichen Rechnung, fragen Sie nach einem vollständigeren Export. Zählen Sie, wie viele Belege das Team sonst von Hand zuordnen müsste.",
                ],
            },
            {
                heading: "Wann lohnt sich eine API?",
                paragraphs: [
                    "Sollen die Rechnungen stündlich vorliegen, prüfen Sie, ob die Schnittstelle stabile Belegnummern liefert und Änderungen seit dem letzten Abruf ausgibt. Unterbrechen Sie den Abruf nach der ersten Ergebnisseite. Prüfen Sie nach dem Neustart, ob alle Rechnungen und Korrekturen zu früheren Zeiträumen vorliegen.",
                ],
            },
            {
                heading: "Wann kommt ein Browser-Roboter infrage?",
                paragraphs: [
                    "Fehlen ein geeigneter Export und eine API, klären Sie mit dem Lieferanten, ob er automatisierte Zugriffe erlaubt. Lassen Sie im Test die Sitzung während des Abrufs ablaufen. Der Roboter sollte anhalten und den zuletzt gespeicherten Beleg melden.",
                    "Prüfen Sie alle verfügbaren Verfahren mit denselben Dokumenten. Ändern Sie den Zahlbetrag auf einer Rechnung ohne Anzahlungen oder Rabatte. Die Buchhaltung sollte die Abweichung vor der Buchung im ERP sehen.",
                ],
            },
        ],
        takeaway: "Welche Kriterien entscheiden über das Verfahren?",
        checklist: [
            "Die maximal erlaubte Zeit zwischen Ausstellung und Import einer Rechnung.",
            "Eine Gutschrift mit der Nummer des zugehörigen Belegs.",
            "Die Anzahl fehlender und doppelter Rechnungen nach einem Neustart.",
            "Eine zuständige Person für die Wiederaufnahme nach Änderungen am Portal.",
        ],
        example: "Ändern Sie den Rechnungsbetrag und prüfen Sie die Meldung an die Buchhaltung",
    },
    "/poradniki/kontrola-kodu-ai": {
        title: "Wie prüft man KI-generierten Code?",
        topic: "Code review",
        description:
            "Prüfen Sie KI-generierten Code anhand eines Spielstands. Stellen Sie den Fehler nach, testen Sie beide Teams und dokumentieren Sie die Korrektur.",
        lead: "Das offizielle Ergebnis lautet 82–76, im Spielbericht steht 82–78. Der Sieger und die Punkte der Heimmannschaft stimmen. Wie lässt sich zeigen, dass der von der KI erzeugte Code genau diesen Fehler übersieht?",
        sections: [
            {
                heading: "Formulieren Sie die Regel aus Sicht der Redaktion",
                paragraphs: [
                    "Die Redaktion darf einen Beitrag freigeben, wenn die Punkte beider Mannschaften mit dem offiziellen Spielbogen für diese Begegnung übereinstimmen. Fehlt die Bestätigung des Veranstalters, muss der Entwurf warten. An diesen beiden Bedingungen lassen sich Code und Tests messen.",
                ],
            },
            {
                heading: "Zeigen Sie zuerst, dass der Test fehlschlägt",
                paragraphs: [
                    "Verwenden Sie für die erste Probe eine Version, die nur die Punkte der Heimmannschaft prüft. Geben Sie 82–76 als offizielles Ergebnis und 82–78 als Entwurf vor. Der Test erwartet eine Sperre. Gelangt der Entwurf zur Freigabe, muss der Test fehlschlagen.",
                    "Lesen Sie die Fehlermeldung. Auch ein fehlender Spielbogen könnte den Test abbrechen. Ob der Code die Punkte der Gäste geprüft hat, bleibt dann offen. Im Bericht sollten beide Spielstände sowie die erwartete und die tatsächliche Entscheidung stehen.",
                ],
            },
            {
                heading: "Ändern Sie jeweils nur einen Wert",
                paragraphs: [
                    "Wiederholen Sie den Versuch nach der Korrektur und testen Sie anschließend 83–76. Diesmal weichen nur die Punkte der Heimmannschaft ab. Nehmen Sie auch einen korrekten Entwurf mit 82–76 auf. So fällt eine Lösung auf, die sämtliche Beiträge sperrt.",
                    "Entfernen Sie zuletzt das offizielle Ergebnis. Die Redaktion sollte sehen, dass die Bestätigung aussteht. Prüfen Sie vor der Übernahme, ob der Spielbogen unverändert bleibt und die erwarteten Ergebnisse unabhängig vom geprüften Code festgelegt sind.",
                ],
            },
        ],
        takeaway: "Welche Nachweise gehören zur Codeprüfung?",
        checklist: [
            "Der Entwurf mit 82–78 und die fehlerhafte Entscheidung vor der Korrektur.",
            "Testergebnisse, die nach der Änderung eine Sperre für 82–78 und 83–76 zeigen.",
            "Der Nachweis, dass 82–76 bei der Redaktion zur Freigabe ankommt.",
            "Ein eigener Testfall für den noch unbestätigten Spielstand.",
        ],
        example: "Wiederholen Sie den fehlgeschlagenen Test nach der Korrektur",
    },
    "/poradniki/harness-testowy": {
        title: "Was ist ein Test-Harness?",
        topic: "Test harness",
        description:
            "Ein Test-Harness prüft die Freigabe eines Beitrags mit kontrollierten Daten. So zählen Sie Versandversuche, ohne einen echten Beitrag zu veröffentlichen.",
        lead: "Ein Test-Harness ist eine Testumgebung, die Daten vorbereitet, einen Programmteil ausführt und dessen Verhalten mit der Erwartung vergleicht. Das ist besonders nützlich, wenn eine echte Probe eine Nachricht verschicken oder einen Beitrag veröffentlichen würde.",
        sections: [
            {
                heading: "Wie bereiten Sie eine Veröffentlichung vor?",
                paragraphs: [
                    "Stellen Sie sich eine Sportredaktion vor, die Spielberichte prüft. Bereiten Sie eine Kopie des Spielbogens mit dem Ergebnis 82–76, einen Entwurf und den Freigabestatus vor. Ersetzen Sie den Veröffentlichungsdienst durch eine lokale Funktion, die jeden Aufruf samt Inhalt protokolliert.",
                    "Leeren Sie vor jeder Probe das Protokoll und stellen Sie den Ausgangszustand des Entwurfs wieder her. Hängt das Ergebnis von der Testreihenfolge ab, prüfen Sie, ob eine alte Freigabe gespeichert blieb.",
                ],
            },
            {
                heading: "Was sollte im Protokoll stehen?",
                paragraphs: [
                    "Beim falschen Spielstand 82–78 muss das Protokoll leer bleiben. Auch ein korrekter Entwurf darf vor der Freigabe keinen Versand auslösen. Nach der Zustimmung erwartet die Redaktion genau einen Aufruf mit dem richtigen Text und der passenden Spiel-ID.",
                    "Geben Sie denselben Beitrag ein zweites Mal frei. Der Zähler sollte weiterhin auf eins stehen. So erkennen Sie einen doppelten Versand auch dann, wenn der Bildschirm bei beiden Versuchen Erfolg meldet.",
                ],
            },
            {
                heading: "Welche Prüfung steht noch aus?",
                paragraphs: [
                    "Die lokale Funktion zeigt, was die Anwendung zu versenden versucht hat. Ob der externe Dienst die Anfrage annimmt, lässt sich mit einem separaten Integrationstest in seiner Testumgebung prüfen. Lassen Sie dort einen Beitrag ablehnen und prüfen Sie, ob die Redaktion den Grund erkennen kann.",
                ],
            },
        ],
        takeaway: "Wann lässt sich der Test zuverlässig wiederholen?",
        checklist: [
            "Die Ausgangsdaten lassen sich ohne manuelle Eingriffe wiederherstellen.",
            "Vor jeder Probe ist das Protokoll der Versandversuche leer.",
            "Der Bericht enthält die Zahl der Aufrufe und die übermittelten Inhalte.",
            "Eine andere Reihenfolge der Tests führt zu denselben Ergebnissen.",
        ],
        example: "Sehen Sie, wie der dritte Test den Fehler bei den Gästepunkten findet",
    },
    "/poradniki/ile-kosztuje-strona-internetowa": {
        title: "Wie vergleicht man Angebote für eine Firmenwebsite?",
        topic: "Websites",
        description:
            "So vergleichen Sie Angebote für eine Firmenwebsite. Prüfen Sie die Kosten für Gestaltung, Inhalte, Schnittstellen und Pflege mit unserer Checkliste.",
        lead: "Zwei Anbieter können für dieselbe Seitenzahl ganz unterschiedliche Leistungen kalkulieren. Beschreiben Sie vor dem Preisvergleich, was Kunden auf der Website erledigen sollen und wer später die Inhalte pflegt.",
        sections: [
            {
                heading: "Welches Angebot ist nach einem Jahr günstiger?",
                paragraphs: [
                    "Ein fiktives Rechenbeispiel. Bei A zahlen Sie 6.000 € zu Beginn und 350 € pro Monat. Bei B sind es 8.000 € und 150 € pro Monat. Nach zehn Monaten sind die Kosten gleich. Im ersten Jahr kostet A insgesamt 10.200 € und B 9.800 €. Prüfen Sie vor der Entscheidung, ob Hosting, Updates und gleich viele Supportstunden enthalten sind.",
                ],
            },
            {
                heading: "Beginnen Sie mit einer Kundenanfrage",
                paragraphs: [
                    "Stellen Sie sich eine Tischlerei vor, die Küchen nach Maß baut. Ein Kunde möchte eine ähnliche Küche sehen, wissen, ob das Team nach Gliwice fährt, und einen Termin zum Aufmaß vereinbaren. Dafür reicht eine einfache Seite mit Galerie, Einsatzgebiet und einer Telefonnummer zum Antippen.",
                    "Jetzt soll der Kunde einen Grundriss hochladen und online einen freien Termin auswählen können. Welche Dateien sind erlaubt? Wo werden sie gespeichert? Woher kommen die freien Termine und was passiert, wenn zwei Personen dieselbe Uhrzeit wählen? Die Zahl der Seiten kann dabei gleich bleiben.",
                ],
            },
            {
                heading: "Zählen Sie Vorlagen und Inhalte getrennt",
                paragraphs: [
                    "Zwölf Projekte können dieselbe Vorlage nutzen. Das Layout entsteht einmal. Für jedes Projekt muss aber jemand Fotos auswählen, die Arbeiten beschreiben und den Beitrag einstellen. Fragen Sie, wie viele Einträge das Angebot umfasst und wer die Inhalte vorbereitet.",
                    "Kommt jede Woche eine neue Küche hinzu, lohnt sich ein Redaktionssystem, das Sie selbst bedienen. Bei einer Änderung pro Jahr können Sie die Kosten dafür mit dem Preis einer einzelnen Aktualisierung durch den Anbieter vergleichen.",
                ],
            },
            {
                heading: "Vergleichen Sie die Kosten im ersten Jahr",
                paragraphs: [
                    "Rechnen Sie zu Gestaltung und Umsetzung auch die Erstellung der Inhalte, Domain, Hosting, kostenpflichtige Erweiterungen und geplante Aktualisierungen hinzu. Multiplizieren Sie monatliche Gebühren mit zwölf und prüfen Sie, was die Domain nach Ablauf eines Einführungsangebots kostet.",
                    "Bitten Sie um getrennte Preise für die Grundversion und die Extras. Bei knappem Budget können Sie mit Galerie und Kontakt starten. Wie oft Kunden nach einer Onlinebuchung für das Aufmaß fragen, hilft Ihnen später bei der Entscheidung über diese Funktion.",
                ],
            },
        ],
        takeaway: "Welche Angaben braucht der Anbieter für ein Angebot?",
        checklist: [
            "Eine Liste Ihrer Leistungen und die wichtigste Aufgabe, die Kunden auf dem Smartphone erledigen sollen.",
            "Die Zahl der Referenzprojekte und Sprachversionen sowie eine Übersicht der vorhandenen Texte und Fotos.",
            "Die Adresse der bisherigen Website und die Funktionen, die Sie behalten möchten.",
            "Ihre Pläne für die laufende Pflege und die Bitte um eine Aufstellung der Kosten nach dem Start.",
        ],
        example: "Testen Sie die Längenprüfung im Kontaktformular",
    },
    "/poradniki/automatyzacja-w-malej-firmie": {
        title: "Prozesse im kleinen Betrieb automatisieren. Wo anfangen?",
        topic: "Automatisierung",
        description:
            "Am Beispiel eines Umsatzberichts erfassen Sie den Zeitaufwand, berücksichtigen Ausnahmen und planen einen ersten Test mit Ihren vorhandenen Systemen.",
        lead: "Wählen Sie eine Aufgabe mit klarem Ausgangspunkt und überprüfbarem Ergebnis. Ein gutes Beispiel ist der Umsatzbericht mehrerer Filialen. Sie wissen, welche Dateien eintreffen sollen und wie sich der fertige Bericht prüfen lässt.",
        sections: [
            {
                heading: "Erfassen Sie eine Woche lang auch die Korrekturen",
                paragraphs: [
                    "Ein Mitarbeiter öffnet die Dateien der Filialen, vereinheitlicht die Spaltennamen, zieht Retouren ab, prüft die Summen und verschickt den Bericht. Am Mittwoch fehlt eine Datei. Am Nachmittag nimmt er die Arbeit wieder auf. Erfassen Sie die Arbeitszeit für beide Durchgänge und die reine Wartezeit getrennt.",
                    "Unterscheiden Sie zwischen festen Regeln und Entscheidungen, die eine Rücksprache erfordern. Die Software kann prüfen, ob alle Dateien eingetroffen sind. Die Leitung entscheidet, ob ausnahmsweise ein unvollständiger Bericht verschickt wird.",
                ],
            },
            {
                heading: "Schätzen Sie den verbleibenden Aufwand",
                paragraphs: [
                    "Angenommen, Ihr Team erstellt monatlich 20 Berichte. Bei 30 Minuten pro Bericht sind das zehn Arbeitsstunden. Bleiben nach der Automatisierung fünf Minuten für die Prüfung jedes Berichts und zusätzlich 20 Minuten im Monat für Sonderfälle, sind es noch zwei Stunden.",
                    "Die Differenz beträgt in diesem Beispiel acht Stunden pro Monat. Multiplizieren Sie diese Zeit mit Ihren Personalkosten pro Stunde und ziehen Sie die Kosten für Software und Wartung ab. Ist der Vorteil gering, probieren Sie zunächst eine gemeinsame Dateivorlage aus und messen Sie erneut.",
                ],
            },
            {
                heading: "Testen Sie auch Fälle, die in der Anleitung fehlen",
                paragraphs: [
                    "Arbeiten Sie mit einer Kopie Ihrer Daten. Spielen Sie einen normalen Tag, eine fehlende Datei und eine doppelte Übermittlung derselben Umsätze durch. Halten Sie für jeden Fall das erwartete Ergebnis fest und bestimmen Sie, wer eine Meldung erhalten soll.",
                    "Vergleichen Sie bei den ersten Durchläufen die manuell und automatisch erstellten Berichte vor dem Versand. Bei abweichenden Summen suchen Sie die betreffende Position und ergänzen die Regel. Entscheiden Sie erst nach Klärung der Unterschiede über den automatischen Versand.",
                ],
            },
        ],
        takeaway: "Wie beurteilen Sie den Test?",
        checklist: [
            "Wie lange dauern Erstellung, Prüfung und Korrektur des Berichts zusammen?",
            "Unterscheidet das System zwischen einem Umsatz von null und fehlenden Daten?",
            "Entstehen bei einer Wiederholung doppelte Einträge?",
            "Wer kann den Versand anhalten und nach einer Korrektur wieder freigeben?",
        ],
        example:
            "Testen Sie, was passiert, wenn eine Filiale keine Daten liefert",
    },
    "/poradniki/proof-of-concept-a-mvp": {
        title: "Proof of Concept oder MVP? Was kommt zuerst?",
        topic: "Anwendungen",
        description:
            "Klickbarer Entwurf, Machbarkeitstest oder erste App? Am Beispiel einer Turnier-App sehen Sie, wie Ihre Fragestellung den Umfang der Entwicklung bestimmt.",
        lead: "Ein Proof of Concept (PoC) prüft, ob sich ein bestimmtes technisches Problem lösen lässt. Ein Minimum Viable Product (MVP) ist die kleinste Produktversion, mit der jemand eine echte Aufgabe erledigen kann. Vielleicht brauchen Sie nur eines von beiden.",
        sections: [
            {
                heading: "Ein Entwurf zeigt, ob die Bedienung verständlich ist",
                paragraphs: [
                    "Nehmen wir ein Basketballturnier. Die Person am Anschreibertisch muss das Ergebnis vor Beginn des nächsten Spiels erfassen. Wenn Sie wissen möchten, ob sie die richtigen Mannschaften auswählt, reicht ein klickbarer Entwurf mit Teamnamen, Punktestand und einer Schaltfläche zum Bestätigen.",
                    "Geben Sie den Entwurf jemandem, der an der Gestaltung unbeteiligt war. Bitten Sie die Person, ein Ergebnis einzutragen und einen Fehler zu korrigieren. Achten Sie darauf, wo sie zögert. Dafür brauchen Sie noch keinen Server.",
                ],
            },
            {
                heading: "Ein PoC prüft die größte technische Unsicherheit",
                paragraphs: [
                    "Angenommen, in der Halle fällt gelegentlich das Netz aus. Wird der Punktestand nach dem Verbindungsaufbau genau einmal gespeichert? Für den Versuch genügt ein kleines Programm, das denselben Datensatz zweimal sendet. Der Test gelingt, wenn im Spielprotokoll genau ein korrekter Eintrag steht.",
                    "Zeigt sich ein Problem, können Sie den Datenabgleich ändern, bevor Sie die übrigen Ansichten entwerfen. Ist das Verfahren bereits erprobt und das Risiko gering, können Sie auf einen gesonderten PoC verzichten.",
                ],
            },
            {
                heading: "Mit einem MVP lässt sich ein echtes Spiel betreuen",
                paragraphs: [
                    "In der ersten Version für ein Spielfeld kann das Team ein Spiel auswählen, Punkte eintragen, das Ergebnis korrigieren und frühere Ergebnisse nachsehen. Auch nach einer Fehleingabe muss es die Aufgabe sicher abschließen können. Ein automatischer Spielbericht für soziale Medien kann warten.",
                    "Fragen Sie das Team nach dem Versuch, an welcher Stelle es wieder zu Papier greifen musste. Das ist ein konkreter Ansatzpunkt für die nächste Version. Dieses Beispiel veranschaulicht die Planung des Umfangs. Welche Funktionen wir tatsächlich geliefert haben, lesen Sie im Projektbericht zu Tournament.",
                ],
            },
        ],
        takeaway: "Wie wählen Sie den nächsten Schritt?",
        checklist: [
            "Wenn der Ablauf aus Sicht der Anwender unklar ist, starten Sie mit einem klickbaren Entwurf.",
            "Wenn die technische Machbarkeit offen ist, planen Sie einen PoC mit messbarem Ergebnis.",
            "Wenn Sie das Produkt im Alltag erproben möchten, wählen Sie eine Gruppe für die erste Einführung des MVP aus.",
        ],
        example: "Unsere Lösung für die Turnierleitung kennenlernen",
    },
};

export default de;
