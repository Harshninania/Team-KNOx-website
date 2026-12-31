// Strongly-typed content declarations for Team KNOx Website
// TODO: Replace bracketed placeholder values with real data before production.

export interface StatItem {
  value: number;
  suffix: string;
  label: string;
}

export interface AchievementItem {
  year: string;
  result: string;
  description: string;
}

export interface DepartmentItem {
  id: string;
  name: string;
  description: string;
  iconName: string; // Used to dynamically render Lucide icons
  tools: string[];
  type: 'engineering' | 'management';
}

export interface VehicleSpec {
  label: string;
  value: string;
}

export interface VehicleDetails {
  name: string;
  tagline: string;
  specs: VehicleSpec[];
  features: string[];
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  department: string;
  category: 'Core Leads' | 'Subsystem Leads' | 'Executive Committee' | 'Engineers';
  image?: string;
  linkedin?: string;
  email?: string;
  branch?: string;
  academicYear?: string;
}

export interface Sponsor {
  name: string;
  partnerRole?: string;
  tier?: 'Title' | 'Gold' | 'Silver' | 'Associate';
  logoUrl: string; // Path to logo
  websiteUrl?: string;
}

export interface AlumniMember {
  id: string;
  name: string;
  batch: string;
  organization?: string;
  designation?: string;
  email?: string;
  linkedin?: string;
  image?: string;
  roleInTeam?: string;
}

export interface GalleryItem {
  type: 'image' | 'video' | 'game';
  title: string;
  thumbnailUrl: string;
  mediaUrl: string; // Direct link or embed link
  description: string;
}

export const TEAM_INFO = {
  name: "Team KNOx",
  founded: 2009,
  institution: "BAJA SAE",
  tagline: "Rugged Engineering. Off-Road Dominance.",
  mission: "To design, fabricate, and dominate. Team KNOx is the official off-road racing team, building high-performance All-Terrain Vehicles (ATVs) from the ground up to conquer the most grueling tracks in the country.",
  aboutStory: [
    "Founded in 2009, Team KNOx has grown into one of premier student-led technical outfits. Each year, a multidisciplinary group of ~50 students from engineering and business backgrounds collaborates to design, simulate, machine, and assemble an All-Terrain Vehicle.",
    "Our ultimate testing ground is BAJA SAE India, held annually in Indore, Madhya Pradesh. This grueling intercollegiate design competition is the largest of its kind in India, pushing both student designs and driver endurance to absolute limits across static business, design, and cost evaluations and grueling dynamic tests culminating in a 4-hour endurance race.",
    "Beyond the garage, our culture is defined by grit and creative energy. Whether it is coding custom browser-based season-recap racing games or editing raw, dirt-splattered trip recap reels, we celebrate the rally lifestyle and the engineering challenges that come with it."
  ]
};

export const STATS: StatItem[] = [
  { value: 17, suffix: "+", label: "Years of Legacy" }, // 2009 to 2026
  { value: 50, suffix: "+", label: "Active Members" },
  { value: 15, suffix: "+", label: "ATVs Built" },
  { value: 10, suffix: "th", label: "Best Rank (AIR)" }
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    year: "2011",
    result: "AIR 10",
    description: "Ranked 10th overall among ~280 teams nationwide at the BAJA SAE India competition in Indore."
  },
  {
    year: "2024",
    result: "Top 15 Overall",
    description: "Strong performance in static design evaluation and dynamic endurance run."
  },
  {
    year: "2025",
    result: "Best Cost Presentation",
    description: "Recognized for exceptional financial modeling and manufacturing cost optimization."
  }
];

