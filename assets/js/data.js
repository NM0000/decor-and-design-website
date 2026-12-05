// Site content in one place. Replace demo entries / placeholder images with real ones.
// shortcut: images are Unsplash stock photos (hotlinked), swap for real D&D project photos in assets/img/.
const img = (id, w = 1200, h = 800) => `https://images.unsplash.com/photo-${id}?w=${w}&h=${h}&fit=crop&q=75&auto=format`;
const PH = {
  house1: '1600585154340-be6161a56a0c', villa: '1600596542815-ffad4c1539a9', white: '1512917774080-9991f1c4c750',
  towers: '1486406146926-c627a92ad1ab', office: '1497366216548-37526070297c', plans: '1503387762-592deb58ef4e',
  site: '1541888946425-d81bb19240f5', facade: '1487958449943-2429e8be8625', towers2: '1449157291145-7efd050a4d0e',
  towers3: '1511818966892-d7d671e672a2', living: '1600607687939-ce8a6c25118c', living2: '1618221195710-dd6b41faaea6',
  cinema: '1489599849927-2ee91cede3ba', classroom: '1580582932707-520aed937b7b', campus: '1562774053-701939374585',
  pool: '1564013799919-ab600027ffc6', modern: '1613490493576-7fde63acd811', wood: '1600566753190-17f0baa2a6c3',
  living3: '1616486338812-3dadae4b4ace', builders: '1504307651254-35680f356dfd', drafting: '1581092160562-40aa08e78837',
  lounge: '1503174971373-b1f69850bded', office2: '1497366811353-6870744d04b2', meeting: '1517502884422-41eaead166d4',
  flats: '1460317442991-0ec209397118', flats2: '1545324418-cc1a3fa10c00', studio: '1524758631624-e2822e304c36',
  room: '1600210492486-724fe5c67fb0', excavator: '1503708928676-1cb796a0891e', minimal: '1513694203232-719a280e022f',
};

const SITE = {
  phone: '+977 01-5320473',
  phoneHref: 'tel:+97715320473',
  email: 'info@decorndesign.com.np',
  address: ['Subhalaxmi Complex,', 'Samakhusi Ranibari Road,', 'Kathmandu'],
  // DEMO: '#' links. Replace each with the real profile URL before launch, or delete the line to hide that icon.
  social: [
    ['Facebook', '#'],
    ['Instagram', '#'],
    ['LinkedIn', '#'],
    ['WhatsApp', '#'], // real link format: https://wa.me/97798XXXXXXXX
  ],
  mapEmbed: 'https://www.google.com/maps?q=Subhalaxmi+Complex,+Samakhusi+Ranibari+Road,+Kathmandu&output=embed', // contact page only
  mapLink: 'https://www.google.com/maps/search/?api=1&query=Subhalaxmi+Complex,+Samakhusi+Ranibari+Road,+Kathmandu',
  // alt: describe what the real photo shows (project name and place) once real photos arrive.
  heroImages: [
    [PH.house1, 'House with a lawn and large windows (placeholder photo)'],
    [PH.modern, 'Modern house at dusk (placeholder photo)'],
    [PH.facade, 'Building facade (placeholder photo)'],
  ].map(([id, alt]) => ({ src: img(id, 1920, 1000), srcset: `${img(id, 900, 1100)} 900w, ${img(id, 1920, 1000)} 1920w`, alt })),
};

// Services: [title, short line, detail]. Shown on the services page and in the footer.
const SERVICES = [
  ['01 / Consultancy', 'Material selection, planning advice, budgeting and coordination.', 'We help you make informed decisions throughout your project, from identifying design and building requirements to selecting materials, understanding costs and coordinating with construction teams.'],
  ['02 / Architectural & Interior Design', 'Spatial planning, architectural design, interiors and technical drawings.', 'We develop spaces through site analysis, planning, spatial layouts and detailed design. Our work includes furniture layouts, interior finishes, ceiling and lighting plans, electrical and plumbing layouts, and construction drawings.'],
  ['03 / Project Supervision', 'Site inspections, quality control and construction coordination.', 'We monitor construction progress through scheduled site visits, quality assessments and technical guidance. We also assist with construction coordination and review bills of quantities to help maintain project standards.'],
  ['04 / Construction', 'Construction planning, execution and project delivery.', 'We provide construction services with attention to technical requirements, workmanship, coordination and project execution across residential, commercial, institutional and other building sectors.'],
];

// "How we work", shown on the home and services pages.
const STEPS = [
  ['Understanding the brief', 'We begin by understanding your requirements, project goals, site conditions, budget and expectations.'],
  ['Planning &amp; Concept Development', 'We explore design possibilities, develop initial concepts and establish the spatial and technical direction of the project.'],
  ['Design &amp; Documentation', 'We refine the selected design and prepare the necessary architectural, interior and engineering drawings and specifications.'],
  ['Coordination &amp; Execution', 'We coordinate with relevant professionals, contractors and construction teams to support the implementation of the design.'],
  ['Supervision &amp; Quality Review', 'Through scheduled site visits and technical reviews, we monitor work quality and progress in accordance with the agreed scope of services.'],
];

