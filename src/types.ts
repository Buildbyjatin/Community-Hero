export type ReportCategory = 'Infrastructure' | 'Sanitation' | 'Safety' | 'Utilities' | 'Environment';

export type ReportStatus = 'Open' | 'In Progress' | 'Resolved';

export interface Comment {
  id: string;
  authorName: string;
  authorAvatar: string;
  authorRole: 'Resident' | 'Volunteer' | 'Official';
  text: string;
  timestamp: string;
}

export interface ProgressMilestone {
  status: ReportStatus | 'Logged';
  title: string;
  description: string;
  timestamp: string;
  isCompleted: boolean;
}

export interface Report {
  id: string;
  title: string;
  description: string;
  category: ReportCategory;
  status: ReportStatus;
  locationName: string;
  latitude: number; // For rendering on custom GIS SVG Map
  longitude: number; // For rendering on custom GIS SVG Map
  upvotes: number;
  hasUpvoted: boolean;
  reporterName: string;
  reporterAvatar: string;
  reporterRole: 'Resident' | 'Volunteer' | 'Official';
  timestamp: string;
  imageUrl?: string;
  comments: Comment[];
  timeline: ProgressMilestone[];
  officialResponse?: {
    responderName: string;
    responderTitle: string;
    responderAvatar: string;
    text: string;
    timestamp: string;
  };
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  type: 'Alert' | 'Event' | 'Update';
  date: string;
  department: string;
  readCount: number;
}

export interface LeaderboardUser {
  id: string;
  name: string;
  avatar: string;
  role: 'Resident' | 'Volunteer';
  points: number;
  reportsFiled: number;
  reportsResolved: number;
  badge: string;
}

export interface NeighborhoodStats {
  civicHealthScore: number;
  totalIssues: number;
  resolvedIssues: number;
  inProgressIssues: number;
  openIssues: number;
  averageTurnaroundHours: number;
}
