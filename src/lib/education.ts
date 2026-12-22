export interface Education {
  slug: string;
  period: string;
  title_en: string;
  title_de: string;
  detail_en: string;
  detail_de: string;
  docs: { label: string; file: string }[];
}

export const EDUCATION: Education[] = [
  {
    slug: 'fernuni-mathematics-2027', period: '2027 –',
    title_en: 'B.Sc. Mathematics — FernUniversität Hagen, enrolled, starting 2027',
    title_de: 'B.Sc. Mathematik — FernUniversität Hagen, eingeschrieben, Start 2027',
    detail_en: 'Distance-university mathematics degree, enrolled with studies starting 2027 after earlier part-time study.',
    detail_de: 'Fernstudium Mathematik, eingeschrieben mit Studienstart 2027 nach früherem Teilzeitstudium.',
    docs: []
  },
  {
    slug: 'kit-msc', period: '10/2024 – 07/2025',
    title_en: 'M.Sc. Electrical Engineering & IT — KIT',
    title_de: 'M.Sc. Elektrotechnik & Informationstechnik — KIT',
    detail_en: 'Master studies in electrical engineering and information technology at Karlsruhe Institute of Technology.',
    detail_de: 'Masterstudium Elektrotechnik und Informationstechnik am Karlsruher Institut für Technologie.',
    docs: []
  },
  {
    slug: 'fernuni-mathematics-part-time', period: '04/2018 – 2019',
    title_en: 'B.Sc. Mathematics (part-time) — FernUniversität Hagen',
    title_de: 'B.Sc. Mathematik (Teilzeit) — FernUniversität Hagen',
    detail_en: 'Part-time distance study alongside work.',
    detail_de: 'Teilzeit-Fernstudium neben der Arbeit.',
    docs: [{ label: 'FernUniversität Hagen — Übersicht über alle Leistungen (Mathematik, 21.12.2018)', file: 'fernuni-mathe.pdf' }]
  },
  {
    slug: 'stuttgart-mathematics', period: '10/2014 – 03/2018',
    title_en: 'B.Sc. Mathematics — University of Stuttgart',
    title_de: 'B.Sc. Mathematik — Universität Stuttgart',
    detail_en: 'Mathematics studies in Stuttgart.',
    detail_de: 'Mathematikstudium in Stuttgart.',
    docs: [
      { label: 'Universität Stuttgart — Mathematik B.Sc., bisher erbrachte Leistungen (16.03.2016, 66 LP, Note 1,3)', file: 'stuttgart-mathe-bsc.pdf' },
      { label: 'Universität Stuttgart — Mathematik B.Sc., bisher erbrachte Leistungen (29.10.2016, 66 LP, Note 1,3)', file: 'stuttgart-mathe-zeugnis.pdf' }
    ]
  },
  {
    slug: 'stuttgart-physics', period: '10/2013 – 09/2016',
    title_en: 'B.Sc. Physics — University of Stuttgart',
    title_de: 'B.Sc. Physik — Universität Stuttgart',
    detail_en: 'Physics studies including laboratory practicum and Gauss-cannon projects.',
    detail_de: 'Physikstudium inklusive Laborpraktikum und Gauß-Kanonen-Projekten.',
    docs: [
      { label: 'Universität Stuttgart — Physik B.Sc., bisher erbrachte Leistungen (16.03.2016, 84 LP, Note 1,7)', file: 'stuttgart-physik-bsc.pdf' },
      { label: 'Universität Stuttgart — Physik B.Sc., bisher erbrachte Leistungen (29.10.2016, 102 LP, Note 1,8)', file: 'stuttgart-physik-zeugnis.pdf' }
    ]
  },
  {
    slug: 'stuttgart-eit', period: '10/2012 – 08/2016',
    title_en: 'B.Sc. Electrical Engineering & IT — University of Stuttgart (graduated)',
    title_de: 'B.Sc. Elektrotechnik & Informationstechnik — Universität Stuttgart (abgeschlossen)',
    detail_en: 'Graduated B.Sc.: bachelor thesis on the optimized Schwarz method in magnetostatics.',
    detail_de: 'Abgeschlossener B.Sc.: Bachelorarbeit zur optimierten Schwarz-Methode in der Magnetostatik.',
    docs: [
      { label: 'Universität Stuttgart — Zeugnis über die Bachelorprüfung Elektrotechnik und Informationstechnik (19.08.2016, 180 LP, Gesamtnote gut 2,1)', file: 'stuttgart-eit-bachelorzeugnis.pdf' },
      { label: 'Universität Stuttgart — Urkunde Bachelor of Science (B.Sc.) Elektrotechnik und Informationstechnik (19.08.2016)', file: 'stuttgart-eit-urkunde.pdf' },
      { label: 'Universität Stuttgart — Elektrotechnik und Informationstechnik B.Sc., bisher erbrachte Leistungen (16.03.2016, 141 LP, Note 1,9)', file: 'bsc-eit-stuttgart.pdf' },
      { label: 'Universität Stuttgart — Elektrotechnik und Informationstechnik B.Sc., bisher erbrachte Leistungen (29.10.2016, 180 LP, Note 2,1, inkl. Bachelorarbeit)', file: 'stuttgart-eit-zeugnis.pdf' }
    ]
  },
  {
    slug: 'abitur-pforzheim', period: '09/2009 – 06/2012',
    title_en: 'Technisches Gymnasium Pforzheim (Abitur)',
    title_de: 'Technisches Gymnasium Pforzheim (Abitur)',
    detail_en: 'Technical secondary school, Abitur.',
    detail_de: 'Technisches Gymnasium, Abitur.',
    docs: [{ label: 'Zeugnis Abitur, Technisches Gymnasium Pforzheim', file: 'zeugnis-abitur.pdf' }]
  }
];
