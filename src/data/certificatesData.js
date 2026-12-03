/**
 * Certificates & Achievements Data
 * 
 * Centralized, easily editable records.
 * Replace placeholder tokens with your genuine certificate credentials, 
 * issuing bodies, dates, and verification IDs when available.
 */

export const CERTIFICATES_DATA = [
  {
    id: 'cert-internship',
    title: 'Full Stack Web Development Internship Certificate',
    category: 'Internship',
    issuer: '[Internship Organization Name - Editable]',
    issueDate: '[Issue Date / Year - Editable]',
    credentialId: '[Credential ID - Optional]',
    image: '/certificates/internship-cert.svg',
    summary: 'Awarded upon successful completion of a comprehensive web development internship covering client-side React architectures, Express REST APIs, and database connectivity.',
    skills: ['React.js', 'Node.js', 'Express.js', 'MySQL', 'Git Workflows'],
    verificationUrl: null // Add live verification link if applicable
  },
  {
    id: 'cert-fullstack',
    title: 'Full Stack Web Engineering Certification',
    category: 'Technical',
    issuer: '[Issuing Authority / Technical Institute - Editable]',
    issueDate: '[Issue Date / Year - Editable]',
    credentialId: '[Credential ID - Optional]',
    image: '/certificates/fullstack-cert.svg',
    summary: 'Professional certification demonstrating competency in modern frontend libraries, server runtime environments, asynchronous APIs, and full-stack software life cycles.',
    skills: ['React 19', 'JavaScript (ES6+)', 'Node.js', 'REST APIs', 'Vite'],
    verificationUrl: null
  },
  {
    id: 'cert-database',
    title: 'Relational Database & MySQL Specialization',
    category: 'Technical',
    issuer: '[Database Certification Body - Editable]',
    issueDate: '[Issue Date / Year - Editable]',
    credentialId: '[Credential ID - Optional]',
    image: '/certificates/database-cert.svg',
    summary: 'Specialized certification in relational database modeling, normalization principles, complex SQL queries, transaction management, and connection pooling.',
    skills: ['MySQL', 'RDBMS', 'SQL Optimization', 'Indexing', 'Connection Pools'],
    verificationUrl: null
  },
  {
    id: 'cert-training-web',
    title: 'Web Engineering & Scalable Systems Training',
    category: 'Training',
    issuer: '[Technical Training Academy - Editable]',
    issueDate: '[Issue Date / Year - Editable]',
    credentialId: '[Credential ID - Optional]',
    image: '/certificates/training-cert.svg',
    summary: 'Intensive professional training focusing on software engineering principles, modular architecture patterns, API security standards, and responsive web design.',
    skills: ['Software Design', 'API Security', 'Component Patterns', 'Performance'],
    verificationUrl: null
  }
];

export const ACHIEVEMENTS_DATA = [
  {
    id: 'achieve-research-publication',
    title: 'Peer-Reviewed Research Publication: AI in Medical Diagnosis',
    category: 'Research Publication',
    organization: '[Conference / Journal Proceedings - Editable]',
    date: '[Publication Year - Editable]',
    image: '/certificates/research-paper.svg',
    summary: 'Authored and presented academic research on deep learning architectures for assisted pathological image classification and clinical decision-support systems.',
    highlights: [
      'Peer-reviewed and accepted in scientific conference proceedings',
      'Investigated convolutional neural networks for early clinical anomaly detection',
      'Benchmarked pathological classification accuracy across open medical datasets'
    ]
  },
  {
    id: 'achieve-academic-merit',
    title: 'Postgraduate Academic Merit Recognition',
    category: 'Academic Achievement',
    organization: '[University / Department Academic Council - Editable]',
    date: '[Academic Year - Editable]',
    image: '/certificates/academic-achievement.svg',
    summary: 'Recognized for consistent academic excellence, coursework distinction, and contributions to computer science and software development initiatives during MCA studies.',
    highlights: [
      'Excellence in Advanced Software Engineering & Database Systems coursework',
      'Active leadership in technical seminars and laboratory peer mentorship',
      'Demonstrated high standing in departmental academic evaluations'
    ]
  }
];

export const CERTIFICATE_CATEGORIES = [
  'All Credentials',
  'Certificates',
  'Achievements & Research'
];