export const DEPARTMENTS: DepartmentItem[] = [
  {
    id: "core-team",
    name: "Core Team",
    description: "The strategic leadership and executive decision-makers guiding overall vehicle development, budget management, competition strategy, and team operations.",
    iconName: "Users",
    tools: ["Project Management", "Operations", "Team Leadership", "Strategy"],
    type: "management"
  },
  {
    id: "steering",
    name: "Steering",
    description: "Rally-level directional precision. Designs custom steering rack-and-pinions and tie-rod linkages to achieve optimal Ackermann geometry and minimal bump steer.",
    iconName: "Compass",
    tools: ["SolidWorks", "Ackermann Kinematics", "Lotus Suspension", "Custom Rack & Pinion"],
    type: "engineering"
  },
  {
    id: "braking",
    name: "Braking",
    description: "Precision stopping power and lockup efficiency. Calculates hydraulic pressure distribution, designs custom lightweight rotors, and tunes master cylinder bias.",
    iconName: "Disc",
    tools: ["Hydraulic Calculations", "Thermal FEA", "Custom Rotors", "Pedal Assembly"],
    type: "engineering"
  },
  {
    id: "marketing-sponsorship",
    name: "Marketing and Sponsorship",
    description: "Drives team outreach, corporate partnerships, brand identity, and financial sponsorship while leading static Business Plan Presentation (BPP) entries.",
    iconName: "Briefcase",
    tools: ["Corporate Sponsorship", "Branding", "BPP Presentation", "Social Media"],
    type: "management"
  },
  {
    id: "cae",
    name: "CAE (Computer-Aided Engineering)",
    description: "The digital validation hub. Performs advanced Finite Element Analysis (FEA), Computational Fluid Dynamics (CFD), and structural topology optimization across all components.",
    iconName: "Cpu",
    tools: ["ANSYS Mechanical", "HyperMesh", "SolidWorks Simulation", "Topology Optimization"],
    type: "engineering"
  },
  {
    id: "suspension-vertical",
    name: "Suspension Vertical",
    description: "Conquers extreme terrain. Optimizes double-wishbone and trailing-arm geometries for maximum wheel travel, damping tuning, and high-speed stability.",
    iconName: "Sliders",
    tools: ["Lotus Suspension", "Fox Float Air Shocks", "Double Wishbone", "FEA Analysis"],
    type: "engineering"
  },
  {
    id: "electrical",
    name: "Electrical",
    description: "The electronic backbone. Engineers real-time CAN bus telemetry, sensor suites, custom PCB designs, digital dashboard displays, and wiring harnesses.",
    iconName: "Zap",
    tools: ["EasyEDA / KiCAD", "Arduino / STM32", "CAN Telemetry", "Custom Sensors"],
    type: "engineering"
  },
  {
    id: "powertrain",
    name: "Powertrain",
    description: "The vehicle's muscle. Tunes Briggs & Stratton engine power curves, custom CVT shift profiles, and custom multi-stage reduction gearboxes for maximum torque.",
    iconName: "Settings",
    tools: ["CVT Tuning", "Gearbox Design", "Briggs & Stratton M19", "Dyno Testing"],
    type: "engineering"
  }
];

export const VEHICLE_DETAILS: VehicleDetails = {
  name: "KNOx ATV 2026",
  tagline: "Custom Electric All-Terrain Vehicle Built for BAJA SAE India",
  specs: [
    { label: "Powertrain", value: "Electric Motor Drive (72 Nm Peak Torque, 80 Ah Battery)" },
    { label: "Transmission", value: "Custom Gear-to-Gear Reduction Gearbox" },
    { label: "Weight", value: "228 kg" },
    { label: "Top Speed", value: "55 km/h" },
    { label: "Chassis", value: "AISI 4130 Seamless Steel Tube Spaceframe" },
    { label: "Suspension", value: "Double Wishbone Front (9.5\" Travel) / Custom Rear" }
  ],
  features: [
    "Optimized roll cage geometry for lightweight high torsion stiffness",
    "Custom gear-to-gear reduction drivetrain engineered for instant electric torque",
    "Custom floating brake discs with brake biasing control",
    "Digital telemetry system tracking RPM, speed, and suspension travel in real-time"
  ]
};

import rawTeamMembersDefault, { teamMembers as namedTeamMembers } from '../../data.js';
const rawTeamMembers = (rawTeamMembersDefault || namedTeamMembers || []) as RawTeamMember[];

