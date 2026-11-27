import { Skill } from '../types';

export const SKILLS: Skill[] = [
  {
    id: 'javascript',
    name: 'JavaScript',
    role: 'Language Core & Runtimes',
    experience: 'Production Core',
    description:
      'Deep command of modern ECMAScript specifications, execution contexts, asynchronous event loops, closures, memory allocation, and performance optimization across client and server environments.',
    keywords: ['ESNext', 'TypeScript', 'Event Loop', 'Async/Await', 'Functional Programming', 'DOM APIs'],
    inkColor: '#0B3C9B',
    iconName: 'Code',
    letterpressDetails: 'Set in 72pt Bold Heavy Woodtype. High-density cobalt ink formula.'
  },
  {
    id: 'react',
    name: 'React',
    role: 'Client-Side Architecture',
    experience: 'Production Core',
    description:
      'Building performant, accessible component systems with modern concurrent React, custom reactive hooks, state orchestration, Three.js integrations, and seamless user experiences.',
    keywords: ['React 18/19', 'R3F / Three.js', 'Hooks Architecture', 'Context API', 'Performance Profiling', 'Virtual DOM'],
    inkColor: '#0B3C9B',
    iconName: 'Layers',
    letterpressDetails: 'Cast in heavy impression alloy. Precision hairline relief.'
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    role: 'Server Runtime & Services',
    experience: 'Production Core',
    description:
      'Developing scalable backend services, non-blocking I/O microservices, streaming pipelines, background workers, and production API backbones utilizing the V8 runtime engine.',
    keywords: ['V8 Engine', 'Streams & Buffers', 'Event-Driven', 'Cluster Workers', 'RESTful Systems', 'WebSocket Services'],
    inkColor: '#0B3C9B',
    iconName: 'Server',
    letterpressDetails: 'Impressed on 300gsm cotton stock with weighted roller compression.'
  },
  {
    id: 'expressjs',
    name: 'Express.js',
    role: 'RESTful API & Middleware Framework',
    experience: 'Production Core',
    description:
      'Architecting resilient RESTful API layers, composable middleware stacks, authentication barriers (JWT/OAuth), strict payload validation, and secure HTTP routing frameworks.',
    keywords: ['Middleware Architecture', 'Route Dispatching', 'CORS & Helmet', 'Rate Limiting', 'Error Pipelines', 'JWT Auth'],
    inkColor: '#0B3C9B',
    iconName: 'Workflow',
    letterpressDetails: 'Deep indentation impression. Cobalt pigment saturation 98%.'
  },
  {
    id: 'mongodb',
    name: 'MongoDB',
    role: 'NoSQL Document Database',
    experience: 'Production Core',
    description:
      'Engineering scalable document schemas, complex multi-stage aggregation pipelines, compound indexing strategies, replica set configurations, and atomic transaction guarantees.',
    keywords: ['Aggregation Pipelines', 'Schema Design', 'Compound Indexing', 'ACID Transactions', 'Mongoose ODM', 'Atlas Clustering'],
    inkColor: '#0B3C9B',
    iconName: 'Database',
    letterpressDetails: 'Final impression lockup. High-pressure cylinder contact.'
  }
];
