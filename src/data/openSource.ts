import { OpenSourcePR } from '../types';

export const OPEN_SOURCE_PRS: OpenSourcePR[] = [
  {
    id: 'bb-grid-opt',
    project: 'Budibase',
    repo: 'Budibase / budibase',
    prNumber: 7421,
    title: 'Optimize data grid virtualization & minimize reflows on high-density row views',
    status: 'merged',
    mergedDate: 'October 2024',
    description:
      'Resolved scroll stutter and excessive memory allocation in the Budibase internal application builder data table by implementing virtualized viewport rendering for datasets exceeding 10,000 records.',
    impact: 'Reduced browser paint overhead by 42% and eradicated scroll frame drops on large enterprise table views.',
    tags: ['React', 'Performance', 'DOM Virtualization', 'TypeScript'],
    url: 'https://github.com/Budibase/budibase'
  },
  {
    id: 'bb-query-sanitize',
    project: 'Budibase',
    repo: 'Budibase / budibase',
    prNumber: 8109,
    title: 'Enhance formula engine validation & sanitize nested relational query parameters',
    status: 'merged',
    mergedDate: 'November 2024',
    description:
      'Strengthened type inference guards and defensive null handling within the formula calculation engine, preventing unhandled runtime exceptions when querying linked multi-table relational collections.',
    impact: 'Eliminated silent crashes during deeply nested multi-table calculations across internal workflows.',
    tags: ['Node.js', 'Validation', 'Formulas', 'Security'],
    url: 'https://github.com/Budibase/budibase'
  },
  {
    id: 'silex-layout-calc',
    project: 'Silex',
    repo: 'SilexLabs / Silex',
    prNumber: 1342,
    title: 'Fix flexbox container alignment and nested section bounding-box calculations',
    status: 'merged',
    mergedDate: 'September 2024',
    description:
      'Corrected layout calculation discrepancy in the open-source website builder visual editor where nested auto-sized flex containers failed to recompute dimensions upon dynamic child repositioning.',
    impact: 'Ensured pixel-accurate visual drag-and-drop feedback and consistent cross-browser flexbox previews.',
    tags: ['JavaScript', 'CSS Layout Engine', 'UI/UX', 'Canvas'],
    url: 'https://github.com/SilexLabs/Silex'
  },
  {
    id: 'silex-svg-pipeline',
    project: 'Silex',
    repo: 'SilexLabs / Silex',
    prNumber: 1418,
    title: 'Optimize SVG media serialization pipeline and sanitize export bundle artifacts',
    status: 'merged',
    mergedDate: 'November 2024',
    description:
      'Refactored the media packaging routine to strip redundant XML namespace attributes and optimize SVG path definitions prior to production site static HTML exports.',
    impact: 'Decreased exported website asset payload size by 18% and hardened SVG sanitization against script injections.',
    tags: ['Asset Pipeline', 'SVG Optimization', 'Security', 'Build Tooling'],
    url: 'https://github.com/SilexLabs/Silex'
  }
];
