export interface Job {
  slug: string;
  period: string;
  title_en: string;
  title_de: string;
  summary_en: string;
  summary_de: string;
  detail_en: string;
  detail_de: string;
  docs: { label: string; file: string }[];
}

export const JOBS: Job[] = [
  {
    slug: 'bmw-megist',
    period: '05/2023 – 02/2024',
    title_en: 'Specialist E/E Architecture — BMW AG, Munich (via MEGIST GmbH)',
    title_de: 'Spezialist E/E Architektur — BMW AG, München (über MEGIST GmbH)',
    summary_en: 'Python/Bash scripting, Unreal Engine 5 simulation environment for data generation, CAN-bus recording hardware (X2E Xoraya N4000, Vector VN1640A), Arduino Mega 2560 + MCP2515.',
    summary_de: 'Python-/Bash-Skripte, Unreal-Engine-5-Simulationsumgebung zur Datengenerierung, CAN-Bus-Aufzeichnungshardware (X2E Xoraya N4000, Vector VN1640A), Arduino Mega 2560 + MCP2515.',
    detail_en: 'E/E architecture specialist for BMW AG in Munich via MEGIST: Python and Bash scripts, a realistic Unreal Engine 5 simulation environment for data generation, configuration of X2E Xoraya N4000 and Vector VN1640A hardware for recording and analysing CAN-bus signals, and an Arduino Mega 2560 with Ethernet Shield and MCP2515 controlling in-car data-recording hardware energy-efficiently.',
    detail_de: 'Spezialist E/E Architektur für die BMW AG in München über MEGIST: Python- und Bash-Skripte, realitätsnahe Unreal-Engine-5-Simulationsumgebung zur Datengenerierung, Konfiguration von X2E Xoraya N4000 und Vector VN1640A zur Aufzeichnung und Analyse von CAN-Bus-Signalen, Arduino Mega 2560 mit Ethernet Shield und MCP2515 zur energieeffizienten Steuerung von Daten-Aufzeichnungshardware im Auto.',
    docs: [{ label: 'Arbeitszeugnis MEGIST GmbH (BMW)', file: 'arbeitszeugnis-megist-bmw.pdf' }]
  },
  {
    slug: 'vector-informatik',
    period: '11/2017 – 03/2019',
    title_en: 'Software Development Engineer, Process Tools — Vector Informatik GmbH, Stuttgart',
    title_de: 'Softwareentwicklungsingenieur, Process Tools — Vector Informatik GmbH, Stuttgart',
    summary_en: 'eASEE/ELEKTRA product solutions: C#/C++ client, Java server, SQL/PL-SQL database; test & verification, requirements reviews; introduced SCRUM into ELEKTRA development.',
    summary_de: 'Produktlösungen auf Basis von eASEE/ELEKTRA: C#/C++-Client, Java-Server, SQL/PL-SQL-Datenbank; Test und Verifikation, Anforderungs-Reviews; SCRUM in der ELEKTRA-Entwicklung eingeführt.',
    detail_en: 'Process Tools department: product solutions based on the eASEE process tool, mapping customer processes and requirements onto eASEE and ELEKTRA; test specifications, issue analysis and test execution; requirements specification and review; ELEKTRA features implemented and tested in the C#/C++ client, Java server and SQL/PL-SQL database; introduced SCRUM into ELEKTRA development.',
    detail_de: 'Abteilung Process Tools: Produktlösungen auf Basis des Prozesswerkzeugs eASEE, Abbildung von Kundenprozessen und Anforderungen auf eASEE und ELEKTRA; Testspezifikationen, Issue-Analyse und Testdurchführung; Anforderungsspezifikation und Review; ELEKTRA-Features im C#/C++-Client, Java-Server und in der SQL/PL-SQL-Datenbank; SCRUM in der ELEKTRA-Entwicklung eingeführt.',
    docs: [{ label: 'Arbeitszeugnis Vector Informatik', file: 'arbeitszeugnis-vector.pdf' }]
  },
  {
    slug: 'kieburg',
    period: '07/2019 – 09/2020',
    title_en: 'Scientific-Technical Employee, Software / Image Recognition — Laser-Mikrotechnologie Dr. Kieburg GmbH, Berlin',
    title_de: 'Wissenschaftlich-technischer Mitarbeiter, Software / Bilderkennung — Laser-Mikrotechnologie Dr. Kieburg GmbH, Berlin',
    summary_en: 'Machine-specific .NET software and MultiCAM CAD tool in VB.NET for laser micromachining; testing on machines, commissioning, test setups for process development.',
    summary_de: 'Maschinenspezifische .NET-Software und CAD-Werkzeug MultiCAM in VB.NET für Lasermikrobearbeitung; Tests an den Maschinen, Inbetriebnahme, Versuchsaufbauten zur Prozessentwicklung.',
    detail_en: 'Software development and image-recognition processes: design and implementation of machine-specific .NET software including the MultiCAM CAD tool in VB.NET, software testing on the laser machines, commissioning support, maintenance of existing programs, and test programs and experimental setups for concept validation and process development.',
    detail_de: 'Entwicklung und Programmierung Software/Bilderkennungsprozesse: Entwurf und Umsetzung maschinenspezifischer .NET-Software inklusive CAD-Werkzeug MultiCAM in VB.NET, Softwaretests an den Lasermaschinen, Unterstützung bei der Inbetriebnahme, Wartung bestehender Programme sowie Testprogramme und Versuchsaufbauten zur Konzeptvalidierung und Prozessentwicklung.',
    docs: [{ label: 'Arbeitszeugnis Laser-Mikrotechnologie Dr. Kieburg', file: 'arbeitszeugnis-kieburg.pdf' }]
  },
  {
    slug: 'tesla-rental',
    period: '10/2019 – 03/2023',
    title_en: 'Founder — Tesla Model 3 rental, Berlin (one-man company)',
    title_de: 'Gründer — Tesla-Model-3-Vermietung, Berlin (Einzelunternehmen)',
    summary_en: 'Full-stack: website, booking forms, PHP form handling, LaTeX-generated contracts and invoices.',
    summary_de: 'Full-Stack: Website, Buchungsformulare, PHP-Formularverarbeitung, mit LaTeX generierte Verträge und Rechnungen.',
    detail_en: 'One-man company renting a Tesla Model 3 in Berlin: Google Business website, Jotform booking, PHP form handling, contracts and invoices generated with LaTeX.',
    detail_de: 'Einzelunternehmen zur Vermietung eines Tesla Model 3 in Berlin: Google-Business-Website, Jotform-Buchung, PHP-Formulare, Verträge und Rechnungen mit LaTeX.',
    docs: []
  },
  {
    slug: 'sensor-gui',
    period: '03/2020 – 05/2020',
    title_en: 'Real-time sensor GUI for a milling machine',
    title_de: 'Echtzeit-Sensor-GUI für eine Fräsmaschine',
    summary_en: 'C# / WPF + Win2D visualisation of high-rate real-time measurement data.',
    summary_de: 'Visualisierung hochratiger Echtzeit-Messdaten mit C# / WPF + Win2D.',
    detail_en: 'Real-time GUI analysing large amounts of sensor data from a milling machine: C#, WPF, Win2D, Git.',
    detail_de: 'Echtzeit-GUI zur Analyse großer Sensordatenmengen einer Fräsmaschine: C#, WPF, Win2D, Git.',
    docs: []
  },
  {
    slug: 'amazon-flex',
    period: '2021 – 2022',
    title_en: 'Amazon Flex Block Grabber (Android)',
    title_de: 'Amazon Flex Block Grabber (Android)',
    summary_en: 'Kotlin, Android Studio.',
    summary_de: 'Kotlin, Android Studio.',
    detail_en: 'Android app in Kotlin (Android Studio) automating Amazon Flex block grabbing.',
    detail_de: 'Android-App in Kotlin (Android Studio) zur Automatisierung des Amazon-Flex-Block-Grabbings.',
    docs: []
  }
];
