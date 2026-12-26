export type GalleryPhoto = {
  src: string;
  width: number;
  height: number;
  year: string;
  en: string;
  de: string;
  altEn: string;
  altDe: string;
  position?: string;
};

export const PORTRAITS: GalleryPhoto[] = [
  {
    src: '/photos/portrait-2025-github.jpg', width: 1043, height: 1400, year: '2025',
    en: 'GitHub profile portrait', de: 'GitHub-Profilporträt',
    altEn: 'Michael Banucu, portrait used on his GitHub profile, from December 2025',
    altDe: 'Michael Banucu, Porträt für sein GitHub-Profil, von Dezember 2025',
    position: '50% 75%'
  },
  {
    src: '/photos/portrait-2025.jpg', width: 1173, height: 1400, year: '2025',
    en: 'Portrait', de: 'Porträt',
    altEn: 'Michael Banucu, frontal portrait from 2025',
    altDe: 'Michael Banucu, frontales Porträt von 2025'
  },
  {
    src: '/photos/studio-2019-arms-crossed.jpg', width: 1400, height: 932, year: '2019',
    en: 'Studio, arms crossed', de: 'Studio, Arme verschränkt',
    altEn: 'Michael Banucu in the 2019 studio session, arms crossed',
    altDe: 'Michael Banucu im Studio 2019, Arme verschränkt',
    position: '60% 0%'
  },
  {
    src: '/photos/studio-2019-arms-crossed-bw.jpg', width: 1400, height: 932, year: '2019',
    en: 'Studio, arms crossed (B&W)', de: 'Studio, Arme verschränkt (S/W)',
    altEn: 'Michael Banucu in the 2019 studio session, arms crossed, black and white',
    altDe: 'Michael Banucu im Studio 2019, Arme verschränkt, Schwarz-Weiß',
    position: '60% 0%'
  },
  {
    src: '/photos/studio-2019-frontal.jpg', width: 1400, height: 932, year: '2019',
    en: 'Studio, frontal', de: 'Studio, frontal',
    altEn: 'Michael Banucu in the 2019 studio session, frontal portrait',
    altDe: 'Michael Banucu im Studio 2019, frontales Porträt',
    position: '60% 0%'
  },
  {
    src: '/photos/studio-2019-frontal-bw.jpg', width: 1400, height: 932, year: '2019',
    en: 'Studio, frontal (B&W)', de: 'Studio, frontal (S/W)',
    altEn: 'Michael Banucu in the 2019 studio session, frontal portrait, black and white',
    altDe: 'Michael Banucu im Studio 2019, frontales Porträt, Schwarz-Weiß',
    position: '60% 0%'
  },
  {
    src: '/photos/studio-2019-crop.jpg', width: 1142, height: 1400, year: '2019',
    en: 'Studio, close-up', de: 'Studio, Nahaufnahme',
    altEn: 'Michael Banucu, close-up portrait from the 2019 studio session',
    altDe: 'Michael Banucu, Nahaufnahme aus dem Studio 2019'
  },
  {
    src: '/photos/portrait-2018.jpg', width: 933, height: 1400, year: '2018',
    en: 'Application portrait', de: 'Bewerbungsporträt',
    altEn: 'Michael Banucu, application portrait from 2018',
    altDe: 'Michael Banucu, Bewerbungsporträt von 2018'
  },
  {
    src: '/photos/portrait-2016.jpg', width: 933, height: 1400, year: '2016',
    en: 'Application portrait', de: 'Bewerbungsporträt',
    altEn: 'Michael Banucu, application portrait from 2016',
    altDe: 'Michael Banucu, Bewerbungsporträt von 2016'
  },
  {
    src: '/photos/portrait-2012.jpg', width: 1094, height: 1400, year: '2012',
    en: 'Portrait', de: 'Porträt',
    altEn: 'Michael Banucu, frontal portrait from 2012',
    altDe: 'Michael Banucu, frontales Porträt von 2012',
    position: '50% 25%'
  }
];

export const CHILDHOOD: GalleryPhoto[] = [
  {
    src: '/photos/childhood-einschulung.jpg', width: 997, height: 1400, year: 'ca. 2000',
    en: 'First day of school', de: 'Einschulung',
    altEn: 'Michael Banucu on his first day of school with a Schultüte',
    altDe: 'Michael Banucu an seinem ersten Schultag mit Schultüte'
  },
  {
    src: '/photos/childhood-kindergarten.jpg', width: 941, height: 1400, year: 'ca. 1998',
    en: 'Kindergarten', de: 'Kindergarten',
    altEn: 'Michael Banucu as a child in kindergarten',
    altDe: 'Michael Banucu als Kind im Kindergarten'
  }
];
