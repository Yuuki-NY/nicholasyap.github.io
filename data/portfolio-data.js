/* ── SINGLE SOURCE OF TRUTH: PROJECTS, EXPERIENCES, MAP_LOCATIONS ── */

export const PROJECT_DISCIPLINES = [
  'ALL',
  'ROBOTICS',
  'AEROSPACE',
  'CONTROLS',
  'SOFT ROBOTICS'
];

export const PROJECTS = [
  {
    id: 'project-01-slug',
    index: '01',
    title: 'Project 01 Title — Robotics & Mechatronics',
    discipline: 'ROBOTICS',
    year: '2025 – 2026',
    cardImg: 'images/aboutme-00.jpg',
    summary: 'Short 1–2 sentence card summary of what you built, how it works, and the key hardware/software outcome.',
    motivation: 'Why you started this project, what problem or curiosity drove it, and what you wanted to test or learn.',
    meta: [
      { label: 'Role', value: 'Your Role' },
      { label: 'Key Metric', value: 'e.g. 500 Hz Loop / Custom PCB' },
      { label: 'Status', value: 'Completed / Prototype' }
    ],
    tags: ['Tag 1', 'Tag 2', 'Embedded C++', 'CAD'],
    images: [
      { src: 'images/aboutme-00.jpg', label: 'Gallery Photo 01 — Replace with project photo' },
      { src: 'images/aboutme-00.jpg', label: 'Gallery Photo 02 — Replace with detail/CAD shot' }
    ],
    sections: [
      {
        label: 'Mechanical & Electrical Architecture',
        img: 'images/aboutme-00.jpg',
        imgCaption: 'Replace with subsystem photo or CAD render',
        imgPosition: 'center center',
        body: 'Describe sub-assemblies, actuator/sensor choices, power/wiring layout, and trade-offs made during iteration.'
      }
    ],
    stlPath: null,
    video: null,
    links: [
      { label: 'GitHub', url: 'https://github.com/Yuuki-NY' }
    ]
  },
  {
    id: 'project-02-slug',
    index: '02',
    title: 'Project 02 Title — Controls & Instrumentation',
    discipline: 'CONTROLS',
    year: '2025',
    cardImg: 'images/aboutme-00.jpg',
    summary: 'Short 1–2 sentence card summary covering your control loop, sensing/telemetry, and test results.',
    motivation: 'Explain the control challenge, disturbance/response goal, or testing bottleneck you wanted to solve.',
    meta: [
      { label: 'Discipline', value: 'Controls & Instrumentation' },
      { label: 'Interface', value: 'Serial / Telemetry' }
    ],
    tags: ['PID / State Space', 'Telemetry', 'Python', 'Firmware'],
    images: [
      { src: 'images/aboutme-00.jpg', label: 'Gallery Photo 01 — Replace with test bench image' }
    ],
    sections: [],
    stlPath: null,
    video: null,
    links: [
      { label: 'GitHub', url: 'https://github.com/Yuuki-NY' }
    ]
  },
  {
    id: 'project-03-slug',
    index: '03',
    title: 'Project 03 Title — Aerospace & Structures',
    discipline: 'AEROSPACE',
    year: '2024 – 2025',
    cardImg: 'images/aboutme-00.jpg',
    summary: 'Short 1–2 sentence card summary of structural design, mass/stiffness optimization, or payload/avionics integration.',
    motivation: 'What design constraints, loads, or packaging requirements shaped this build.',
    meta: [
      { label: 'Focus', value: 'Structural CAD & Validation' },
      { label: 'Deliverable', value: 'Assembly & Test Data' }
    ],
    tags: ['CAD', 'Structural Design', 'FEA', 'Prototyping'],
    images: [
      { src: 'images/aboutme-00.jpg', label: 'Gallery Photo 01 — Replace with assembly image' }
    ],
    sections: [],
    stlPath: null,
    video: null,
    links: [
      { label: 'GitHub', url: 'https://github.com/Yuuki-NY' }
    ]
  },
  {
    id: 'project-04-slug',
    index: '04',
    title: 'Project 04 Title — Soft Robotics',
    discipline: 'SOFT ROBOTICS',
    year: '2024',
    cardImg: 'images/aboutme-00.jpg',
    summary: 'Short 1–2 sentence card summary of compliant geometry, actuation method, and grasping/interaction tests.',
    motivation: 'Why passive compliance or soft actuation fit this problem and what failure modes you iterated through.',
    meta: [
      { label: 'Focus', value: 'Compliant Mechanisms' },
      { label: 'Actuation', value: 'Actuation Type' }
    ],
    tags: ['Soft Robotics', 'Compliance', '3D Printing', 'Testing'],
    images: [
      { src: 'images/aboutme-00.jpg', label: 'Gallery Photo 01 — Replace with prototype image' }
    ],
    sections: [],
    stlPath: null,
    video: null,
    links: [
      { label: 'GitHub', url: 'https://github.com/Yuuki-NY' }
    ]
  }
];

