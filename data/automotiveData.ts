export interface VehicleModel {
  id: string;
  name: string;
  tagline: string;
  category: "Track" | "Road" | "Hypercar";
  price: string;
  numericPrice: number;
  image: string;
  galleryImages: string[];
  description: string;
  specs: {
    engine: string;
    power: string;
    powerHp: number;
    torque: string;
    torqueNm: number;
    zeroToHundred: string;
    zeroToHundredNum: number;
    topSpeed: string;
    topSpeedKmh: number;
    weight: string;
    weightKg: number;
    transmission: string;
    drivetrain: string;
  };
  highlights: string[];
}

export const MODELS_LINEUP: VehicleModel[] = [
  {
    id: "zonda-r",
    name: "Pagani Zonda R",
    tagline: "Uncompromised Track Symphony",
    category: "Track",
    price: "€1,500,000",
    numericPrice: 1500000,
    image: "/images/zonda-sequence/15.jpg",
    galleryImages: [
      "/images/zonda-sequence/15.jpg",
      "/images/zonda-sequence/70.jpg",
      "/images/zonda-sequence/145.jpg",
    ],
    description:
      "Conceived without road-legal constraints, the Zonda R pairs a carbon-titanium central monocoque with a naturally aspirated Mercedes-AMG 6.0L V12 delivering pure mechanical precision.",
    specs: {
      engine: "6.0L Naturally Aspirated AMG V12",
      power: "750 HP @ 7,500 RPM",
      powerHp: 750,
      torque: "710 Nm @ 5,700 RPM",
      torqueNm: 710,
      zeroToHundred: "2.7 s",
      zeroToHundredNum: 2.7,
      topSpeed: "350 km/h",
      topSpeedKmh: 350,
      weight: "1,070 kg",
      weightKg: 1070,
      transmission: "Xtrac 6-Speed Sequential",
      drivetrain: "Rear-Wheel Drive",
    },
    highlights: [
      "Nürburgring Nordschleife 6:47.50 lap record",
      "Carbo-Titanium HP52 central monocoque",
      "Inconel 625 Formula 1-grade exhaust",
    ],
  },
  {
    id: "zonda-cinque",
    name: "Pagani Zonda Cinque",
    tagline: "Five Pieces of Sculpted Carbon",
    category: "Road",
    price: "€1,800,000",
    numericPrice: 1800000,
    image: "/images/zonda-sequence/55.jpg",
    galleryImages: [
      "/images/zonda-sequence/55.jpg",
      "/images/zonda-sequence/110.jpg",
      "/images/zonda-sequence/190.jpg",
    ],
    description:
      "Born from the Zonda R's track DNA and homologated for the road, the ultra-rare Zonda Cinque introduced Carbo-Titanium weave to street-legal hypercars.",
    specs: {
      engine: "7.3L Naturally Aspirated AMG V12",
      power: "678 HP @ 6,200 RPM",
      powerHp: 678,
      torque: "780 Nm @ 4,000 RPM",
      torqueNm: 780,
      zeroToHundred: "3.4 s",
      zeroToHundredNum: 3.4,
      topSpeed: "350 km/h",
      topSpeedKmh: 350,
      weight: "1,210 kg",
      weightKg: 1210,
      transmission: "6-Speed Automated Sequential",
      drivetrain: "Rear-Wheel Drive",
    },
    highlights: [
      "Limited production of only 5 coupés",
      "Roof-mounted carbon air scoop",
      "Bespoke titanium-alloy suspension",
    ],
  },
  {
    id: "huayra-r",
    name: "Pagani Huayra R",
    tagline: "Pure Acoustic Aerodynamics",
    category: "Track",
    price: "€2,600,000",
    numericPrice: 2600000,
    image: "/images/zonda-sequence/95.jpg",
    galleryImages: [
      "/images/zonda-sequence/95.jpg",
      "/images/zonda-sequence/135.jpg",
      "/images/zonda-sequence/210.jpg",
    ],
    description:
      "Engineered from a blank sheet for track-day mastery, the Huayra R features the bespoke Pagani V12-R screaming to 9,000 RPM alongside active downforce planes.",
    specs: {
      engine: "6.0L Naturally Aspirated Pagani V12-R",
      power: "850 HP @ 8,250 RPM",
      powerHp: 850,
      torque: "750 Nm @ 5,500–8,300 RPM",
      torqueNm: 750,
      zeroToHundred: "2.6 s",
      zeroToHundredNum: 2.6,
      topSpeed: "355 km/h",
      topSpeedKmh: 355,
      weight: "1,050 kg",
      weightKg: 1050,
      transmission: "6-Speed Dog-Ring Sequential",
      drivetrain: "Rear-Wheel Drive",
    },
    highlights: [
      "9,000 RPM redline atmospheric V12",
      "1,000 kg of downforce at 320 km/h",
      "APG-1000 forged aluminum uprights",
    ],
  },
  {
    id: "utopia",
    name: "Pagani Utopia",
    tagline: "Simplicity, Lightness, Pleasure",
    category: "Hypercar",
    price: "€2,190,000",
    numericPrice: 2190000,
    image: "/images/zonda-sequence/165.jpg",
    galleryImages: [
      "/images/zonda-sequence/165.jpg",
      "/images/zonda-sequence/185.jpg",
      "/images/zonda-sequence/225.jpg",
    ],
    description:
      "Created around timeless analog tactility, the Utopia rejects heavy hybrid batteries in favor of a pure twin-turbo V12 and an available gated 7-speed manual gearbox.",
    specs: {
      engine: "6.0L Twin-Turbocharged AMG V12",
      power: "864 HP @ 6,000 RPM",
      powerHp: 864,
      torque: "1,100 Nm @ 2,800–5,900 RPM",
      torqueNm: 1100,
      zeroToHundred: "2.8 s",
      zeroToHundredNum: 2.8,
      topSpeed: "355 km/h",
      topSpeedKmh: 355,
      weight: "1,280 kg",
      weightKg: 1280,
      transmission: "7-Speed Xtrac Manual / AMT",
      drivetrain: "Rear-Wheel Drive",
    },
    highlights: [
      "Gated 7-speed manual transmission option",
      "Carbo-Titanium HP62 G2 monocoque",
      "Milled-from-solid analog instrument cluster",
    ],
  },
  {
    id: "imola",
    name: "Pagani Imola",
    tagline: "Laboratory on Wheels",
    category: "Hypercar",
    price: "€5,000,000",
    numericPrice: 5000000,
    image: "/images/zonda-sequence/205.jpg",
    galleryImages: [
      "/images/zonda-sequence/205.jpg",
      "/images/zonda-sequence/220.jpg",
      "/images/zonda-sequence/240.jpg",
    ],
    description:
      "Validated over 16,000 kilometers of high-speed track testing, the Imola distills active aerodynamics, ultra-light Acquarello paint, and extreme rigidity into five road-legal chassis.",
    specs: {
      engine: "6.0L Twin-Turbocharged AMG V12",
      power: "827 HP @ 5,900 RPM",
      powerHp: 827,
      torque: "1,100 Nm @ 2,000–5,600 RPM",
      torqueNm: 1100,
      zeroToHundred: "2.7 s",
      zeroToHundredNum: 2.7,
      topSpeed: "360 km/h",
      topSpeedKmh: 360,
      weight: "1,246 kg",
      weightKg: 1246,
      transmission: "7-Speed Xtrac Transverse AMT",
      drivetrain: "Rear-Wheel Drive",
    },
    highlights: [
      "Acquarello Light weight-saving paint system",
      "Four active independent aero flaps",
      "Electronic active suspension telemetry",
    ],
  },
];

