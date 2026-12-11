export interface PersonPortrait {
  src: string;
  alt: string;
  width: number;
  height: number;
  position?: string;
  scale?: number;
  origin?: string;
}

export interface PersonAffiliation {
  institution: string;
  country: string;
  website?: string;
}

export interface Person {
  id: string;
  name: string;
  affiliations: PersonAffiliation[];
  role?: string;
  bio?: string;
  portrait?: PersonPortrait;
  website?: string;
}

export interface ProgrammeSession {
  time: string;
  title: string;
  type: 'keynote' | 'invited' | 'contributed' | 'break' | 'other';
  speakers?: string[];
  location?: string;
}

export interface ProgrammeDay {
  date: string;
  label: string;
  sessions: ProgrammeSession[];
}

export interface ExternalLink {
  label: string;
  url: string;
}

export interface Institution {
  id: string;
  name: string;
  website: string;
  logo: {
    src: string;
    width: number;
    height: number;
  };
}

const institutions = {
  uc: {
    id: 'uc',
    name: 'Pontificia Universidad Católica de Chile',
    website: 'https://www.uc.cl/',
    logo: { src: '/assets/institutions/uc-chile.svg', width: 609, height: 235 },
  },
  ubb: {
    id: 'ubb',
    name: 'Universidad del Bío-Bío',
    website: 'https://www.ubiobio.cl/',
    logo: { src: '/assets/institutions/ubb.png', width: 1248, height: 823 },
  },
  anid: {
    id: 'anid',
    name: 'Agencia Nacional de Investigación y Desarrollo (ANID)',
    website: 'https://anid.gob.cl/',
    logo: { src: '/assets/institutions/anid-minciencia.svg', width: 471, height: 253 },
  },
} satisfies Record<string, Institution>;

export interface VisitorInformationSection {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  status: 'Current guidance' | 'Details forthcoming';
  links: ExternalLink[];
}

const keynoteCount = 5;
const invitedCount = 10;

