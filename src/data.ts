import { Report, Announcement, LeaderboardUser, NeighborhoodStats } from './types';

export const SEED_REPORTS: Report[] = [
  {
    id: 'rep-1',
    title: 'Severe Pothole Cluster on Meerut Cantt Mall Road',
    description: 'A cluster of three deep potholes has formed near the defense colony gate. It is causing severe traffic slowdowns during peak hours, and two motorcyclists lost balance yesterday. Needs immediate cold-mix filling.',
    category: 'Infrastructure',
    status: 'In Progress',
    locationName: 'Mall Road, near Defense Colony Gate',
    latitude: 350,
    longitude: 250,
    upvotes: 42,
    hasUpvoted: false,
    reporterName: 'Siddharth Sharma',
    reporterAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
    reporterRole: 'Volunteer',
    timestamp: '2026-06-24T10:15:00Z',
    imageUrl: 'https://images.unsplash.com/photo-1515162305285-0293e4767cc2?w=600',
    comments: [
      {
        id: 'c1-1',
        authorName: 'Ravi Verma',
        authorAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150',
        authorRole: 'Resident',
        text: 'This is indeed extremely dangerous. I drive by this area daily and it is practically a death trap in the dark.',
        timestamp: '2026-06-24T11:00:00Z'
      },
      {
        id: 'c1-2',
        authorName: 'Anjali Gupta',
        authorAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
        authorRole: 'Volunteer',
        text: 'Upvoted! I will coordinate with Siddharth to place a temporary reflective warning cone near the potholes tonight.',
        timestamp: '2026-06-24T12:30:00Z'
      }
    ],
    timeline: [
      {
        status: 'Logged',
        title: 'Issue Reported by Siddharth',
        description: 'Report filed with photographic evidence and exact coordinates.',
        timestamp: '2026-06-24T10:15:00Z',
        isCompleted: true
      },
      {
        status: 'In Progress',
        title: 'Assigned to Public Works Dept',
        description: 'Assigned to Ward Inspector J.P. Yadav for verification and scheduling.',
        timestamp: '2026-06-25T08:30:00Z',
        isCompleted: true
      },
      {
        status: 'Resolved',
        title: 'Road Re-surfacing Pending',
        description: 'Dispatched maintenance truck with asphalt mixer.',
        timestamp: '',
        isCompleted: false
      }
    ],
    officialResponse: {
      responderName: 'J.P. Yadav',
      responderTitle: 'Assistant Engineer, PWD Cantt',
      responderAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150',
      text: 'Thank you for reporting. This section of Mall Road falls under our Ward 4 maintenance schedule. We have dispatched a preliminary assessment officer and scheduled cold-mix patch repairs for tomorrow morning (June 27th). Traffic cones will be installed shortly.',
      timestamp: '2026-06-25T09:15:00Z'
    }
  },
  {
    id: 'rep-2',
    title: 'Broken High-Mast Streetlight near Sector 4 Market',
    description: 'The primary high-mast LED pole at the main entrance of Sector 4 market has been completely dark for 5 days. Since it gets dark early, women and elderly shoppers feel unsafe walking. Shopkeepers are experiencing lower footfalls.',
    category: 'Utilities',
    status: 'Open',
    locationName: 'Sector 4 Market Central Lane',
    latitude: 520,
    longitude: 400,
    upvotes: 29,
    hasUpvoted: false,
    reporterName: 'Meera Deshmukh',
    reporterAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150',
    reporterRole: 'Resident',
    timestamp: '2026-06-25T14:40:00Z',
    imageUrl: 'https://images.unsplash.com/photo-1509024644558-2f56ce76c090?w=600',
    comments: [
      {
        id: 'c2-1',
        authorName: 'Sunil Malhotra',
        authorAvatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150',
        authorRole: 'Resident',
        text: 'The market gets very sketchy after 8 PM. It would be amazing to get this resolved before the weekend rush.',
        timestamp: '2026-06-25T16:00:00Z'
      }
    ],
    timeline: [
      {
        status: 'Logged',
        title: 'Issue Logged',
        description: 'Reported to Electricity and Urban Amenities Cell.',
        timestamp: '2026-06-25T14:40:00Z',
        isCompleted: true
      },
      {
        status: 'In Progress',
        title: 'Technical Evaluation',
        description: 'Awaiting electrician schedule assignment.',
        timestamp: '',
        isCompleted: false
      },
      {
        status: 'Resolved',
        title: 'Bulb/Wiring Restored',
        description: 'Power driver and LED chips replaced.',
        timestamp: '',
        isCompleted: false
      }
    ]
  },
  {
    id: 'rep-3',
    title: 'Uncontrolled Garbage Dumping & Clogged Drain',
    description: 'A large dump has accumulated outside the children’s playground on Circular Road. Stray dogs are tearing bags apart, and plastic waste has completely choked the storm drain. It will overflow if it rains.',
    category: 'Sanitation',
    status: 'Resolved',
    locationName: 'Circular Road, adjacent to Children’s Park',
    latitude: 180,
    longitude: 450,
    upvotes: 56,
    hasUpvoted: false,
    reporterName: 'Karan Malhotra',
    reporterAvatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150',
    reporterRole: 'Volunteer',
    timestamp: '2026-06-22T08:00:00Z',
    imageUrl: 'https://images.unsplash.com/photo-1611284446314-60a58ac0deb9?w=600',
    comments: [
      {
        id: 'c3-1',
        authorName: 'Dr. Shalini Iyer',
        authorAvatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=150',
        authorRole: 'Resident',
        text: 'A major health hazard right next to where our kids play. Thanks Karan for bringing this up!',
        timestamp: '2026-06-22T09:30:00Z'
      },
      {
        id: 'c3-2',
        authorName: 'Suresh Kumar',
        authorAvatar: 'https://images.unsplash.com/photo-1542909168-82c3e7fdca5c?w=150',
        authorRole: 'Official',
        text: 'Sanitation team notified. This is a designated clean-up priority under Swachh Cantt initiative.',
        timestamp: '2026-06-22T11:45:00Z'
      }
    ],
    timeline: [
      {
        status: 'Logged',
        title: 'Logged',
        description: 'Report filed by Karan Malhotra.',
        timestamp: '2026-06-22T08:00:00Z',
        isCompleted: true
      },
      {
        status: 'In Progress',
        title: 'Dispatched Conservancy Staff',
        description: 'Sanitation truck #04 with 4 workers dispatched to the spot.',
        timestamp: '2026-06-23T09:00:00Z',
        isCompleted: true
      },
      {
        status: 'Resolved',
        title: 'Fully Cleared and Cleaned',
        description: 'Garbage removed, drain desilted, and disinfectant spray applied.',
        timestamp: '2026-06-23T16:30:00Z',
        isCompleted: true
      }
    ],
    officialResponse: {
      responderName: 'Suresh Kumar',
      responderTitle: 'Sanitation Superintendent, Cantt Board',
      responderAvatar: 'https://images.unsplash.com/photo-1542909168-82c3e7fdca5c?w=150',
      text: 'Our sanitation squad has thoroughly cleared the garbage mound, removed plastic blocks from the storm drain, and treated the perimeter with standard bio-disinfectant. A "Do Not Litter - Fine ₹500" warning sign has been mounted to prevent future dumping.',
      timestamp: '2026-06-23T17:00:00Z'
    }
  },
  {
    id: 'rep-4',
    title: 'Blind Spot & Broken Mirror on Circular Road Junction',
    description: 'The large convex safety mirror at the hairpin corner of Circular Road and Station Road is shattered. Due to high-speed vehicular traffic coming down the hill, this is a major blind spot. Need mirror replacement.',
    category: 'Safety',
    status: 'In Progress',
    locationName: 'Station Road Junction, Hairpin Bend',
    latitude: 220,
    longitude: 120,
    upvotes: 18,
    hasUpvoted: false,
    reporterName: 'Gaurav Bisht',
    reporterAvatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150',
    reporterRole: 'Resident',
    timestamp: '2026-06-25T09:00:00Z',
    imageUrl: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=600',
    comments: [
      {
        id: 'c4-1',
        authorName: 'Siddharth Sharma',
        authorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
        authorRole: 'Volunteer',
        text: 'This is indeed very dangerous, especially at night. It is a critical intersection.',
        timestamp: '2026-06-25T11:20:00Z'
      }
    ],
    timeline: [
      {
        status: 'Logged',
        title: 'Logged',
        description: 'Report filed with support of Residents Association.',
        timestamp: '2026-06-25T09:00:00Z',
        isCompleted: true
      },
      {
        status: 'In Progress',
        title: 'Procurement Approved',
        description: 'Standard 80cm traffic mirror ordered from regional inventory.',
        timestamp: '2026-06-26T07:15:00Z',
        isCompleted: true
      },
      {
        status: 'Resolved',
        title: 'Installation',
        description: 'Scheduled for installation team.',
        timestamp: '',
        isCompleted: false
      }
    ]
  },
  {
    id: 'rep-5',
    title: 'Drying Heritage Trees in Gandhi Park',
    description: 'Two centennial banyan trees in the northern sector of Gandhi Park are showing sudden leaf browning and root rot. We suspect leak of greywater or chemical runoff from nearby construction. Specialist arborist inspection required.',
    category: 'Environment',
    status: 'Open',
    locationName: 'Northern boundary of Gandhi Park',
    latitude: 450,
    longitude: 150,
    upvotes: 35,
    hasUpvoted: false,
    reporterName: 'Arundhati Roy',
    reporterAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
    reporterRole: 'Volunteer',
    timestamp: '2026-06-26T08:10:00Z',
    imageUrl: 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=600',
    comments: [],
    timeline: [
      {
        status: 'Logged',
        title: 'Logged',
        description: 'Environment and Horticulture wing alerted.',
        timestamp: '2026-06-26T08:10:00Z',
        isCompleted: true
      },
      {
        status: 'In Progress',
        title: 'Site Visit Scheduled',
        description: 'Scheduled with Chief Horticulturist.',
        timestamp: '',
        isCompleted: false
      },
      {
        status: 'Resolved',
        title: 'Restoration Treatment',
        description: 'Bio-remediation and protective enclosure.',
        timestamp: '',
        isCompleted: false
      }
    ]
  }
];