export const TECHNOLOGY_SYSTEMS = [
  {
    id: "telemetry-ai",
    code: "SYS // 01",
    title: "Predictive Aero & Telemetry AI",
    category: "AI & Aerodynamics",
    summary:
      "Real-time sensor fusion samples pitch, yaw, suspension travel, and brake temperatures at 1,000 Hz to continuously optimize active aero balance and grip.",
    metrics: [
      { label: "Sampling Rate", value: "1,000 Hz" },
      { label: "Aero Flap Latency", value: "< 12 ms" },
      { label: "Telemetry Channels", value: "128 Live" },
    ],
    image: "/images/zonda-sequence/40.jpg",
  },
  {
    id: "cockpit-hmi",
    code: "SYS // 02",
    title: "Machined Analog-Digital Infotainment",
    category: "Infotainment",
    summary:
      "Zero distracting edge-to-edge touchscreens. Precision-milled Ergal aluminum dials surround a high-contrast central display for navigation, lap timing, and media.",
    metrics: [
      { label: "Cluster Material", value: "Ergal 7075" },
      { label: "Display Refresh", value: "120 Hz OLED" },
      { label: "Audio Architecture", value: "Sonus Faber" },
    ],
    image: "/images/zonda-sequence/115.jpg",
  },
  {
    id: "driver-assist",
    code: "SYS // 03",
    title: "Dynamic Torque & Bosch Track ABS",
    category: "Driver Assistance",
    summary:
      "12-stage calibration maps seamlessly transition between Wet, Sport, Track, and Race modes, modulating slip angle and cornering stability without dulling feedback.",
    metrics: [
      { label: "Calibration Maps", value: "12 Stages" },
      { label: "E-Diff Lock", value: "Electro-Hyd" },
      { label: "Braking 100–0", value: "28.4 m" },
    ],
    image: "/images/zonda-sequence/175.jpg",
  },
  {
    id: "connectivity",
    code: "SYS // 04",
    title: "Modena Cloud & Safety Cell",
    category: "Connectivity & Safety",
    summary:
      "Encrypted cloud diagnostics connect each chassis directly to Modena engineers while the Carbo-Titanium HP62 safety cell exceeds FIA crash energy benchmarks.",
    metrics: [
      { label: "Torsional Rigidity", value: "64,000 Nm/deg" },
      { label: "Diagnostics", value: "OTA Telemetry" },
      { label: "Crash Cell", value: "Carbo-Titanium" },
    ],
    image: "/images/zonda-sequence/230.jpg",
  },
];