interface RawTeamMember {
  id: number;
  name: string;
  position: string;
  year: string;
  department: string | null;
  image?: string | null;
  photoUrl?: string | null;
  linkedin?: string | null;
}

function mapRawToTeamMember(raw: RawTeamMember): TeamMember {
  const pos = raw.position ? raw.position.trim() : '';
  const posLower = pos.toLowerCase();

  let category: TeamMember['category'] = 'Engineers';
  if (posLower.includes('secretary') || posLower.includes('captain')) {
    category = 'Core Leads';
  } else if (
    posLower.includes('marketing') ||
    posLower.includes('sponsorship') ||
    posLower.includes('executive') ||
    posLower.includes('manager')
  ) {
    category = 'Executive Committee';
  } else if (posLower.includes('head') || posLower.includes('lead')) {
    category = 'Subsystem Leads';
  } else {
    category = 'Engineers';
  }

  let department = 'Core Team';
  if (posLower.includes('electrical') || posLower.includes('e-powertrain')) {
    department = 'Electrical';
  } else if (posLower.includes('cae')) {
    department = 'CAE (Computer-Aided Engineering)';
  } else if (posLower.includes('suspension')) {
    department = 'Suspension Vertical';
  } else if (posLower.includes('braking')) {
    department = 'Braking';
  } else if (posLower.includes('steering')) {
    department = 'Steering';
  } else if (posLower.includes('marketing') || posLower.includes('sponsorship')) {
    department = 'Marketing and Sponsorship';
  } else if (posLower.includes('powertrain')) {
    department = 'Powertrain';
  } else {
    department = 'Core Team';
  }

  return {
    id: String(raw.id),
    name: raw.name,
    role: pos || 'Team Member',
    department,
    category,
    branch: raw.department || undefined,
    academicYear: raw.year || undefined,
    linkedin: raw.linkedin || undefined,
    image: resolveMemberPhoto(raw),
  };
}

// Auto-map team photos from public/images/team/ by ID or filename
const autoTeamPhotos: Record<string, string> = {
  '1': '/images/team/1.jpg',
  '2': '/images/team/2.jpg',
  '3': '/images/team/3.jpg',
  '4': '/images/team/4.jpeg',
  '5': '/images/team/5.jpg',
  '6': '/images/team/6.jpg',
  '7': '/images/team/7.jpeg',
  '8': '/images/team/8.jpg',
  '9': '/images/team/9.jpg',
  '10': '/images/team/10.jpeg',
  '11': '/images/team/11.jpg',
  '12': '/images/team/12.jpeg',
  '13': '/images/team/13.jpg',
  '14': '/images/team/14.jpeg',
  '17': '/images/team/17.jpeg',
  '18': '/images/team/18.jpg',
  '19': '/images/team/19.jpg',
  '21': '/images/team/21.jpg',
  '22': '/images/team/22.png',
  '23': '/images/team/23.png',
  '24': '/images/team/24.jpg',
  '25': '/images/team/25.jpg',
  '27': '/images/team/27.jpeg',
  '28': '/images/team/28.jpeg',
  '29': '/images/team/29.jpg',
  '30': '/images/team/30.jpg',
  '31': '/images/team/31.jpeg',
  '32': '/images/team/32.png',
  '33': '/images/team/33.png',
  '34': '/images/team/34.jpg',
  '35': '/images/team/35.jpeg',
  '36': '/images/team/36.jpeg',
  '37': '/images/team/37.jpeg',
  '38': '/images/team/38.jpeg',
  '39': '/images/team/39.jpeg',
};