export const SEED_ANNOUNCEMENTS: Announcement[] = [
  {
    id: 'ann-1',
    title: 'Ward 4 Clean-Up & Anti-Litter Drive',
    content: 'Join the Swachh Cantt volunteer taskforce this Saturday at Circular Road Children’s Park. We will be painting murals on cleared walls, planting native saplings, and distributing recycling guidelines to nearby shops. High-tea and gardening gloves will be provided!',
    type: 'Event',
    date: '2026-06-28',
    department: 'Urban Forestry & Sanitation Cell',
    readCount: 145
  },
  {
    id: 'ann-2',
    title: 'Scheduled Water Outage in Sectors 3 & 4',
    content: 'Due to essential maintenance and filter replacement at the Central Cantt Water Treatment Plant, there will be a complete suspension of water supply on June 29th (Monday) from 9:00 AM to 4:00 PM. Residents are requested to store sufficient water in advance.',
    type: 'Alert',
    date: '2026-06-29',
    department: 'Water Supply Department',
    readCount: 382
  },
  {
    id: 'ann-3',
    title: 'Launch of New Portal Feature: Auto-Escalation',
    content: 'To increase bureaucratic accountability, reports with more than 30 upvotes that remain unresolved for 14 working days will now be automatically escalated to the Commissioner’s dashboard. Thank you for driving transparency!',
    type: 'Update',
    date: '2026-06-25',
    department: 'District Governance Admin',
    readCount: 520
  }
];