export const site = {
  conference: 'III METMA LATAM 2027',
  title: 'Latin American Conference on Spatio-Temporal Modelling',
  date: '1–3 September 2027',
  startDate: '2027-09-01',
  endDateExclusive: '2027-09-04',
  timeZone: 'America/Santiago',
  location: 'Santiago, Chile',
  venue: {
    name: 'Faculty of Mathematics',
    institution: 'Pontificia Universidad Católica de Chile',
    campus: 'San Joaquín Campus',
    address: 'Av. Vicuña Mackenna 4860, Macul, Santiago, Chile',
    mapEmbedUrl: 'https://www.google.com/maps?q=Facultad%20de%20Matem%C3%A1ticas%20UC%2C%20Av.%20Vicu%C3%B1a%20Mackenna%204860%2C%20Macul%2C%20Santiago%2C%20Chile&output=embed',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Facultad%20de%20Matem%C3%A1ticas%20UC%20Av.%20Vicu%C3%B1a%20Mackenna%204860%20Macul%20Santiago%20Chile',
  },
  programme: {
    stats: [
      { value: keynoteCount, label: 'Keynote Speakers' },
      { value: invitedCount, label: 'Invited Speakers' },
    ],
    days: [] as ProgrammeDay[],
  },
  speakers: {
    keynoteCount,
    invitedCount,
    keynote: [
      {
        id: 'elias-krainski',
        name: 'Elias Krainski',
        affiliations: [{
          institution: 'King Abdullah University of Science and Technology (KAUST)',
          country: 'Saudi Arabia',
          website: 'https://cemse.kaust.edu.sa/profiles/elias-teixeira-krainski',
        }],
        portrait: {
          src: '/assets/people/speakers/elias-krainski.webp',
          alt: 'Portrait of Elias Krainski',
          width: 1280,
          height: 720,
          scale: 1.7,
          origin: '50% 22%',
        },
      },
      {
        id: 'victor-de-oliveira',
        name: 'Victor De Oliveira',
        affiliations: [{
          institution: 'The University of Texas at San Antonio',
          country: 'United States',
          website: 'https://caicc.utsa.edu/faculty/profiles/de-oliveira-victor.html',
        }],
        portrait: {
          src: '/assets/people/speakers/victor-de-oliveira.png',
          alt: 'Portrait of Victor De Oliveira',
          width: 399,
          height: 500,
          position: 'center top',
        },
      },
      {
        id: 'moreno-bevilacqua',
        name: 'Moreno Bevilacqua',
        affiliations: [
          {
            institution: 'Universidad Adolfo Ibáñez (UAI)',
            country: 'Chile',
            website: 'https://www.uai.cl/profesores/ingenieria-y-ciencias/moreno-bevilacqua',
          },
          {
            institution: 'Ca’ Foscari University of Venice',
            country: 'Italy',
            website: 'https://www.unive.it/data/people/25678903',
          },
        ],
        portrait: {
          src: '/assets/people/speakers/moreno-bevilacqua.jpg',
          alt: 'Portrait of Moreno Bevilacqua',
          width: 220,
          height: 220,
          position: 'center top',
        },
      },
      {
        id: 'reinhard-furrer',
        name: 'Reinhard Furrer',
        affiliations: [{
          institution: 'University of Zurich',
          country: 'Switzerland',
          website: 'https://dm3l.uzh.ch/person/furrer/main',
        }],
        portrait: {
          src: '/assets/people/speakers/reinhard-furrer.jpg',
          alt: 'Portrait of Reinhard Furrer',
          width: 400,
          height: 400,
          position: 'center top',
        },
      },
      {
        id: 'amanda-lenzi',
        name: 'Amanda Lenzi',
        affiliations: [{
          institution: 'University of Edinburgh',
          country: 'United Kingdom',
          website: 'https://www.research.ed.ac.uk/en/persons/amanda-lenzi/',
        }],
        portrait: {
          src: '/assets/people/speakers/amanda-lenzi.jpg',
          alt: 'Portrait of Amanda Lenzi',
          width: 2048,
          height: 2048,
        },
      },
    ] as Person[],
    invited: [
      {
        id: 'aaron-ellison',
        name: 'Aaron Ellison',
        affiliations: [{
          institution: 'Harvard University, Harvard Forest',
          country: 'United States',
          website: 'https://harvardforest.fas.harvard.edu/about/people/aaron-ellison/',
        }],
        portrait: {
          src: '/assets/people/speakers/aaron-ellison.jpg',
          alt: 'Portrait of Aaron Ellison',
          width: 585,
          height: 390,
          position: 'center top',
        },
      },
      {
        id: 'carlos-diaz-avalos',
        name: 'Carlos Díaz Ávalos',
        affiliations: [{
          institution: 'Universidad Nacional Autónoma de México (UNAM), IIMAS',
          country: 'Mexico',
          website: 'https://www.iimas.unam.mx/directorio?idsis=19',
        }],
        portrait: {
          src: '/assets/people/speakers/carlos-diaz-avalos.jpg',
          alt: 'Portrait of Carlos Díaz Ávalos',
          width: 600,
          height: 600,
          position: 'center top',
        },
      },
      {
        id: 'fernanda-de-bastiani',
        name: 'Fernanda de Bastiani',
        affiliations: [{
          institution: 'Universidade Federal de Pernambuco',
          country: 'Brazil',
          website: 'https://www.ufpe.br/dep-estatistica/corpo-docente',
        }],
        portrait: {
          src: '/assets/people/speakers/fernanda-de-bastiani.jpg',
          alt: 'Portrait of Fernanda de Bastiani',
          width: 1500,
          height: 2000,
          position: 'center 28%',
        },
      },
      {
        id: 'fernando-quintana',
        name: 'Fernando Quintana',
        affiliations: [{
          institution: 'Pontificia Universidad Católica de Chile',
          country: 'Chile',
          website: 'https://www.mat.uc.cl/personas/perfil/quintana',
        }],
        portrait: {
          src: '/assets/people/speakers/fernando-quintana.jpg',
          alt: 'Portrait of Fernando Quintana',
          width: 225,
          height: 300,
          position: 'center top',
        },
      },
      {
        id: 'francisco-rodriguez-cortes',
        name: 'Francisco Rodríguez Cortés',
        affiliations: [{
          institution: 'Universidad Nacional de Colombia',
          country: 'Colombia',
          website: 'https://fjrodriguezcortes.wordpress.com/',
        }],
        portrait: {
          src: '/assets/people/speakers/francisco-rodriguez-cortes.png',
          alt: 'Portrait of Francisco Rodríguez Cortés',
          width: 400,
          height: 248,
          position: 'center top',
        },
      },
      {
        id: 'marcos-prates',
        name: 'Marcos Prates',
        affiliations: [{
          institution: 'Universidade Federal de Minas Gerais',
          country: 'Brazil',
          website: 'https://www.crisp.ufmg.br/marcos-oliveira-prates/',
        }],
        portrait: {
          src: '/assets/people/speakers/marcos-prates.jpg',
          alt: 'Portrait of Marcos Prates',
          width: 960,
          height: 960,
          scale: 1.25,
          origin: '50% 20%',
        },
      },
      {
        id: 'martha-bohorquez',
        name: 'Martha Bohórquez',
        affiliations: [{
          institution: 'Universidad Nacional de Colombia',
          country: 'Colombia',
          website: 'https://ciencias.bogota.unal.edu.co/docente/martha-patricia-bohorquez-castaneda/',
        }],
        portrait: {
          src: '/assets/people/speakers/martha-bohorquez.jpg',
          alt: 'Portrait of Martha Bohórquez',
          width: 600,
          height: 600,
          scale: 1.25,
          origin: '50% 25%',
        },
      },
      {
        id: 'ronny-vallejos',
        name: 'Ronny Vallejos',
        affiliations: [{
          institution: 'Universidad Técnica Federico Santa María',
          country: 'Chile',
          website: 'https://matematica.usm.cl/ronny-vallejos/',
        }],
        portrait: {
          src: '/assets/people/speakers/ronny-vallejos.png',
          alt: 'Portrait of Ronny Vallejos',
          width: 1000,
          height: 996,
          scale: 1.45,
          origin: '50% 28%',
        },
      },
      {
        id: 'xavier-emery',
        name: 'Xavier Emery',
        affiliations: [{
          institution: 'Universidad de Chile',
          country: 'Chile',
          website: 'https://minas.uchile.cl/academicos/jornada-completa#4',
        }],
        portrait: {
          src: '/assets/people/speakers/xavier-emery.png',
          alt: 'Portrait of Xavier Emery',
          width: 400,
          height: 400,
          position: 'center top',
        },
      },
      {
        id: 'zaida-quiroz-cornejo',
        name: 'Zaida Jesús Quiroz Cornejo',
        affiliations: [{
          institution: 'Pontificia Universidad Católica del Perú',
          country: 'Peru',
          website: 'https://www.pucp.edu.pe/profesor/zaida-quiroz-cornejo',
        }],
        portrait: {
          src: '/assets/people/speakers/zaida-quiroz-cornejo.jpg',
          alt: 'Portrait of Zaida Jesús Quiroz Cornejo',
          width: 1920,
          height: 1080,
          position: 'center top',
        },
      },
    ] as Person[],
  },
  committees: {
    organizing: [
      {
        id: 'eloy-alvarado',
        name: 'Eloy Alvarado',
        affiliations: [{
          institution: 'Pontificia Universidad Católica de Chile',
          country: 'Chile',
          website: 'https://www.mat.uc.cl/personas/perfil/eloy.alvarado',
        }],
      },
      {
        id: 'jonathan-acosta',
        name: 'Jonathan Acosta',
        affiliations: [{
          institution: 'Pontificia Universidad Católica de Chile',
          country: 'Chile',
          website: 'https://www.mat.uc.cl/personas/perfil/jonathan.acosta',
        }],
      },
      {
        id: 'christian-caamano-carrillo',
        name: 'Christian Caamaño-Carrillo',
        affiliations: [{
          institution: 'Universidad del Bío-Bío',
          country: 'Chile',
          website: 'https://www.ciencias.ubiobio.cl/ing_estadistica/docentes.html',
        }],
      },
      {
        id: 'ronny-vallejos',
        name: 'Ronny Vallejos',
        affiliations: [{
          institution: 'Universidad Técnica Federico Santa María',
          country: 'Chile',
          website: 'https://matematica.usm.cl/ronny-vallejos/',
        }],
      },
      {
        id: 'jorge-mateu',
        name: 'Jorge Mateu',
        affiliations: [{
          institution: 'Universitat Jaume I',
          country: 'Spain',
          website: 'https://mateu.uji.es/',
        }],
      },
    ] as Person[],
    scientific: [
      {
        id: 'daira-velandia',
        name: 'Daira Velandia',
        affiliations: [{
          institution: 'Universidad de Valparaíso',
          country: 'Chile',
          website: 'https://ceacc-uv.cl/equipo-investigadores/daira-velandia-munoz-2/',
        }],
      },
      {
        id: 'francisco-cuevas',
        name: 'Francisco Cuevas',
        affiliations: [{
          institution: 'Universidad Técnica Federico Santa María',
          country: 'Chile',
          website: 'https://matematica.usm.cl/cuevas-francisco/',
        }],
      },
      {
        id: 'guillermo-ferreira',
        name: 'Guillermo Ferreira',
        affiliations: [{
          institution: 'Universidad de Concepción',
          country: 'Chile',
          website: 'https://estadistica.udec.cl/academico-udec-participa-en-investigacion-que-mejora-la-prediccion-de-la-volatilidad-en-los-mercados-financieros/',
        }],
      },
      {
        id: 'lucas-da-cunha',
        name: 'Lucas Da Cunha',
        affiliations: [{
          institution: 'Pontificia Universidad Católica de Chile',
          country: 'Chile',
          website: 'https://www.mat.uc.cl/personas/perfil/lucas.dacunha',
        }],
      },
      {
        id: 'moreno-bevilacqua',
        name: 'Moreno Bevilacqua',
        affiliations: [{
          institution: 'Universidad Adolfo Ibáñez',
          country: 'Chile',
          website: 'https://www.uai.cl/profesores/ingenieria-y-ciencias/moreno-bevilacqua',
        }],
      },
    ] as Person[],
  },
  visitorInformation: {
    verifiedOn: '18 August 2026',
    sections: [
      {
        id: 'airport',
        eyebrow: 'Arriving in Santiago',
        title: 'From Santiago Airport',
        description: 'Santiago is served by Arturo Merino Benítez International Airport (SCL). On arrival, use the authorized ground-transport counters inside the terminal. Conference-specific transfer recommendations will be confirmed closer to the meeting.',
        status: 'Current guidance',
        links: [
          { label: 'Official airport transport', url: 'https://www.nuevopudahuel.cl/fromairport?language=en' },
        ],
      },
      {
        id: 'public-transport',
        eyebrow: 'Public transport',
        title: 'Metro to San Joaquín',
        description: 'San Joaquín Campus is directly opposite San Joaquín station on Metro Line 5. The Faculty of Mathematics recommends using the pedestrian footbridge when crossing from the station to the campus.',
        status: 'Current guidance',
        links: [
          { label: 'Faculty directions', url: 'https://www.mat.uc.cl/llegar-al-campus.html?lang=en' },
          { label: 'UC campus information', url: 'https://infraestructura.uc.cl/administracion-y-servicios/administracion-campus/campus-san-joaquin' },
        ],
      },
      {
        id: 'campus-access',
        eyebrow: 'On campus',
        title: 'Finding the Faculty',
        description: 'The pedestrian entrance is at Av. Vicuña Mackenna 4860. The conference building, room locations and on-site check-in instructions will be published after the venue plan is finalized.',
        status: 'Details forthcoming',
        links: [
          { label: 'San Joaquín Campus map', url: 'https://asuntosestudiantiles.uc.cl/documentos/mapa-campus-san-joaquin/' },
        ],
      },
      {
        id: 'accessibility',
        eyebrow: 'Accessibility',
        title: 'Planning an accessible visit',
        description: 'Step-free routes, room access, reserved seating and the conference assistance contact will be documented once the final rooms are confirmed. Santiago Airport currently offers a complimentary mobility-assistance service that can be requested before travel.',
        status: 'Details forthcoming',
        links: [
          { label: 'Airport mobility assistance', url: 'https://www.nuevopudahuel.cl/mobility-assistance?language=en' },
        ],
      },
      {
        id: 'accommodation',
        eyebrow: 'Where to stay',
        title: 'Accommodation areas',
        description: 'Providencia and central Santiago provide broad accommodation options and public-transport connections. A curated hotel shortlist, any negotiated rates and booking deadlines will be published after agreements are confirmed.',
        status: 'Details forthcoming',
        links: [
          { label: 'Providencia visitor overview', url: 'https://chile.travel/en/blog/neighborhoods-of-santiago-walking-the-capitals-best-spots/' },
          { label: 'Official Santiago accommodation directory', url: 'https://www.santiagoturismo.cl/en/accommodation/' },
        ],
      },
    ] as VisitorInformationSection[],
  },
  callForPapers: {
    dates: [
      { label: 'Submissions open', date: '2027-01-02', display: '2 January 2027' },
      { label: 'Submission deadline', date: '2027-06-15', display: '15 June 2027' },
    ],
  },
  registration: {
    earlyDeadline: { label: 'Early registration deadline', date: '2027-06-30', display: '30 June 2027' },
    fees: [
      { category: 'General public', early: 200, regular: 250 },
      { category: 'Students', early: 50, regular: 75 },
    ],
  },
  organizers: [institutions.uc],
  sponsors: [institutions.uc, institutions.ubb, institutions.anid],
  navigation: [
    { label: 'Home', href: '/' },
    { label: 'Programme', href: '/programme' },
    { label: 'Speakers', href: '/speakers' },
    { label: 'Call for Papers', href: '/call-for-papers' },
    { label: 'Registration', href: '/registration' },
    { label: 'Committees', href: '/committees' },
    { label: 'Venue', href: '/venue' },
  ],
};