function resolveMemberPhoto(raw: RawTeamMember): string | undefined {
  // 1. Direct local path or non-Google Drive URL specified in data.js
  if (raw.image && !raw.image.includes('drive.google.com')) {
    return raw.image;
  }
  // 2. Lookup by ID
  const idStr = String(raw.id);
  if (autoTeamPhotos[idStr]) {
    return autoTeamPhotos[idStr];
  }
  // 3. Lookup by slugified name (e.g., "jewel_jisson")
  const slugUnderscore = raw.name.toLowerCase().replace(/[^a-z0-9]+/g, '_');
  const slugDash = raw.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  if (autoTeamPhotos[slugUnderscore]) return autoTeamPhotos[slugUnderscore];
  if (autoTeamPhotos[slugDash]) return autoTeamPhotos[slugDash];

  return undefined;
}

/**
 * Role-based ranking helper.
 *
 * For "Executive Committee" section:
 * 1. Marketing Heads
 * 2. Sponsorship Heads
 * 3. Executive Committee Members
 *
 * For "All" section (and general leadership hierarchy):
 * 1. Team Captain
 * 2. Secretary (excluding Joint Secretary)
 * 3. Joint Secretary
 * 4. Marketing Heads
 * 5. Sponsorship Heads
 * 6. Heads of Other Verticals
 * 7. Vertical Members (general members/engineers/executives)
 */
export function getRoleRank(role: string, category: string = 'All'): number {
  const r = role.toLowerCase().trim();

  if (category === 'Executive Committee') {
    // 1. Marketing Heads
    if (r.includes('marketing') && (r.includes('head') || r.includes('lead'))) {
      return 1;
    }
    // 2. Sponsorship Heads
    if (r.includes('sponsorship') && (r.includes('head') || r.includes('lead'))) {
      return 2;
    }
    // 3. Executive Committee Members (e.g. Marketing Executive)
    if (r.includes('executive') || r.includes('manager') || r.includes('member')) {
      return 3;
    }
    return 4;
  }

  // "All" section ordering:
  // 1. Team Captain
  if (r.includes('captain')) {
    return 1;
  }
  // 2. Secretary (exclude Joint Secretary)
  if (r.includes('secretary') && !r.includes('joint')) {
    return 2;
  }
  // 3. Joint Secretary
  if (r.includes('joint') && r.includes('secretary')) {
    return 3;
  }
  // 4. Marketing Heads
  if (r.includes('marketing') && (r.includes('head') || r.includes('lead'))) {
    return 4;
  }
  // 5. Sponsorship Heads
  if (r.includes('sponsorship') && (r.includes('head') || r.includes('lead'))) {
    return 5;
  }
  // 6. Heads of Other Verticals
  if (r.includes('head') || r.includes('lead')) {
    return 6;
  }
  // 7. Vertical Members
  return 7;
}

/**
 * Dynamically sort team members based on role hierarchy (strictly non-alphabetical).
 */
export function sortTeamMembers(members: TeamMember[], category: string = 'All'): TeamMember[] {
  return [...members].sort((a, b) => {
    const rankDiff = getRoleRank(a.role, category) - getRoleRank(b.role, category);
    if (rankDiff !== 0) return rankDiff;
    // Stable non-alphabetical tiebreaker based on original member ID
    return Number(a.id) - Number(b.id);
  });
}

export const TEAM_MEMBERS: TeamMember[] = sortTeamMembers(
  (rawTeamMembers as RawTeamMember[]).map(mapRawToTeamMember),
  'All'
);

export const ALUMNI_MEMBERS: AlumniMember[] = [];

// Public Google Sheet gviz JSON feed (or set VITE_ALUMNI_FEED_URL in Vercel/.env)
export const ALUMNI_FEED_URL =
  "https://docs.google.com/spreadsheets/d/1wF0MOds0WM1XMi7ZEoWmMfFjvGa177qbdLtGczxDw-k/gviz/tq?tqx=out:json&gid=2010338444";