export const SEED_LEADERBOARD: LeaderboardUser[] = [
  {
    id: 'u-1',
    name: 'Siddharth Sharma',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
    role: 'Volunteer',
    points: 740,
    reportsFiled: 15,
    reportsResolved: 12,
    badge: 'Civic Guardian'
  },
  {
    id: 'u-2',
    name: 'Karan Malhotra',
    avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150',
    role: 'Volunteer',
    points: 620,
    reportsFiled: 11,
    reportsResolved: 9,
    badge: 'Sanitation Champion'
  },
  {
    id: 'u-3',
    name: 'Meera Deshmukh',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150',
    role: 'Resident',
    points: 350,
    reportsFiled: 6,
    reportsResolved: 4,
    badge: 'Vigilant Neighbor'
  },
  {
    id: 'u-4',
    name: 'Arundhati Roy',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
    role: 'Volunteer',
    points: 310,
    reportsFiled: 5,
    reportsResolved: 3,
    badge: 'Green Hero'
  },
  {
    id: 'u-5',
    name: 'Anjali Gupta',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
    role: 'Volunteer',
    points: 290,
    reportsFiled: 4,
    reportsResolved: 3,
    badge: 'Community Catalyst'
  }
];

export const SEED_STATS: NeighborhoodStats = {
  civicHealthScore: 84,
  totalIssues: 124,
  resolvedIssues: 92,
  inProgressIssues: 18,
  openIssues: 14,
  averageTurnaroundHours: 38
};

export const HOT_PRESETS = [
  {
    title: 'Pothole cluster',
    description: 'Dangerous pothole cluster requiring cold asphalt patch repair.',
    category: 'Infrastructure',
    imageUrl: 'https://images.unsplash.com/photo-1515162305285-0293e4767cc2?w=600'
  },
  {
    title: 'Broken Streetlight',
    description: 'Streetlight completely inactive, creating an dark unsafe corridor.',
    category: 'Utilities',
    imageUrl: 'https://images.unsplash.com/photo-1509024644558-2f56ce76c090?w=600'
  },
  {
    title: 'Illegal Garbage Dumping',
    description: 'Large pile of household garbage and plastics accumulating in public space.',
    category: 'Sanitation',
    imageUrl: 'https://images.unsplash.com/photo-1611284446314-60a58ac0deb9?w=600'
  },
  {
    title: 'Shattered Mirror / Blindspot',
    description: 'Shattered mirror or lack of safety mirrors in crucial hairpin curves.',
    category: 'Safety',
    imageUrl: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=600'
  },
  {
    title: 'Uprooted / Dry Centennial Tree',
    description: 'Drying heritage tree or heavy broken branch dangling dangerously over path.',
    category: 'Environment',
    imageUrl: 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=600'
  }
];
