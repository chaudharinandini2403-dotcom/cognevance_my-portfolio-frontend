/**
 * Portfolio Projects Data
 * 
 * Centralized, easily editable project configurations.
 * To add or edit projects, update or append items to this array.
 * Note: Repository and demo links can be populated with real URLs when deployed.
 */
export const PROJECTS_DATA = [
  {
    id: 'online-learning-platform',
    title: 'Online Learning Platform',
    category: 'Full Stack',
    shortDesc: 'Comprehensive learning management system featuring interactive course modules, progress tracking, and video lectures.',
    fullDesc: 'An end-to-end e-learning platform engineered for students and educators. Features role-based dashboards, course enrollment workflows, real-time quiz evaluations, and persistent progress tracking backed by a relational database schema.',
    image: '/projects/online-learning.svg',
    technologies: ['React.js', 'Node.js', 'Express.js', 'MySQL', 'CSS3', 'REST API'],
    features: [
      'Interactive course catalog with keyword search and category filtering',
      'Student progress dashboard with completion metrics and certification',
      'Instructor portal for curriculum authoring and assignment grading',
      'Secure authentication and database connection pooling'
    ],
    githubUrl: null, // Fill with your GitHub repo URL e.g. 'https://github.com/username/project'
    demoUrl: null   // Fill with your live deployment URL e.g. 'https://project-demo.com'
  },
  {
    id: 'internship-ecosystem',
    title: 'Internship Ecosystem',
    category: 'Full Stack',
    shortDesc: 'A centralized portal bridging student applicants with verified company recruiters for streamlined internship hiring.',
    fullDesc: 'A full-stack employment ecosystem tailored for university students and corporate recruiters. Streamlines resume submissions, applicant tracking, interview scheduling, and status notifications through automated backend pipelines.',
    image: '/projects/internship-ecosystem.svg',
    technologies: ['React.js', 'Node.js', 'Express.js', 'MySQL', 'Axios', 'JWT Auth'],
    features: [
      'Dual portal for student job seekers and corporate hiring teams',
      'Application tracking pipeline with stage-by-stage status updates',
      'Resume parser and automated qualification matching',
      'Relational database architecture for candidate records and interview logs'
    ],
    githubUrl: null,
    demoUrl: null
  },
  {
    id: 'vr-evacuation-simulation',
    title: 'VR Evacuation Simulation',
    category: 'Game & VR',
    shortDesc: 'Immersive virtual reality spatial simulation designed to train occupants on emergency building evacuation procedures.',
    fullDesc: 'An interactive virtual reality simulation modeling realistic building emergency scenarios. Evaluates human evacuation behavior, spatial awareness, and response times through 3D navigation and dynamic environmental hazards.',
    image: '/projects/vr-evacuation.svg',
    technologies: ['Virtual Reality (VR)', 'Three.js / WebXR', 'JavaScript', 'HTML5', '3D Modeling'],
    features: [
      'Immersive 3D architectural environment with spatial audio cues',
      'Dynamic hazard generation (smoke, blocked corridors, emergency alarms)',
      'Real-time pathfinding telemetry and evacuation time calculation',
      'Interactive user controls compatible with VR headsets and web viewports'
    ],
    githubUrl: null,
    demoUrl: null
  },
  {
    id: 'ai-medical-diagnosis-research',
    title: 'AI in Medical Diagnosis Research',
    category: 'AI & Research',
    shortDesc: 'Deep learning diagnostic research platform for automated medical imaging analysis and clinical decision support.',
    fullDesc: 'An academic research initiative investigating convolutional neural networks and predictive machine learning models for assisted clinical diagnosis. Provides comparative evaluation of diagnostic accuracy across pathological scans and clinical datasets.',
    image: '/projects/ai-medical-diagnosis.svg',
    technologies: ['Python', 'Deep Learning', 'Computer Vision', 'Data Science', 'Flask / REST API'],
    features: [
      'Automated medical imaging classification and anomaly detection',
      'Heatmap visualization highlighting critical diagnostic regions',
      'Comparative benchmarking across multiple neural network architectures',
      'Comprehensive clinical reporting and confidence scoring'
    ],
    githubUrl: null,
    demoUrl: null
  },
  {
    id: 'fanta-ecommerce-website',
    title: 'Fanta Ecommerce Website',
    category: 'Frontend',
    shortDesc: 'Vibrant, high-conversion beverage brand ecommerce store featuring 3D flavor showcases and dynamic cart interactions.',
    fullDesc: 'A responsive, high-energy ecommerce web application dedicated to beverage discovery. Built with modern UI micro-interactions, smooth scroll transitions, dynamic product filtering, cart drawer management, and checkout simulation.',
    image: '/projects/fanta-ecommerce.svg',
    technologies: ['React.js', 'HTML5', 'CSS3', 'JavaScript', 'Framer Motion', 'Responsive Design'],
    features: [
      'Fluid product transitions and interactive flavor selection showcase',
      'Dynamic shopping cart drawer with local storage persistence',
      'Custom beverage configurator and nutritional information modals',
      'Fully responsive mobile-first layout with smooth touch gestures'
    ],
    githubUrl: null,
    demoUrl: null
  },
  {
    id: 'cyber-detective-web-game',
    title: 'Cyber Detective Web Game',
    category: 'Game & VR',
    shortDesc: 'Interactive browser-based cybersecurity investigative mystery game with terminal puzzles and cryptographic challenges.',
    fullDesc: 'An educational cybersecurity web game placing the user in the role of a digital forensic analyst. Players investigate network breaches, decipher encrypted clues, inspect server logs, and isolate cyber threats through interactive puzzles.',
    image: '/projects/cyber-detective.svg',
    technologies: ['JavaScript', 'HTML5 Canvas', 'CSS3', 'Audio APIs', 'Terminal Emulation'],
    features: [
      'Realistic in-browser terminal emulator with interactive command line',
      'Progressive mystery storylines with cryptography and network puzzles',
      'Decryption minigames, cipher cracking, and forensic file inspection',
      'Persistent game state, achievements, and time-attack leaderboard'
    ],
    githubUrl: null,
    demoUrl: null
  }
];

export const PROJECT_CATEGORIES = [
  'All',
  'Full Stack',
  'AI & Research',
  'Game & VR',
  'Frontend'
];