export const SPONSORS: Sponsor[] = [
  {
    name: "MOTUL",
    partnerRole: "Exclusive Lubricant Partner",
    logoUrl: "/images/sponsor/Motul_Logo.png",
  },
  {
    name: "OM Logistics",
    partnerRole: "Official Logistics Partner",
    logoUrl: "/images/sponsor/om%20logistics.png",
  },
  {
    name: "AbhiBus",
    partnerRole: "Travel Partner",
    logoUrl: "/images/sponsor/abhibus.png",
  },
  {
    name: "SOLIDWORKS",
    partnerRole: "Technology Partner",
    logoUrl: "/images/sponsor/solidworks.webp",
  },
  {
    name: "ANSYS",
    partnerRole: "Technology Partner",
    logoUrl: "/images/sponsor/ansys.webp",
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    type: "game",
    title: "KNOx Rally: Season Recap Game",
    thumbnailUrl: "", // TODO: add path later
    mediaUrl: "[GAME URL — TODO]",
    description: "Play our custom-built 8-bit style browser racing game that lets you drive our past vehicles on virtual tracks."
  },
  {
    type: "video",
    title: "BAJA SAE Indore Trip Recap",
    thumbnailUrl: "",
    mediaUrl: "[REEL/YT LINK — TODO]",
    description: "Dirt, breakdowns, and pure adrenaline. A behind-the-scenes look at our journey to BAJA SAE India."
  },
  {
    type: "image",
    title: "ATV Endurance Run",
    thumbnailUrl: "",
    mediaUrl: "",
    description: "Conquering the steep dirt climbs and deep mud pits in Indore."
  }
];

export const CONTACT_INFO = {
  email: "teamknox@iitr.ac.in",
  phone: "TODO: +91 XXXXX XXXXX",
  address: "Team KNOx Workshop, Roorkee, Uttarakhand - 247667",
  socials: {
    instagram: "https://www.instagram.com/teamknox.iitr/",
    linkedin: "https://www.linkedin.com/company/team-knox-iitr/?originalSubdomain=in",
  }
};

export interface VehicleSpecItem {
  label: string;
  value: string;
}

export interface GarageVehicle {
  id: string;
  name: string;
  year: string;
  tagline: string;
  type: 'Electric ATV (E-ATV)' | 'Combustion ATV (mBAJA)' | '4WD ATV';
  imagePlaceholder: string;
  specs: VehicleSpecItem[];
  innovations: string[];
  drivetrain?: string;
  mass?: string;
  topSpeed?: string;
}