export const DESIGN_PILLARS = [
  {
    title: "Exterior Sculpture",
    subtitle: "Wind-Carved Carbon Silhouette",
    description:
      "Every intake, louver, and NACA duct serves dual duty: feeding the V12 atmosphere while channeling boundary-layer airflow cleanly across the rear diffuser.",
    image: "/images/zonda-sequence/30.jpg",
    details: ["Bookmatched 45° carbon weave", "Quad ceramic-coated titanium exhaust", "Central aerodynamic shark fin"],
  },
  {
    title: "Interior Craftsmanship",
    subtitle: "Haute Horlogerie Cockpit",
    description:
      "Inside, bespoke Italian saddle leather meets exposed billet aluminum linkages and sculpted carbon-shell seats tailored precisely to the driver's posture.",
    image: "/images/zonda-sequence/125.jpg",
    details: ["Hand-stitched full-grain leather", "Exposed mechanical shifter linkage", "CNC-machined titanium switchgear"],
  },
  {
    title: "Lighting & Details",
    subtitle: "Jewel-Like Illumination",
    description:
      "Compact LED projectors sit inside sculpted carbon housings inspired by classic endurance prototypes, illuminating apexes with razor-sharp clarity.",
    image: "/images/zonda-sequence/195.jpg",
    details: ["Twin carbon-housed LED optics", "Signature triple circular tail lamps", "Anodized gold fastener hardware"],
  },
];

export const ABOUT_TIMELINE = [
  {
    year: "1992",
    title: "Modena Atelier Founded",
    description:
      "Horacio Pagani establishes Pagani Automobili in San Cesario sul Panaro with a singular obsession: uniting Leonardo da Vinci's Art and Science.",
  },
  {
    year: "1999",
    title: "The Zonda C12 Debuts",
    description:
      "Revealed at the Geneva Motor Show, the Zonda introduces hand-laid carbon fiber craftsmanship and an AMG V12 heart to the hypercar world.",
  },
  {
    year: "2009",
    title: "Zonda R & Carbo-Titanium",
    description:
      "Pagani pioneers Carbo-Titanium composite technology and sets a blistering 6:47.50 Nürburgring Nordschleife lap record.",
  },
  {
    year: "2022–Present",
    title: "Utopia & The Next Era",
    description:
      "Continuing the pure atmospheric and twin-turbo V12 lineage with bespoke mechanical mastery and zero compromise on weight or emotion.",
  },
];

export const DEALERSHIPS = [
  {
    city: "Modena Atelier (HQ)",
    address: "Via dell'Artigianato 5, San Cesario sul Panaro, Italy",
    phone: "+39 059 473 9201",
    hours: "Mon – Sat · 09:00 – 18:00 CET",
  },
  {
    city: "Beverly Hills",
    address: "9550 Wilshire Blvd, Beverly Hills, CA 90212",
    phone: "+1 (310) 555-0194",
    hours: "Mon – Sat · 10:00 – 19:00 PST",
  },
  {
    city: "London Mayfair",
    address: "42 Berkeley Square, Mayfair, London W1J 5AW",
    phone: "+44 20 7946 0821",
    hours: "Mon – Sat · 09:30 – 18:30 GMT",
  },
  {
    city: "Tokyo Ginza",
    address: "6-10-1 Ginza, Chuo-ku, Tokyo 104-0061",
    phone: "+81 3-5555-0172",
    hours: "Tue – Sun · 10:00 – 19:00 JST",
  },
];