const CATEGORIES = ['Residential', 'Commercial', 'Educational', 'Cinema', 'Interior'];

// DEMO DATA: fictional projects so every page and the map have something to show.
// lat/lon place the blue marker on the Nepal map; district must match a map district name.
const PROJECTS = [
  { id: 'ranibari-residence', photos: 'wood house1 living living2', name: 'Ranibari Residence', category: 'Residential', location: 'Samakhusi, Kathmandu', district: 'Kathmandu', lat: 27.735, lon: 85.315, client: 'Private', year: 2021, status: 'Completed', program: 'Single family residence', area: '420 m²' },
  { id: 'lakeside-commercial', photos: 'towers towers3 office2 meeting', name: 'Lakeside Commercial Complex', category: 'Commercial', location: 'Lakeside, Pokhara', district: 'Kaski', lat: 28.21, lon: 83.96, client: 'Fewa Developers Pvt. Ltd.', year: 2019, status: 'Completed', program: 'Retail, offices, rooftop café', area: '3 800 m²' },
  { id: 'bharatpur-school', photos: 'campus classroom facade flats2', name: 'Bharatpur Secondary School', category: 'Educational', location: 'Bharatpur, Chitwan', district: 'Chitwan', lat: 27.68, lon: 84.43, client: 'School Management Committee', year: 2018, status: 'Completed', program: 'Classrooms, laboratories, library', area: '2 600 m²' },
  { id: 'butwal-cineplex', photos: 'cinema towers2 lounge living3', name: 'Butwal Cineplex', category: 'Cinema', location: 'Butwal, Rupandehi', district: 'Rupandehi', lat: 27.70, lon: 83.45, client: 'Siddhartha Entertainment', year: 2022, status: 'Completed', program: '3 cinema halls, food court', area: '2 100 m²' },
  { id: 'biratnagar-office', photos: 'office office2 meeting studio', name: 'Biratnagar Office Interior', category: 'Interior', location: 'Biratnagar, Morang', district: 'Morang', lat: 26.45, lon: 87.27, client: 'Private company', year: 2023, status: 'Completed', program: 'Open office, meeting rooms', area: '650 m²' },
  { id: 'lalitpur-house', photos: 'pool villa living3 room', name: 'Courtyard House', category: 'Residential', location: 'Sanepa, Lalitpur', district: 'Lalitpur', lat: 27.62, lon: 85.36, client: 'Private', year: 2020, status: 'Completed', program: 'Residence with courtyard', area: '310 m²' },
  { id: 'dhangadhi-mall', photos: 'towers2 flats excavator lounge', name: 'Dhangadhi Shopping Centre', category: 'Commercial', location: 'Dhangadhi, Kailali', district: 'Kailali', lat: 28.70, lon: 80.59, client: 'Far West Traders', year: 2024, status: 'Under construction', program: 'Retail, supermarket, parking', area: '5 200 m²' },
  { id: 'hetauda-cinema', photos: 'facade cinema minimal room', name: 'Hetauda Cinema Hall', category: 'Cinema', location: 'Hetauda, Makwanpur', district: 'Makwanpur', lat: 27.43, lon: 85.03, client: 'Private', year: 2017, status: 'Completed', program: 'Single screen cinema, 450 seats', area: '1 400 m²' },
  { id: 'nepalgunj-college', photos: 'flats2 campus classroom flats', name: 'Nepalgunj College Block', category: 'Educational', location: 'Nepalgunj, Banke', district: 'Banke', lat: 28.05, lon: 81.62, client: 'Mid-West Education Trust', year: 2016, status: 'Completed', program: 'Lecture halls, administration', area: '3 100 m²' },
].map((p, i) => ({
  ...p,
  cover: img(PH[p.photos.split(' ')[0]], 900, i % 3 === 1 ? 1200 : 650),
  coverSrcset: `${img(PH[p.photos.split(' ')[0]], 450, i % 3 === 1 ? 600 : 325)} 450w, ${img(PH[p.photos.split(' ')[0]], 900, i % 3 === 1 ? 1200 : 650)} 900w`,
  coverH: i % 3 === 1 ? 1200 : 650,
  images: p.photos.split(' ').map(k => ({ src: img(PH[k], 1400, 930), srcset: `${img(PH[k], 700, 465)} 700w, ${img(PH[k], 1400, 930)} 1400w` })),
  description: [
    `${p.name} responds to its site in ${p.location} with a clear, functional plan shaped around the people who use it every day. Natural light, cross ventilation and durable local materials guided the design from the first sketches.`,
    'The project brought architecture, interiors and engineering together from concept to construction supervision, balancing design quality, budget and technical precision.',
  ],
}));