export const GARAGE_VEHICLES: GarageVehicle[] = [
  {
    id: "thunderdash",
    name: "Thunderdash",
    year: "2026",
    tagline: "Our Newest Edition of E-ATV with the Best Features",
    type: "Electric ATV (E-ATV)",
    imagePlaceholder: "/images/garage/thunderdash.webp",
    mass: "228 kg",
    topSpeed: "55 kmph",
    drivetrain: "Rear Wheel Drive (Electric)",
    specs: [
      { label: "Ground Clearance", value: "13.5 in" },
      { label: "Peak Torque", value: "72 Nm" },
      { label: "Top Speed", value: "55 kmph" },
      { label: "Stopping Distance", value: "7 m" },
      { label: "Battery Capacity", value: "80 Ah" },
      { label: "Gradeability", value: "72.6%" }
    ],
    innovations: [
      "15% Reduced Weight from previous vehicle",
      "Reduced Stopping Time of 1.3 seconds with outboard braking in both front and rear wheels",
      "Comfortable seat design with thigh, lumbar, and head support",
      "Improved steering ergonomics and control by the use of double cardan joints",
      "Increased structural strength and durability of frame by more accurate CAE techniques"
    ]
  },
  {
    id: "phoenix",
    name: "Phoenix",
    year: "2024",
    tagline: "Lightweight Aerodynamic Spaceframe Platform",
    type: "Combustion ATV (mBAJA)",
    imagePlaceholder: "/images/garage/Phoenix.webp",
    topSpeed: "47.52 kmph",
    specs: [
      { label: "Ground Clearance", value: "12.4 in" },
      { label: "Top Acceleration", value: "4.5 m/s" },
      { label: "Top Speed", value: "47.52 kmph" },
      { label: "Stopping Distance", value: "6.36 m" },
      { label: "Steering Radius", value: "2.15 m" },
      { label: "Gradeability", value: "70%" }
    ],
    innovations: [
      "Custom tight steering rack-and-pinion geometry achieving 2.15m turning radius",
      "CAE-optimized spaceframe chassis with 12.4\" ground clearance",
      "High acceleration output (4.5 m/s) tuned for dynamic sprint events"
    ]
  },
  {
    id: "adreno-knight",
    name: "Adreno Knight",
    year: "2023",
    tagline: "High-Clearance Aerodynamic Off-Road Beast",
    type: "Combustion ATV (mBAJA)",
    imagePlaceholder: "/images/garage/Knight.webp",
    mass: "NA",
    topSpeed: "51 kmph",
    drivetrain: "2 WD",
    specs: [
      { label: "Mass", value: "NA" },
      { label: "Acceleration", value: "1.93 m/s" },
      { label: "Top Speed", value: "51 kmph" },
      { label: "Stopping Distance", value: "8.98 m" },
      { label: "Ground Clearance", value: "14.96 in" },
      { label: "Gradeability", value: "83%" },
      { label: "4WD / 2WD", value: "2 WD" },
      { label: "Cornering Radius", value: "2.498 m" }
    ],
    innovations: [
      "Aerodynamic body design & high-clearance roll cage (14.96 in)",
      "Lightweight dry mass optimization for agile handling",
      "High gradeability (83%) for steep hill climb endurance tracks"
    ]
  },
  {
    id: "titan",
    name: "Titan",
    year: "2021",
    tagline: "Rugged 2WD All-Terrain Performer Built for Endurance",
    type: "Combustion ATV (mBAJA)",
    imagePlaceholder: "/images/garage/Nitro.webp",
    mass: "NA",
    topSpeed: "49 kmph",
    drivetrain: "2 WD",
    specs: [
      { label: "Mass", value: "NA" },
      { label: "Acceleration", value: "3.20 m/s" },
      { label: "Top Speed", value: "49 kmph" },
      { label: "Stopping Distance", value: "6.36 m" },
      { label: "Ground Clearance", value: "14 in" },
      { label: "Gradeability", value: "90%" },
      { label: "4WD / 2WD", value: "2 WD" },
      { label: "Cornering Radius", value: "2.173 m" }
    ],
    innovations: [
      "2WD Drivetrain tuned for endurance reliability and agile handling",
      "90% Gradeability conquering extreme rock crawl obstacle courses",
      "Custom reduction gearbox architecture"
    ]
  }
];


export interface CompetitionResultItem {
  event: string;
  rank: string;
  highlight?: boolean;
}

export interface GarageSeasonResult {
  season: string;
  vehicle: string;
  results: CompetitionResultItem[];
}

export const GARAGE_RESULTS: GarageSeasonResult[] = [
  {
    season: "BAJA SAE 2023",
    vehicle: "ADRENO",
    results: [
      { event: "Go Green", rank: "2nd", highlight: true },
      { event: "Cost Evaluation", rank: "3rd", highlight: true },
      { event: "Preliminary Round", rank: "15th" },
    ],
  },
  {
    season: "BAJA SAE 2022",
    vehicle: "Achievements",
    results: [
      { event: "Acceleration", rank: "6th" },
      { event: "Validation", rank: "6th" },
      { event: "Manufacturing", rank: "6th" },
      { event: "Cost", rank: "7th" },
      { event: "Go Green", rank: "15th" },
      { event: "CAE", rank: "18th" },
      { event: "OVERALL", rank: "18th", highlight: true },
    ],
  },
  {
    season: "BAJA SAE 2021",
    vehicle: "TITAN",
    results: [
      { event: "Sales", rank: "7th" },
      { event: "CAE", rank: "10th" },
      { event: "Manufacturing", rank: "10th" },
      { event: "OVERALL STATIC", rank: "18th", highlight: true },
    ],
  },
];

export interface JourneyMilestone {
  year: string;
  title: string;
  subtitle?: string;
  description?: string;
  highlights?: string[];
  vehicleName?: string;
  isPivot?: boolean;
  pivotLabel?: string;
  imagePlaceholder?: string;
}