export const EXPERIENCES = [
  {
    id: 'exp-01-slug',
    tabLabel: 'Role / Team 01',
    tabOrg: 'Organization Name',
    role: 'Full Role Title — Organization Name',
    period: 'Month Year – Month Year',
    bullets: [
      'Concrete engineering accomplishment #1 with system, tooling, or design detail.',
      'Concrete engineering accomplishment #2 with testing, iteration, or measurable impact.',
      'Cross-functional collaboration or integration highlight.'
    ],
    photos: [
      { src: 'images/aboutme-00.jpg', caption: 'Experience photo 01 — Replace with real photo' },
      { src: 'images/aboutme-00.jpg', caption: 'Experience photo 02 — Replace with CAD or field shot' }
    ]
  },
  {
    id: 'exp-02-slug',
    tabLabel: 'Role / Team 02',
    tabOrg: 'Organization Name',
    role: 'Full Role Title — Organization Name',
    period: 'Month Year – Month Year',
    bullets: [
      'Concrete engineering accomplishment #1.',
      'Concrete engineering accomplishment #2.'
    ],
    photos: [
      { src: 'images/aboutme-00.jpg', caption: 'Experience photo 01 — Replace with real photo' }
    ]
  }
];

export const MAP_LOCATIONS = [
  { id: 1,   name: 'Vancouver, Canada',            type: 'lived',   lon: -123.1207, lat: 49.2827,  note: 'Stayed for 6+ years' },
  { id: 2,   name: 'Edmonton, Canada',             type: 'lived',   lon: -113.4909, lat: 53.5461,  note: 'Stayed for 9 years' },
  { id: 3,   name: 'Toronto, Canada',              type: 'lived',   lon: -79.3832,  lat: 43.6532,  note: 'Stayed for 4 months' },
  { id: 4,   name: 'Oslo, Norway',                 type: 'lived',   lon: 10.7522,   lat: 59.9139,  note: 'Stayed for 1.5 years' },
  { id: 5,   name: 'Seoul, South Korea',           type: 'lived',   lon: 126.9780,  lat: 37.5665,  note: 'Stayed for 1 year' },
  { id: 6,   name: 'Al Khobar, Saudi Arabia',      type: 'lived',   lon: 50.2083,   lat: 26.2172,  note: 'Stayed for 2.5 years' },
  { id: 7,   name: 'Kuwait City, Kuwait',          type: 'lived',   lon: 47.9783,   lat: 29.3759,  note: 'Stayed for 2 years' },
  { id: 8,   name: 'London, UK',                   type: 'visited', lon: -0.1276,   lat: 51.5074,  note: 'Travels' },
  { id: 9,   name: 'Montreal, Canada',             type: 'visited', lon: -73.5673,  lat: 45.5017,  note: 'Travels' },
  { id: 10,  name: 'Quebec City, Canada',          type: 'visited', lon: -71.2080,  lat: 46.8139,  note: 'Travels' },
  { id: 11,  name: 'Calgary, Canada',              type: 'visited', lon: -114.0719, lat: 51.0447,  note: 'Travels' },
  { id: 12,  name: 'Ottawa, Canada',               type: 'visited', lon: -75.6972,  lat: 45.4215,  note: 'Travels' },
  { id: 13,  name: 'Revelstoke, Canada',           type: 'visited', lon: -118.1957, lat: 50.9981,  note: 'Travels' },
  { id: 14,  name: 'Halifax, Canada',              type: 'visited', lon: -63.5752,  lat: 44.6488,  note: 'Travels' },
  { id: 15,  name: 'Pelee Island, Canada',         type: 'visited', lon: -82.6667,  lat: 41.7400,  note: 'Travels' },
  { id: 16,  name: 'Salmon Arm, Canada',           type: 'visited', lon: -119.2714, lat: 50.6965,  note: 'Travels' },
  { id: 17,  name: 'Charlottetown, Canada',        type: 'visited', lon: -63.1311,  lat: 46.2382,  note: 'Travels' },
  { id: 18,  name: 'Fredericton, Canada',          type: 'visited', lon: -66.6431,  lat: 45.9636,  note: 'Travels' },
  { id: 19,  name: 'Moncton, Canada',              type: 'visited', lon: -64.7782,  lat: 46.0878,  note: 'Travels' },
  { id: 20,  name: 'Cape Breton Island, Canada',   type: 'visited', lon: -60.7167,  lat: 46.1500,  note: 'Travels' },
  { id: 21,  name: 'Kamloops, Canada',             type: 'visited', lon: -120.3273, lat: 50.6745,  note: 'Travels' },
  { id: 22,  name: 'Hamilton, Canada',             type: 'visited', lon: -79.8711,  lat: 43.2557,  note: 'Travels' },
  { id: 23,  name: 'Victoria, Canada',             type: 'visited', lon: -123.3656, lat: 48.4284,  note: 'Travels' },
  { id: 24,  name: 'Nanaimo, Canada',              type: 'visited', lon: -123.9401, lat: 49.1659,  note: 'Travels' },
  { id: 25,  name: 'Seattle, US',                  type: 'visited', lon: -122.3321, lat: 47.6062,  note: 'Travels' },
  { id: 26,  name: 'San Francisco, US',            type: 'visited', lon: -122.4194, lat: 37.7749,  note: 'Travels' },
  { id: 27,  name: 'Los Angeles, US',              type: 'visited', lon: -118.2437, lat: 34.0522,  note: 'Travels' },
  { id: 28,  name: 'Albuquerque, US',              type: 'visited', lon: -106.6504, lat: 35.0844,  note: 'Travels' },
  { id: 29,  name: 'Las Vegas, US',                type: 'visited', lon: -115.1398, lat: 36.1699,  note: 'Travels' },
  { id: 30,  name: 'Houston, US',                  type: 'visited', lon: -95.3698,  lat: 29.7604,  note: 'Travels' },
  { id: 31,  name: 'Boston, US',                   type: 'visited', lon: -71.0589,  lat: 42.3601,  note: 'Travels' },
  { id: 32,  name: 'New York City, US',            type: 'visited', lon: -74.0060,  lat: 40.7128,  note: 'Travels' },
  { id: 33,  name: 'Washington D.C., US',          type: 'visited', lon: -77.0369,  lat: 38.9072,  note: 'Travels' },
  { id: 34,  name: 'Alaska, US',                   type: 'visited', lon: -149.9003, lat: 61.2181,  note: 'Travels' },
  { id: 35,  name: 'Buenos Aires, Argentina',      type: 'visited', lon: -58.3816,  lat: -34.6037, note: 'Travels' },
  { id: 36,  name: 'Bahia Blanca, Argentina',      type: 'visited', lon: -62.2663,  lat: -38.7196, note: 'Travels' },
  { id: 37,  name: 'Mendoza, Argentina',           type: 'visited', lon: -68.8272,  lat: -32.8895, note: 'Travels' },
  { id: 38,  name: 'Iguazu Falls, Argentina',      type: 'visited', lon: -54.4423,  lat: -25.6953, note: 'Travels' },
  { id: 39,  name: 'Bergen, Norway',               type: 'visited', lon: 5.3221,    lat: 60.3913,  note: 'Travels' },
  { id: 40,  name: 'Tromsø, Norway',               type: 'visited', lon: 18.9553,   lat: 69.6496,  note: 'Travels' },
  { id: 41,  name: 'Kristiansand, Norway',         type: 'visited', lon: 7.9951,    lat: 58.1467,  note: 'Travels' },
  { id: 42,  name: 'Copenhagen, Denmark',          type: 'visited', lon: 12.5683,   lat: 55.6761,  note: 'Travels' },
  { id: 43,  name: 'Billund, Denmark',             type: 'visited', lon: 9.1182,    lat: 55.7297,  note: 'Travels' },
  { id: 44,  name: 'Berlin, Germany',              type: 'visited', lon: 13.4050,   lat: 52.5200,  note: 'Travels' },
  { id: 45,  name: 'Frankfurt, Germany',           type: 'visited', lon: 8.6821,    lat: 50.1109,  note: 'Travels' },
  { id: 46,  name: 'Leipzig, Germany',             type: 'visited', lon: 12.3731,   lat: 51.3397,  note: 'Travels' },
  { id: 47,  name: 'Munich, Germany',              type: 'visited', lon: 11.5820,   lat: 48.1351,  note: 'Travels' },
  { id: 48,  name: 'Amsterdam, Netherlands',       type: 'visited', lon: 4.9041,    lat: 52.3676,  note: 'Travels' },
  { id: 49,  name: 'Rotterdam, Netherlands',       type: 'visited', lon: 4.4777,    lat: 51.9244,  note: 'Travels' },
  { id: 50,  name: 'Paris, France',                type: 'visited', lon: 2.3522,    lat: 48.8566,  note: 'Travels' },
  { id: 51,  name: 'Andorra',                      type: 'visited', lon: 1.5218,    lat: 42.5063,  note: 'Travels' },
  { id: 52,  name: 'Barcelona, Spain',             type: 'visited', lon: 2.1734,    lat: 41.3851,  note: 'Travels' },
  { id: 53,  name: 'Lisbon, Portugal',             type: 'visited', lon: -9.1393,   lat: 38.7223,  note: 'Travels' },
  { id: 54,  name: 'Porto, Portugal',              type: 'visited', lon: -8.6291,   lat: 41.1579,  note: 'Travels' },
  { id: 55,  name: 'Favaios, Portugal',            type: 'visited', lon: -7.4167,   lat: 41.2500,  note: 'Travels' },
  { id: 56,  name: 'Lagos, Portugal',              type: 'visited', lon: -8.6730,   lat: 37.1019,  note: 'Travels' },
  { id: 57,  name: 'Canary Islands',               type: 'visited', lon: -15.4363,  lat: 28.1235,  note: 'Travels' },
  { id: 58,  name: 'Funchal, Portugal',            type: 'visited', lon: -16.9141,  lat: 32.6669,  note: 'Travels' },
  { id: 59,  name: 'Casablanca, Morocco',          type: 'visited', lon: -7.5898,   lat: 33.5731,  note: 'Travels' },
  { id: 60,  name: 'Agadir, Morocco',              type: 'visited', lon: -9.5981,   lat: 30.4278,  note: 'Travels' },
  { id: 61,  name: 'Algiers, Algeria',             type: 'visited', lon: 3.0588,    lat: 36.7372,  note: 'Travels' },
  { id: 62,  name: 'Rome, Italy',                  type: 'visited', lon: 12.4964,   lat: 41.9028,  note: 'Travels' },
  { id: 63,  name: 'Florence, Italy',              type: 'visited', lon: 11.2558,   lat: 43.7696,  note: 'Travels' },
  { id: 64,  name: 'Venice, Italy',                type: 'visited', lon: 12.3155,   lat: 45.4408,  note: 'Travels' },
  { id: 65,  name: 'Salzburg, Austria',            type: 'visited', lon: 13.0550,   lat: 47.8095,  note: 'Travels' },
  { id: 66,  name: 'Vienna, Austria',              type: 'visited', lon: 16.3738,   lat: 48.2082,  note: 'Travels' },
  { id: 67,  name: 'Prague, Czechia',              type: 'visited', lon: 14.4378,   lat: 50.0755,  note: 'Travels' },
  { id: 68,  name: 'Athens, Greece',               type: 'visited', lon: 23.7275,   lat: 37.9838,  note: 'Travels' },
  { id: 69,  name: 'Mykonos, Greece',              type: 'visited', lon: 25.3290,   lat: 37.4467,  note: 'Travels' },
  { id: 70,  name: 'Santorini, Greece',            type: 'visited', lon: 25.4615,   lat: 36.3932,  note: 'Travels' },
  { id: 71,  name: 'Kalabaka, Greece',             type: 'visited', lon: 21.6269,   lat: 39.7057,  note: 'Travels' },
  { id: 72,  name: 'Zürich, Switzerland',          type: 'visited', lon: 8.5417,    lat: 47.3769,  note: 'Travels' },
  { id: 73,  name: 'Istanbul, Türkiye',            type: 'visited', lon: 28.9784,   lat: 41.0082,  note: 'Travels' },
  { id: 74,  name: 'Cairo, Egypt',                 type: 'visited', lon: 31.2357,   lat: 30.0444,  note: 'Travels' },
  { id: 75,  name: 'Alexandria, Egypt',            type: 'visited', lon: 29.9187,   lat: 31.2001,  note: 'Travels' },
  { id: 76,  name: 'Amman, Jordan',                type: 'visited', lon: 35.9106,   lat: 31.9454,  note: 'Travels' },
  { id: 77,  name: 'Petra, Jordan',                type: 'visited', lon: 35.4444,   lat: 30.3285,  note: 'Travels' },
  { id: 78,  name: 'Sweimeh, Jordan',              type: 'visited', lon: 35.5930,   lat: 31.7700,  note: 'Travels' },
  { id: 79,  name: 'Madinah, Saudi Arabia',        type: 'visited', lon: 39.6142,   lat: 24.5247,  note: 'Travels' },
  { id: 80,  name: 'Dammam, Saudi Arabia',         type: 'visited', lon: 50.1033,   lat: 26.4207,  note: 'Travels' },
  { id: 81,  name: 'Dhahran, Saudi Arabia',        type: 'visited', lon: 50.1463,   lat: 26.2794,  note: 'Travels' },
  { id: 82,  name: 'Bahrain',                      type: 'visited', lon: 50.5577,   lat: 26.0667,  note: 'Travels' },
  { id: 83,  name: 'Doha, Qatar',                  type: 'visited', lon: 51.5310,   lat: 25.2854,  note: 'Travels' },
  { id: 84,  name: 'Dubai, UAE',                   type: 'visited', lon: 55.2708,   lat: 25.2048,  note: 'Travels' },
  { id: 85,  name: 'Abu Dhabi, UAE',               type: 'visited', lon: 54.3773,   lat: 24.4539,  note: 'Travels' },
  { id: 86,  name: 'Muscat, Oman',                 type: 'visited', lon: 58.5922,   lat: 23.5880,  note: 'Travels' },
  { id: 87,  name: 'Colombo, Sri Lanka',           type: 'visited', lon: 79.8612,   lat: 6.9271,   note: 'Travels' },
  { id: 88,  name: 'Maldives',                     type: 'visited', lon: 73.5093,   lat: 4.1755,   note: 'Travels' },
  { id: 89,  name: 'Bangkok, Thailand',            type: 'visited', lon: 100.5018,  lat: 13.7563,  note: 'Travels' },
  { id: 90,  name: 'Chiang Mai, Thailand',         type: 'visited', lon: 98.9853,   lat: 18.7883,  note: 'Travels' },
  { id: 91,  name: 'Phnom Penh, Cambodia',         type: 'visited', lon: 104.9282,  lat: 11.5564,  note: 'Travels' },
  { id: 92,  name: 'Penang, Malaysia',             type: 'visited', lon: 100.3301,  lat: 5.4141,   note: 'Travels' },
  { id: 93,  name: 'Kuala Lumpur, Malaysia',       type: 'visited', lon: 101.6869,  lat: 3.1390,   note: 'Travels' },
  { id: 94,  name: 'Ipoh, Malaysia',               type: 'visited', lon: 101.0901,  lat: 4.5975,   note: 'Travels' },
  { id: 95,  name: 'Malacca, Malaysia',            type: 'visited', lon: 102.2501,  lat: 2.1896,   note: 'Travels' },
  { id: 96,  name: 'Kuantan, Malaysia',            type: 'visited', lon: 103.3324,  lat: 3.8077,   note: 'Travels' },
  { id: 97,  name: 'Kuala Terengganu, Malaysia',   type: 'visited', lon: 103.1408,  lat: 5.3296,   note: 'Travels' },
  { id: 98,  name: 'Perhentian Islands, Malaysia', type: 'visited', lon: 102.7731,  lat: 5.9085,   note: 'Travels' },
  { id: 99,  name: 'Singapore',                    type: 'visited', lon: 103.8198,  lat: 1.3521,   note: 'Travels' },
  { id: 100, name: 'Busan, South Korea',           type: 'visited', lon: 129.0756,  lat: 35.1796,  note: 'Travels' },
  { id: 101, name: 'Jeju, South Korea',            type: 'visited', lon: 126.5312,  lat: 33.4996,  note: 'Travels' },
  { id: 102, name: 'Taipei, Taiwan',               type: 'visited', lon: 121.5654,  lat: 25.0330,  note: 'Travels' },
  { id: 103, name: 'Chongqing, China',             type: 'visited', lon: 106.5516,  lat: 29.5630,  note: 'Travels' },
  { id: 104, name: 'Tokyo, Japan',                 type: 'visited', lon: 139.6917,  lat: 35.6895,  note: 'Travels' },
  { id: 105, name: 'Sydney, Australia',            type: 'visited', lon: 151.2093,  lat: -33.8688, note: 'Travels' }
];