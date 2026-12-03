/**
 * Timeline Data: Education, Experience & Research Activities
 * 
 * Centralized, easily editable timeline records.
 * Replace placeholder entries with your actual college, university, dates, and organizations.
 */

export const EDUCATION_DATA = [
  {
    id: 'edu-mca',
    type: 'education',
    degree: 'Master of Computer Applications (MCA)',
    college: '[College / Department of Computer Applications - Editable]',
    university: '[University Name - Editable]',
    period: '[Academic Year / Batch - Editable]',
    summary: 'Advanced postgraduate curriculum focusing on software engineering methodologies, database architecture, distributed systems, and modern web application development.',
    coursework: [
      'Data Structures & Algorithms',
      'Relational Database Management (MySQL)',
      'Advanced Web Engineering',
      'Software Architecture & Testing',
      'Object-Oriented Analysis & Design',
      'Operating Systems & Networks'
    ]
  },
  {
    id: 'edu-bachelor',
    type: 'education',
    degree: 'Bachelor of Computer Science / BCA',
    college: '[College Name - Editable]',
    university: '[University Name - Editable]',
    period: '[Academic Year / Batch - Editable]',
    summary: 'Undergraduate foundation establishing fundamental computer science theory, core programming paradigms, discrete mathematics, and database management principles.',
    coursework: [
      'Computer Fundamentals',
      'C / C++ & Java Programming',
      'Database Systems & SQL',
      'Web Development Basics (HTML/CSS/JS)',
      'Computer Networks'
    ]
  }
];

export const EXPERIENCE_DATA = [
  {
    id: 'exp-intern-fullstack',
    type: 'experience',
    role: 'Full Stack Web Development Intern',
    organization: '[Organization / Company Name - Editable]',
    duration: '[Internship Duration - e.g. 6 Months / Semester Internship]',
    location: '[Location / Remote - Editable]',
    summary: 'Contributed to front-to-back web application modules, implementing responsive user interfaces in React and building secure REST APIs using Node.js and Express.',
    projectParticipation: [
      'Participated in agile sprints to deliver responsive UI features and bug fixes',
      'Developed reusable component libraries with clean CSS and cross-device testing',
      'Implemented backend endpoints and integrated MySQL database queries with connection pooling',
      'Collaborated on API documentation, version control with Git, and pull request reviews'
    ],
    technologies: ['React.js', 'Node.js', 'Express.js', 'MySQL', 'Git', 'REST APIs']
  },
  {
    id: 'exp-research-ai-med',
    type: 'research',
    role: 'Research Initiative: AI in Medical Diagnosis',
    organization: '[Academic Research Laboratory / University - Editable]',
    duration: '[Project Duration / Academic Term]',
    location: '[Research Lab / Academic]',
    summary: 'Investigated deep learning classification architectures applied to medical image datasets for automated clinical decision assistance.',
    researchActivities: [
      'Surveyed contemporary literature on convolutional neural networks in pathological imaging',
      'Preprocessed and augmented image datasets to optimize model training convergence',
      'Benchmarked neural network classification accuracy against baseline medical diagnostics',
      'Documented comparative findings in academic research project documentation'
    ],
    technologies: ['Python', 'Deep Learning', 'Computer Vision', 'Data Preprocessing']
  },
  {
    id: 'exp-research-vr',
    type: 'research',
    role: 'Research & Project: VR Evacuation Simulation',
    organization: '[Department Project Lab - Editable]',
    duration: '[Project Duration / Academic Term]',
    location: '[Simulation Lab]',
    summary: 'Engineered an interactive 3D spatial simulation to study human navigation and evacuation behavior during emergency scenarios.',
    researchActivities: [
      'Designed architectural 3D environment with interactive spatial waypoints and emergency obstacles',
      'Integrated real-time user movement tracking and evacuation path telemetry analysis',
      'Evaluated spatial audio and visual signposts on egress decision-making efficiency'
    ],
    technologies: ['Virtual Reality (VR)', 'Three.js / WebXR', 'JavaScript', '3D Spatial Modeling']
  }
];