export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    year: "2011",
    title: "AIR 10 Overall",
    description: "In the second year of participation, the team achieved 10th rank out of 280+ competing teams nationwide at BAJA SAE India.",
    imagePlaceholder: "2011 - BAJA SAE debut milestone"
  },
  {
    year: "2012",
    title: "AIR 13 Overall",
    description: "The team continued its excellent performance in BAJA SAE India among 288 participating engineering institutions.",
    imagePlaceholder: "2012 - Track performance"
  },
  {
    year: "2013",
    title: "AIR 2 CAE Evaluation",
    description: "Out of 326 participating teams, Team KNOx was awarded the prestigious CAE Evaluation award by ANSYS for structural simulation excellence.",
    imagePlaceholder: "2013 - ANSYS CAE Award"
  },
  {
    year: "2017",
    title: "AIR 7 Design Evaluation",
    description: "In the virtual round, the team bagged an AIR 7 placement in design evaluation. Manufacturing could not take place due to external constraints.",
    imagePlaceholder: "2017 - Virtual CAD assembly"
  },
  {
    year: "2018",
    title: "Restarting the Team",
    description: "After missing 2017 participation and facing a breakdown in knowledge transfer, the team rebuilt everything from the ground up with fresh grit.",
    imagePlaceholder: "2018 - Workshop rebirth"
  },
  {
    year: "2019-20",
    title: "Manufacturing NITRO & Sphinx",
    vehicleName: "NITRO & Sphinx",
    description: "The team continued its efforts to consolidate core engineering knowledge, building the NITRO and Sphinx platforms as a strong foundation for future seasons.",
    imagePlaceholder: "2019-20 - NITRO & Sphinx chassis"
  },
  {
    year: "2021",
    title: "TITAN",
    vehicleName: "TITAN",
    highlights: [
      "AIR 7 - Sales Evaluation",
      "AIR 10 - Manufacturing Evaluation",
      "AIR 10 - CAE Evaluation"
    ],
    imagePlaceholder: "2021 - TITAN ATV wireframe"
  },
  {
    year: "2022",
    title: "THE KNIGHT",
    vehicleName: "THE KNIGHT",
    highlights: [
      "AIR 6 - Acceleration",
      "AIR 6 - Validation",
      "AIR 6 - Manufacturing Evaluation",
      "AIR 7 - Cost Evaluation"
    ],
    imagePlaceholder: "2022 - THE KNIGHT off-road run"
  },
  {
    year: "2023",
    title: "ADRENO",
    vehicleName: "ADRENO",
    isPivot: true,
    pivotLabel: "Shift from mBAJA to eBAJA",
    highlights: [
      "AIR 2 - GoGreen Award",
      "AIR 3 - Cost Presentation"
    ],
    imagePlaceholder: "2023 - ADRENO eBAJA EV architecture"
  },
  {
    year: "2024",
    title: "PHOENIX",
    vehicleName: "PHOENIX",
    highlights: [
      "AIR 16 - Cost Event",
      "AIR 19 - Design Event",
      "AIR 20 - Sales Event",
      "AIR 20 - CAE Event"
    ],
    imagePlaceholder: "2024 - PHOENIX endurance test"
  },
  {
    year: "2025",
    title: "TRUENO",
    vehicleName: "TRUENO",
    highlights: [
      "AIR 6 - Sales Presentation",
      "AIR 9 - VDE Presentation",
      "AIR 12 - Sustainability",
      "AIR 15 - IPG Simulation"
    ],
    imagePlaceholder: "2025 - TRUENO racing telemetry"
  },
  {
    year: "2026",
    title: "Thunderdash",
    vehicleName: "Thunderdash",
    highlights: [
      "AIR 2 - Preliminary Quiz",
      "AIR 12 - CAE Event"
    ],
    imagePlaceholder: "2026 - Thunderdash flagship ATV"
  }
];

