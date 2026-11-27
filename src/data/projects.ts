import { Project } from '../types';

export const PROJECTS: Project[] = [
  {
    id: 'coderank',
    title: 'CodeRank',
    shortTagline: 'Real-Time Algorithmic Assessment & Competitive Arena',
    badge: 'Flagship Platform',
    category: 'Full-Stack Engineering & Distributed Systems',
    year: '2024 - Present',
    accentColor: '#0B3C9B',
    description:
      'CodeRank is an enterprise-ready competitive programming platform and automated code assessment environment. It was designed from the ground up to support high-concurrency coding tournaments, university hackathons, and technical hiring evaluations with sub-millisecond leaderboard synchronization.',
    features: [
      'Sandboxed execution engine running untrusted code in isolated container runtimes with strict CPU/memory limits',
      'Real-time streaming test case verification and execution output via WebSocket channels',
      'Dynamic algorithmic leaderboard with weighted ELO rating calculations and anti-plagiarism heuristics',
      'Multi-language compilation support with detailed runtime telemetry (execution time, memory footprints, stack traces)',
      'Rich editorial challenge creator with markdown test suites and hidden boundary cases'
    ],
    techStack: [
      'React',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Redis',
      'Docker',
      'WebSockets',
      'Tailwind CSS'
    ],
    architecture:
      'Engineered with an asynchronous decoupled worker queue. When a user submits code, Express dispatches the payload to an isolated Redis job queue. Dedicated worker nodes pull submissions, spin up sandboxed containers, compile and execute against hidden datasets, and stream execution verdicts directly back through WebSocket connections to the client.',
    metrics: [
      { label: 'Evaluation Latency', value: '< 65ms' },
      { label: 'Concurrent Users', value: '5,000+' },
      { label: 'Sandbox Isolation', value: '100% Cgroup' },
      { label: 'System Uptime', value: '99.9%' }
    ],
    liveUrl: 'https://github.com/saifullahjafri/coderank',
    githubUrl: 'https://github.com/saifullahjafri/coderank'
  },
  {
    id: 'campus-event',
    title: 'Campus Event & Venue Booking Management System',
    shortTagline: 'Institutional Facility Scheduling & Automated Approval Pipeline',
    badge: 'Enterprise System',
    category: 'Enterprise Resource Management & Automation',
    year: '2024',
    accentColor: '#1E2127',
    description:
      'A comprehensive institutional venue and facility reservation suite built to eliminate double-booking disasters and streamline departmental approval chains across university campuses, auditoriums, seminar halls, and laboratory venues.',
    features: [
      'Temporal collision detection algorithm preventing overlapping venue slots with sub-minute granularity',
      'Multi-tiered role-based approval pipelines (Dean, HOD, Facility Director, Security Dispatch)',
      'Digital attendee ticketing with encrypted QR codes and high-speed mobile check-in verification',
      'Automated PDF invoice generation, resource request manifests (AV gear, sound, podiums), and email alerts',
      'Interactive visual campus calendar with filterable departmental booking statuses'
    ],
    techStack: [
      'React',
      'Node.js',
      'Express.js',
      'MongoDB',
      'JWT / RBAC',
      'PDFKit',
      'Nodemailer',
      'Tailwind CSS'
    ],
    architecture:
      'Employs a transactional reservation state machine in MongoDB backed by temporal indexing. State transitions (Requested -> Department Approved -> Facility Head Approved -> Confirmed) trigger event listeners that dispatch notification emails and emit audit log records, ensuring regulatory compliance and zero scheduling friction.',
    metrics: [
      { label: 'Scheduling Conflicts', value: '0 (Eliminated)' },
      { label: 'Venues Managed', value: '450+' },
      { label: 'Approval Speed', value: '3x Faster' },
      { label: 'QR Scan Check-in', value: '< 1.2s' }
    ],
    liveUrl: 'https://github.com/saifullahjafri/campus-venue-booking',
    githubUrl: 'https://github.com/saifullahjafri/campus-venue-booking'
  }
];
