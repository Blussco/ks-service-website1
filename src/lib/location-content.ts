// Lokale Inhalte für Standortseiten
// Diese Datei enthält einzigartige, hilfreiche Texte für jede Standortseite

export interface LocationContent {
  intro: string
  localContext: string
  securityScenarios: string[]
  cleaningScenarios: string[]
  faq: { question: string; answer: string }[]
}

export const locationContents: Record<string, LocationContent> = {
  'floersheim-am-main': {
    intro: `Flörsheim am Main ist nicht nur unser Firmensitz – es ist auch das Herzstück unseres Einsatzgebiets. Als inhabergeführtes Unternehmen mit Wurzeln in der Region kennen wir die Stadt und ihre Anforderungen genau.`,
    localContext: `Die Stadt am Main verbindet ländlichen Charme mit wirtschaftlicher Dynamik. Gewerbebetriebe, Einzelhandel und Wohnanlagen prägen das Stadtbild. Die Nähe zu Frankfurt und dem Frankfurter Flughafen macht Flörsheim zu einem attraktiven Standort für Unternehmen – mit entsprechenden Anforderungen an Sicherheit und Sauberkeit.`,
    securityScenarios: [
      'Bewachung von Gewerbeobjekten im Industriegebiet',
      'Empfangsdienste für lokale Unternehmen',
      'Baustellenbewachung bei Neubauprojekten',
      'Veranstaltungssicherheit bei Stadtfesten und Events',
      'Revierfahrten durch Gewerbegebiete',
    ],
    cleaningScenarios: [
      'Büroreinigung für mittelständische Unternehmen',
      'Reinigung von Arztpraxen und Gesundheitseinrichtungen',
      'Treppenhausreinigung in Wohnanlagen',
      'Einzelhandelsreinigung für lokale Geschäfte',
      'Fensterreinigung für Gewerbebetriebe',
    ],
    faq: [
      {
        question: 'Ist KS Service GmbH wirklich in Flörsheim ansässig?',
        answer: 'Ja, unser Firmensitz befindet sich in Flörsheim am Main. Von hier aus koordinieren wir alle Einsätze in der Rhein-Main-Region. Als lokales Unternehmen sind wir besonders schnell vor Ort.',
      },
      {
        question: 'Wie schnell können Sie in Flörsheim einen Einsatz starten?',
        answer: 'Da Flörsheim unser Heimatstandort ist, können wir sehr kurzfristig reagieren. Bei dringenden Sicherheitseinsätzen sind wir in der Regel innerhalb weniger Minuten vor Ort.',
      },
      {
        question: 'Betreuen Sie auch Privatkunden in Flörsheim?',
        answer: 'Ja, neben gewerblichen Kunden bieten wir auch Dienstleistungen für Privathaushalte an – von der Fensterreinigung bis zur Objektbewachung bei längerer Abwesenheit.',
      },
      {
        question: 'Können Sie auch kleinere Aufträge übernehmen?',
        answer: 'Selbstverständlich. Als lokales Unternehmen schätzen wir auch die Zusammenarbeit mit kleineren Betrieben und übernehmen gerne Aufträge jeder Größenordnung.',
      },
      {
        question: 'Welche Gewerbegebiete in Flörsheim betreuen Sie?',
        answer: 'Wir sind im gesamten Stadtgebiet aktiv, einschließlich der Gewerbe- und Industriegebiete. Sprechen Sie uns an – wir kennen die lokalen Gegebenheiten.',
      },
    ],
  },
  'frankfurt-am-main': {
    intro: `Frankfurt am Main ist das wirtschaftliche Zentrum der Region und stellt besondere Anforderungen an professionelle Sicherheits- und Reinigungsdienstleistungen. Als Ihr Partner aus dem nahen Flörsheim sind wir schnell vor Ort.`,
    localContext: `Die Finanzmetropole am Main ist Heimat zahlreicher Banken, internationaler Unternehmen und Institutionen. Vom Bankenviertel über die Messe bis zu den Stadtteilen mit ihren mittelständischen Betrieben – Frankfurt bietet vielfältige Einsatzmöglichkeiten für unsere Dienstleistungen.`,
    securityScenarios: [
      'Objektschutz für Bürogebäude und Unternehmenszentralen',
      'Messebetreuung und Veranstaltungssicherheit',
      'Empfangsdienste in repräsentativen Bürokomplexen',
      'Streifendienst für Gewerbegebiete',
      'Sicherheit bei Firmenveranstaltungen und Galas',
    ],
    cleaningScenarios: [
      'Büroreinigung für Finanzdienstleister und Kanzleien',
      'Reinigung von Einzelhandelsflächen in der Innenstadt',
      'Glasfassadenreinigung für Hochhäuser',
      'Unterhaltsreinigung für Hotels und Gastronomiebetriebe',
      'Baureinigung bei Neubauprojekten',
    ],
    faq: [
      {
        question: 'Wie lange brauchen Sie von Flörsheim nach Frankfurt?',
        answer: 'Unser Standort in Flörsheim liegt verkehrsgünstig. Je nach Verkehrslage erreichen wir die meisten Frankfurter Stadtteile in 20-40 Minuten.',
      },
      {
        question: 'Betreuen Sie auch Kunden im Frankfurter Bankenviertel?',
        answer: 'Ja, wir betreuen Kunden im gesamten Frankfurter Stadtgebiet, einschließlich des Bankenviertels. Unsere Mitarbeiter sind für den Einsatz in sensiblen Umgebungen geschult.',
      },
      {
        question: 'Können Sie auch bei Frankfurter Messen unterstützen?',
        answer: 'Absolut. Wir bieten Veranstaltungssicherheit und Reinigungsdienstleistungen für Messeauftritte und Events auf dem Frankfurter Messegelände.',
      },
      {
        question: 'Arbeiten Sie mit Frankfurter Hausverwaltungen zusammen?',
        answer: 'Ja, wir kooperieren mit verschiedenen Hausverwaltungen und bieten umfassende Dienstleistungen für Wohn- und Gewerbeobjekte.',
      },
      {
        question: 'Ist eine regelmäßige Betreuung in Frankfurt möglich?',
        answer: 'Selbstverständlich. Viele unserer Frankfurter Kunden betreuen wir im Rahmen dauerhafter Verträge mit festen Ansprechpartnern.',
      },
    ],
  },
  'offenbach-am-main': {
    intro: `Offenbach am Main entwickelt sich dynamisch und bietet vielfältige Einsatzmöglichkeiten für unsere Dienstleistungen. Von Flörsheim aus erreichen wir die Stadt am südlichen Mainufer schnell und zuverlässig.`,
    localContext: `Die ehemalige Lederstadt wandelt sich zu einem modernen Wirtschaftsstandort mit kreativen Branchen, Technologieunternehmen und klassischem Gewerbe. Die Nähe zu Frankfurt und die gute Verkehrsanbindung machen Offenbach attraktiv für Unternehmen verschiedenster Branchen.`,
    securityScenarios: [
      'Objektschutz für Gewerbeobjekte und Lagerhallen',
      'Sicherheit für Einkaufszentren und Einzelhandel',
      'Baustellenbewachung in Entwicklungsgebieten',
      'Veranstaltungssicherheit im Stadtgebiet',
      'Empfangsdienste für Kreativwirtschaft und Start-ups',
    ],
    cleaningScenarios: [
      'Büroreinigung für moderne Bürokomplexe',
      'Reinigung von Produktions- und Lagerflächen',
      'Unterhaltsreinigung für Wohnanlagen',
      'Fensterreinigung für Gewerbeimmobilien',
      'Grundreinigung bei Mieterwechsel',
    ],
    faq: [
      {
        question: 'Wie erreichen Sie Offenbach von Flörsheim aus?',
        answer: 'Offenbach erreichen wir über die A3 und A661 in der Regel in etwa 30-40 Minuten, je nach Verkehrslage.',
      },
      {
        question: 'Betreuen Sie auch die neuen Büroquartiere in Offenbach?',
        answer: 'Ja, wir sind in allen Stadtteilen Offenbachs aktiv, einschließlich der neuen Entwicklungsgebiete am Hafen und in der Innenstadt.',
      },
      {
        question: 'Können Sie auch mehrsprachiges Personal einsetzen?',
        answer: 'Ja, in unserem Team haben wir Mitarbeiter mit verschiedenen Sprachkenntnissen, was gerade in internationalen Umgebungen hilfreich ist.',
      },
      {
        question: 'Bieten Sie auch Wochenenddienste in Offenbach an?',
        answer: 'Selbstverständlich. Reinigungseinsätze am Wochenende und Sicherheitsdienste rund um die Uhr gehören zu unserem Standardangebot.',
      },
      {
        question: 'Wie läuft die Zusammenarbeit bei größeren Projekten?',
        answer: 'Bei größeren Projekten stellen wir Ihnen einen festen Projektleiter zur Seite, der alle Einsätze koordiniert und als Ihr direkter Ansprechpartner fungiert.',
      },
    ],
  },
  'wiesbaden': {
    intro: `Als hessische Landeshauptstadt stellt Wiesbaden besondere Anforderungen an Dienstleister. Die KS Service GmbH betreut Kunden in Wiesbaden mit dem gleichen Qualitätsanspruch wie an unserem Heimatstandort.`,
    localContext: `Wiesbaden vereint Tradition und Moderne: historische Villen, Kureinrichtungen, Landesbehörden und moderne Unternehmen prägen das Stadtbild. Die Landeshauptstadt bietet ein breites Spektrum an Einsatzmöglichkeiten für professionelle Sicherheits- und Reinigungsdienste.`,
    securityScenarios: [
      'Objektschutz für Behörden und öffentliche Einrichtungen',
      'Bewachung von historischen Gebäuden und Villen',
      'Veranstaltungssicherheit bei Kongressen und Events',
      'Empfangsdienste für Hotels und Kurbetriebe',
      'Streifendienst für gehobene Wohnviertel',
    ],
    cleaningScenarios: [
      'Reinigung von Behörden und öffentlichen Gebäuden',
      'Hotelreinigung und Housekeeping-Unterstützung',
      'Büroreinigung für Versicherungen und Finanzdienstleister',
      'Reinigung von Gesundheitseinrichtungen',
      'Fensterreinigung für repräsentative Gebäude',
    ],
    faq: [
      {
        question: 'Wie weit ist es von Flörsheim nach Wiesbaden?',
        answer: 'Wiesbaden erreichen wir in der Regel in etwa 25-35 Minuten. Die direkte Anbindung über die A66 ermöglicht kurze Anfahrtszeiten.',
      },
      {
        question: 'Haben Sie Erfahrung mit öffentlichen Auftraggebern?',
        answer: 'Ja, wir arbeiten mit verschiedenen öffentlichen Einrichtungen zusammen und kennen die besonderen Anforderungen und Ausschreibungsverfahren.',
      },
      {
        question: 'Können Sie auch kurzfristig Personal für Events stellen?',
        answer: 'In der Regel können wir auch kurzfristige Anfragen bedienen. Je früher Sie uns kontaktieren, desto besser können wir planen.',
      },
      {
        question: 'Bieten Sie auch Reinigung für Privatvillen an?',
        answer: 'Ja, wir bieten diskrete Reinigungsdienstleistungen auch für gehobene Privatobjekte an.',
      },
      {
        question: 'Wie stellen Sie die Qualität in Wiesbaden sicher?',
        answer: 'Durch regelmäßige Qualitätskontrollen und feste Ansprechpartner gewährleisten wir gleichbleibend hohe Standards – unabhängig vom Einsatzort.',
      },
    ],
  },
  'mainz': {
    intro: `Mainz, die rheinland-pfälzische Landeshauptstadt, liegt nur eine Brücke entfernt von unserem hessischen Einzugsgebiet. Wir betreuen Kunden auf beiden Seiten des Rheins.`,
    localContext: `Die Universitätsstadt am Rhein ist geprägt von Medienunternehmen, Hochschuleinrichtungen, dem Gesundheitssektor und einer lebendigen Kulturszene. Die gute Verkehrsanbindung an das Rhein-Main-Gebiet macht Mainz zu einem wichtigen Bestandteil unseres Einsatzgebiets.`,
    securityScenarios: [
      'Objektschutz für Medienunternehmen und Studios',
      'Veranstaltungssicherheit bei kulturellen Events',
      'Sicherheit für Hochschuleinrichtungen',
      'Empfangsdienste für Kliniken und Gesundheitseinrichtungen',
      'Baustellenbewachung im Stadtgebiet',
    ],
    cleaningScenarios: [
      'Reinigung von Bürokomplexen und Medienhäusern',
      'Krankenhausreinigung und Praxisreinigung',
      'Unterhaltsreinigung für Universitätsgebäude',
      'Reinigung von Gastronomiebetrieben',
      'Baureinigung bei Sanierungsprojekten',
    ],
    faq: [
      {
        question: 'Arbeiten Sie auch in Rheinland-Pfalz?',
        answer: 'Ja, Mainz und das angrenzende Rheinland-Pfalz gehören zu unserem regulären Einsatzgebiet. Die Rheinbrücken ermöglichen kurze Anfahrtswege.',
      },
      {
        question: 'Wie lange dauert die Anfahrt nach Mainz?',
        answer: 'Von Flörsheim aus erreichen wir Mainz in der Regel in 30-45 Minuten, je nach Verkehrslage und genauem Einsatzort.',
      },
      {
        question: 'Haben Sie Erfahrung mit Medienunternehmen?',
        answer: 'Ja, wir betreuen Kunden aus verschiedenen Branchen, darunter auch Medien- und Kreativunternehmen mit ihren besonderen Anforderungen.',
      },
      {
        question: 'Können Sie auch Großveranstaltungen in Mainz absichern?',
        answer: 'Ja, wir haben Erfahrung mit Veranstaltungen verschiedener Größen und können auch größere Events mit entsprechendem Personal absichern.',
      },
      {
        question: 'Bieten Sie Reinigung für Gastronomiebetriebe an?',
        answer: 'Ja, die Reinigung von Restaurants, Cafés und Hotels gehört zu unserem Leistungsspektrum – mit besonderem Augenmerk auf Hygienestandards.',
      },
    ],
  },
  'ruesselsheim-am-main': {
    intro: `Rüsselsheim am Main ist als Industriestandort bekannt und stellt besondere Anforderungen an Sicherheits- und Reinigungsdienstleistungen. Von Flörsheim aus erreichen wir die Nachbarstadt schnell und zuverlässig.`,
    localContext: `Die Stadt ist traditionell von der Automobilindustrie geprägt, entwickelt sich aber zunehmend zu einem diversifizierten Wirtschaftsstandort. Industriebetriebe, Logistikunternehmen und Zulieferer benötigen professionelle Dienstleister für Sicherheit und Reinigung.`,
    securityScenarios: [
      'Werkschutz für Industriebetriebe',
      'Bewachung von Logistikzentren und Lagerflächen',
      'Pförtnerdienste an Werkstoren',
      'Streifendienst in Industriegebieten',
      'Sicherheit bei Werksveranstaltungen',
    ],
    cleaningScenarios: [
      'Industriereinigung und Hallenreinigung',
      'Büroreinigung für Verwaltungsgebäude',
      'Reinigung von Produktionsbereichen',
      'Spezialreinigung für technische Anlagen',
      'Baureinigung bei Erweiterungsprojekten',
    ],
    faq: [
      {
        question: 'Wie nah liegt Rüsselsheim an Ihrem Standort?',
        answer: 'Rüsselsheim ist eine unserer nächstgelegenen Städte. Die Anfahrt dauert in der Regel nur 15-20 Minuten.',
      },
      {
        question: 'Haben Sie Erfahrung mit Industriekunden?',
        answer: 'Ja, wir betreuen verschiedene Industrieunternehmen und kennen die besonderen Anforderungen an Sicherheit und Reinigung in Produktionsumgebungen.',
      },
      {
        question: 'Können Sie auch Schichtbetrieb abdecken?',
        answer: 'Ja, wir passen unsere Einsatzzeiten an den Schichtbetrieb unserer Kunden an und sind auch nachts und am Wochenende verfügbar.',
      },
      {
        question: 'Bieten Sie auch Maschinenreinigung an?',
        answer: 'Die Reinigung von Produktionsanlagen und technischen Einrichtungen gehört zu unserem erweiterten Leistungsspektrum. Sprechen Sie uns auf Ihre spezifischen Anforderungen an.',
      },
      {
        question: 'Wie garantieren Sie Zuverlässigkeit?',
        answer: 'Durch feste Teams, klare Verantwortlichkeiten und regelmäßige Qualitätskontrollen stellen wir zuverlässige Dienstleistungen sicher.',
      },
    ],
  },
  'hochheim-am-main': {
    intro: `Hochheim am Main grenzt unmittelbar an Flörsheim und gehört damit zu unserem engsten Einzugsgebiet. Die kurzen Wege ermöglichen besonders schnelle Reaktionszeiten.`,
    localContext: `Die Weinstadt am Main ist bekannt für ihren Weinbau, beherbergt aber auch zahlreiche Gewerbebetriebe und Dienstleistungsunternehmen. Die Mischung aus Tradition und Moderne prägt die Anforderungen an unsere Dienstleistungen.`,
    securityScenarios: [
      'Objektschutz für lokale Gewerbebetriebe',
      'Veranstaltungssicherheit bei Weinfesten',
      'Baustellenbewachung',
      'Streifendienst für Wohngebiete',
      'Empfangsdienste für mittelständische Unternehmen',
    ],
    cleaningScenarios: [
      'Büroreinigung für lokale Unternehmen',
      'Reinigung von Praxen und Gesundheitseinrichtungen',
      'Unterhaltsreinigung für Wohnanlagen',
      'Fensterreinigung',
      'Grundreinigung nach Veranstaltungen',
    ],
    faq: [
      {
        question: 'Wie schnell können Sie in Hochheim sein?',
        answer: 'Als direkte Nachbarstadt erreichen wir Hochheim in wenigen Minuten. Bei dringenden Einsätzen sind wir sehr kurzfristig vor Ort.',
      },
      {
        question: 'Können Sie auch bei Weinfesten unterstützen?',
        answer: 'Ja, wir bieten Veranstaltungssicherheit für lokale Events, einschließlich der bekannten Hochheimer Weinfeste.',
      },
      {
        question: 'Betreuen Sie auch Privatkunden in Hochheim?',
        answer: 'Ja, neben gewerblichen Kunden bieten wir auch Dienstleistungen für Privatpersonen an – von der Hausreinigung bis zur Objektbewachung.',
      },
      {
        question: 'Arbeiten Sie mit lokalen Winzern zusammen?',
        answer: 'Wir stehen allen lokalen Unternehmen als Partner zur Verfügung, unabhängig von der Branche.',
      },
      {
        question: 'Bieten Sie auch regelmäßige Verträge an?',
        answer: 'Selbstverständlich. Viele unserer Kunden in der direkten Nachbarschaft betreuen wir im Rahmen langfristiger Vereinbarungen.',
      },
    ],
  },
  'hattersheim-am-main': {
    intro: `Hattersheim am Main liegt in unmittelbarer Nähe zu unserem Standort in Flörsheim. Als Nachbarstadt genießen Hattersheimer Kunden besonders kurze Reaktionszeiten.`,
    localContext: `Die Stadt im Main-Taunus-Kreis bietet eine Mischung aus Wohngebieten, Gewerbe und guter Infrastruktur. Die Nähe zu Frankfurt macht Hattersheim zu einem attraktiven Standort für Unternehmen verschiedener Branchen.`,
    securityScenarios: [
      'Objektschutz für Gewerbeobjekte',
      'Empfangsdienste für lokale Unternehmen',
      'Baustellenbewachung',
      'Veranstaltungssicherheit',
      'Streifendienst für Gewerbeparks',
    ],
    cleaningScenarios: [
      'Büroreinigung',
      'Reinigung von Einzelhandelsgeschäften',
      'Treppenhausreinigung',
      'Fensterreinigung',
      'Unterhaltsreinigung für Gewerbeobjekte',
    ],
    faq: [
      {
        question: 'Wie weit ist es von Flörsheim nach Hattersheim?',
        answer: 'Hattersheim ist eine unserer nächsten Nachbarstädte. Die Anfahrt dauert in der Regel nur 10-15 Minuten.',
      },
      {
        question: 'Können Sie auch im Gewerbepark Süd arbeiten?',
        answer: 'Ja, wir betreuen Kunden im gesamten Hattersheimer Stadtgebiet, einschließlich aller Gewerbegebiete.',
      },
      {
        question: 'Bieten Sie Notfall-Einsätze an?',
        answer: 'Ja, gerade in der Nachbarschaft können wir bei Notfällen besonders schnell reagieren.',
      },
      {
        question: 'Wie läuft eine erste Zusammenarbeit ab?',
        answer: 'Nach Ihrer Anfrage besichtigen wir Ihr Objekt, besprechen Ihre Anforderungen und erstellen ein individuelles Angebot.',
      },
      {
        question: 'Können Sie auch kurzfristig einspringen?',
        answer: 'Dank unserer Nähe und unserer Personalreserven können wir oft auch kurzfristige Anfragen bedienen.',
      },
    ],
  },
  'kelsterbach': {
    intro: `Kelsterbach liegt in unmittelbarer Nähe zum Frankfurter Flughafen und stellt damit besondere Anforderungen an Sicherheits- und Reinigungsdienstleistungen. Von Flörsheim aus erreichen wir die Stadt schnell.`,
    localContext: `Die flughafennahe Stadt beherbergt zahlreiche Logistikunternehmen, Speditionen und flughafenbezogene Dienstleister. Die 24/7-Wirtschaft erfordert flexible und zuverlässige Partner für Sicherheit und Reinigung.`,
    securityScenarios: [
      'Objektschutz für Logistikzentren',
      'Bewachung von Lagerflächen und Frachtbereichen',
      'Pförtnerdienste und Zutrittskontrolle',
      'Streifendienst in Gewerbegebieten',
      'Sicherheit für flughafennahe Hotels',
    ],
    cleaningScenarios: [
      'Reinigung von Logistikzentren und Lagerhallen',
      'Büroreinigung für Speditionen',
      'Hotelreinigung',
      'Unterhaltsreinigung für Gewerbeobjekte',
      'Grundreinigung bei Mieterwechsel',
    ],
    faq: [
      {
        question: 'Können Sie auch nachts und am Wochenende arbeiten?',
        answer: 'Ja, gerade in der Logistikbranche sind Schicht- und Wochenenddienste üblich. Wir passen uns Ihrem Betriebsrhythmus an.',
      },
      {
        question: 'Haben Sie Erfahrung mit Logistikunternehmen?',
        answer: 'Ja, wir betreuen verschiedene Kunden aus der Logistikbranche und kennen die besonderen Anforderungen.',
      },
      {
        question: 'Wie schnell erreichen Sie Kelsterbach?',
        answer: 'Kelsterbach erreichen wir von Flörsheim aus in etwa 15-25 Minuten, je nach Verkehrslage.',
      },
      {
        question: 'Bieten Sie auch Zugangskontrolle an?',
        answer: 'Ja, Pförtner- und Empfangsdienste mit Zutrittskontrolle gehören zu unserem Kerngeschäft.',
      },
      {
        question: 'Können Sie größere Flächen reinigen?',
        answer: 'Ja, wir verfügen über die Ausrüstung und das Personal, um auch größere Hallen und Lagerflächen effizient zu reinigen.',
      },
    ],
  },
  'darmstadt': {
    intro: `Darmstadt, die Wissenschaftsstadt im Süden des Rhein-Main-Gebiets, gehört zu unserem erweiterten Einsatzgebiet. Wir betreuen hier Kunden aus Wissenschaft, Technologie und Industrie.`,
    localContext: `Als Sitz mehrerer Hochschulen, Forschungseinrichtungen und Technologieunternehmen stellt Darmstadt besondere Anforderungen an Dienstleister. Die Mischung aus historischer Bausubstanz und modernen Campusgebäuden erfordert flexible Konzepte.`,
    securityScenarios: [
      'Objektschutz für Forschungseinrichtungen',
      'Sicherheit für Hochschulen und Campusgelände',
      'Bewachung von Technologiezentren',
      'Veranstaltungssicherheit bei wissenschaftlichen Kongressen',
      'Empfangsdienste für Institute und Unternehmen',
    ],
    cleaningScenarios: [
      'Reinigung von Laborgebäuden und Forschungseinrichtungen',
      'Büroreinigung für Technologieunternehmen',
      'Unterhaltsreinigung für Hochschulgebäude',
      'Reinigung von Kongresszentren',
      'Fensterreinigung für moderne Bürokomplexe',
    ],
    faq: [
      {
        question: 'Ist Darmstadt nicht zu weit von Flörsheim entfernt?',
        answer: 'Darmstadt erreichen wir über die A5 in etwa 35-50 Minuten. Für regelmäßige Einsätze ist das gut machbar.',
      },
      {
        question: 'Haben Sie Erfahrung mit wissenschaftlichen Einrichtungen?',
        answer: 'Ja, wir kennen die besonderen Anforderungen von Forschungseinrichtungen und arbeiten diskret und zuverlässig.',
      },
      {
        question: 'Können Sie auch Reinraum-Bereiche reinigen?',
        answer: 'Für spezielle Reinräume empfehlen wir spezialisierte Anbieter. Wir kümmern uns gerne um alle anderen Bereiche.',
      },
      {
        question: 'Bieten Sie Sicherheit für Studierendenwohnheime an?',
        answer: 'Ja, wir können auch Wohnanlagen mit Pförtner- oder Streifendiensten betreuen.',
      },
      {
        question: 'Wie läuft die Kommunikation bei größerer Entfernung?',
        answer: 'Wir arbeiten mit modernen Kommunikationsmitteln und stellen einen festen Ansprechpartner zur Seite, der alle Einsätze koordiniert.',
      },
    ],
  },
}
