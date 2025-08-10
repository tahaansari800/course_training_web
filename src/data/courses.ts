export interface Course {
  id: string;
  slug: string;
  title: string;
  category: string;
  subcategory: string;
  duration: string;
  level: string;
  price: string;
  description: string;
  image: string;
  features: string[];
  curriculum: {
    module: string;
    topics: string[];
  }[];
  prerequisites: string[];
  certification: string;
  instructor: string;
  rating: number;
  studentsEnrolled: number;
}

export type CourseCategory = 
  | 'NEBOSH Courses'
  | 'IOSH Courses'
  | 'OSHA Courses'
  | 'ISO Lead Auditor Courses'
  | 'HACCP Food Safety'
  | 'CPD Standards Courses'
  | 'HSE Diploma Courses'
  | 'Fire Safety Courses'
  | 'Offshore Safety Courses'
  | 'Industrial Safety'
  | 'Food Safety';

export const courses: Course[] = [
  {
    id: '1',
    slug: 'nebosh-igc',
    title: 'NEBOSH International General Certificate (IGC)',
    category: 'NEBOSH Courses',
    subcategory: 'International Certifications',
    duration: '132 Hours',
    level: 'Level 3',
    price: 'Contact for Price',
    description: 'A well renowned level-3 certification assist to control occupational hazards at the workplace with adequate practical knowledge.',
    image: 'https://images.pexels.com/photos/416978/pexels-photo-416978.jpeg?auto=compress&cs=tinysrgb&w=800',
    features: [
      'Internationally recognized qualification',
      'NEBOSH Gold Learning Partner',
      'Practical workplace assessment',
      'Flexible learning options',
      'Career advancement opportunities'
    ],
    curriculum: [
      {
        module: 'IG1: Management of Health and Safety',
        topics: ['Why we should manage workplace H&S', 'How H&S management systems work', 'Managing risk', 'Health and safety monitoring']
      },
      {
        module: 'IG2: Risk Assessment',
        topics: ['Physical and psychological health', 'Musculoskeletal health', 'Chemical and biological agents', 'General workplace issues']
      }
    ],
    prerequisites: ['Good understanding of English', 'No prior qualifications required'],
    certification: 'NEBOSH International General Certificate',
    instructor: 'NEBOSH Certified Expert',
    rating: 4.8,
    studentsEnrolled: 500
  },
  {
    id: '2',
    slug: 'nebosh-idip',
    title: 'NEBOSH International Diploma (IDip)',
    category: 'NEBOSH Courses',
    subcategory: 'International Diplomas',
    duration: '500 Hours',
    level: 'Level 6',
    price: 'Contact for Price',
    description: 'One of the highest level certification in HSE management (level-6) helps to develop strategy and raise HSE standards in workplace.',
    image: 'https://images.pexels.com/photos/1108101/pexels-photo-1108101.jpeg?auto=compress&cs=tinysrgb&w=800',
    features: [
      'Degree-level qualification',
      'Global recognition',
      'Advanced technical knowledge',
      'Professional development',
      'Career progression to senior roles'
    ],
    curriculum: [
      {
        module: 'Unit ID1: Know workplace health and safety principles',
        topics: ['Health and safety principles', 'Loss causation and incident investigation', 'Measuring and reviewing performance']
      },
      {
        module: 'Unit ID2: Control workplace health issues',
        topics: ['Managing occupational health', 'Hygiene', 'Hazardous substances', 'Physical and psychological health']
      },
      {
        module: 'Unit ID3: Control workplace safety issues',
        topics: ['Workplace hazards and risk control', 'Fire and explosion', 'Workplace machinery', 'Work equipment']
      }
    ],
    prerequisites: ['NEBOSH IGC or equivalent Level 3 qualification', 'Professional experience recommended'],
    certification: 'NEBOSH International Diploma',
    instructor: 'Senior NEBOSH Expert',
    rating: 4.9,
    studentsEnrolled: 200
  },
  {
    id: '3',
    slug: 'iosh-managing-safely',
    title: 'IOSH Managing Safely',
    category: 'IOSH Courses',
    subcategory: 'Management Training',
    duration: '24 Hours',
    level: 'Intermediate',
    price: 'Contact for Price',
    description: 'Essential health and safety training for managers and supervisors in any sector, providing practical knowledge and skills.',
    image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800',
    features: [
      'Globally recognized certification',
      'Practical risk management skills',
      'Interactive learning sessions',
      'Real-world case studies',
      'Immediate workplace application'
    ],
    curriculum: [
      {
        module: 'Introduction & Risk Assessment',
        topics: ['Safety management basics', 'Risk assessment practice', 'Risk control hierarchy', 'Rating risks']
      },
      {
        module: 'Control & Review',
        topics: ['Identifying hazards', 'Investigating accidents', 'Measuring performance', 'Environmental protection']
      }
    ],
    prerequisites: ['No prior qualifications required', 'Management or supervisory role'],
    certification: 'IOSH Managing Safely Certificate',
    instructor: 'IOSH Certified Trainer',
    rating: 4.7,
    studentsEnrolled: 350
  },
  {
    id: '4',
    slug: 'nebosh-psm',
    title: 'NEBOSH HSE Certificate in Process Safety Management',
    category: 'NEBOSH Courses',
    subcategory: 'Process Safety',
    duration: '40 Hours',
    level: 'Level 4',
    price: 'Contact for Price',
    description: 'A level-4 safety qualification comprises of engineering and management skills provides preventive measures to manage the process safety risks.',
    image: 'https://images.pexels.com/photos/2760241/pexels-photo-2760241.jpeg?auto=compress&cs=tinysrgb&w=800',
    features: [
      'Industry-specific qualification',
      'Process safety focus', 
      'Hazard management',
      'Risk control strategies',
      'Best practice implementation'
    ],
    curriculum: [
      {
        module: 'Process Safety Leadership',
        topics: ['Management systems', 'Human factors', 'Process safety hazards', 'Risk management']
      },
      {
        module: 'Process Safety Management',
        topics: ['Asset integrity', 'Emergency planning', 'Fire and explosion', 'Safe systems of work']
      }
    ],
    prerequisites: ['Technical background preferred', 'Process industry experience helpful'],
    certification: 'NEBOSH PSM Certificate',
    instructor: 'Process Safety Expert',
    rating: 4.8,
    studentsEnrolled: 150
  },
  {
    id: '5',
    slug: 'advanced-diploma-hse',
    title: 'Advanced Diploma in Occupational Health, Safety & Environmental Management',
    category: 'HSE Diploma Courses',
    subcategory: 'Environmental Health & Safety',
    duration: '12 Months',
    level: 'Advanced',
    price: 'Contact for Price',
    description: 'Comprehensive program covering occupational health, safety, and environmental management systems for industry professionals.',
    image: 'https://images.pexels.com/photos/1108101/pexels-photo-1108101.jpeg?auto=compress&cs=tinysrgb&w=800',
    features: [
      'Complete HSE coverage',
      'Industry case studies',
      'Practical projects',
      'Professional development',
      'Career advancement'
    ],
    curriculum: [
      {
        module: 'Health & Safety Management',
        topics: ['Management systems', 'Risk assessment', 'Legal compliance', 'Safety culture']
      },
      {
        module: 'Environmental Management',
        topics: ['Environmental aspects', 'Impact assessment', 'Sustainability', 'Waste management']
      },
      {
        module: 'Risk Management',
        topics: ['Hazard identification', 'Control measures', 'Emergency planning', 'Performance monitoring']
      }
    ],
    prerequisites: ['Basic HSE knowledge', 'Work experience preferred'],
    certification: 'Advanced HSE Diploma',
    instructor: 'Senior HSE Professional',
    rating: 4.8,
    studentsEnrolled: 180
  },
  {
    id: '6',
    slug: 'construction-safety-diploma',
    title: 'Diploma in Construction Safety',
    category: 'HSE Diploma Courses',
    subcategory: 'Construction Safety',
    duration: '6 Months',
    level: 'Professional',
    price: 'Contact for Price',
    description: 'Specialized training in construction site safety management, risk assessment, and regulatory compliance.',
    image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800',
    features: [
      'Construction-specific content',
      'Site safety management',
      'Practical assessment',
      'Regulatory compliance',
      'Industry recognition'
    ],
    curriculum: [
      {
        module: 'Construction Safety Fundamentals',
        topics: ['Site safety basics', 'Risk assessment', 'Safety legislation', 'PPE requirements']
      },
      {
        module: 'Hazard Management',
        topics: ['Working at height', 'Excavation safety', 'Plant & equipment', 'Material handling']
      },
      {
        module: 'Site Management',
        topics: ['Safety planning', 'Contractor management', 'Emergency procedures', 'Documentation']
      }
    ],
    prerequisites: ['Construction industry experience', 'Basic safety knowledge'],
    certification: 'Construction Safety Diploma',
    instructor: 'Construction Safety Expert',
    rating: 4.7,
    studentsEnrolled: 220
  },
  {
    id: '7',
    slug: 'iso-45001-lead-auditor',
    title: 'ISO 45001:2018 OHSMS Lead Auditor Training',
    category: 'ISO Lead Auditor Courses',
    subcategory: 'Occupational Health & Safety',
    duration: '40 Hours',
    level: 'Advanced',
    price: 'Contact for Price',
    description: 'Comprehensive training on ISO 45001:2018 Occupational Health and Safety Management Systems auditing.',
    image: 'https://images.pexels.com/photos/3862132/pexels-photo-3862132.jpeg?auto=compress&cs=tinysrgb&w=800',
    features: [
      'Internationally recognized qualification',
      'Lead auditor certification',
      'Practical audit experience',
      'Management system expertise',
      'Industry best practices'
    ],
    curriculum: [
      {
        module: 'ISO 45001 Framework',
        topics: ['Understanding OHSMS', 'Standard requirements', 'Risk-based thinking', 'Leadership and commitment']
      },
      {
        module: 'Auditing Skills',
        topics: ['Audit planning', 'Conducting audits', 'Writing nonconformities', 'Audit reporting']
      }
    ],
    prerequisites: ['Basic knowledge of OHS', 'Understanding of management systems'],
    certification: 'ISO 45001 Lead Auditor',
    instructor: 'Certified Lead Auditor',
    rating: 4.8,
    studentsEnrolled: 175
  },
  {
    id: '8',
    slug: 'haccp-level-3',
    title: 'Level 3 HACCP Training for Catering & Retail',
    category: 'HACCP Food Safety',
    subcategory: 'Catering & Retail',
    duration: '21 Hours',
    level: 'Level 3',
    price: 'Contact for Price',
    description: 'Advanced HACCP training for food safety management in catering and retail environments.',
    image: 'https://images.pexels.com/photos/3184192/pexels-photo-3184192.jpeg?auto=compress&cs=tinysrgb&w=800',
    features: [
      'Recognized certification',
      'Industry-specific training',
      'Practical application',
      'Case studies',
      'Compliance focus'
    ],
    curriculum: [
      {
        module: 'HACCP Principles',
        topics: ['Food safety management', 'Hazard analysis', 'Critical control points', 'Monitoring procedures']
      },
      {
        module: 'Implementation',
        topics: ['System development', 'Documentation', 'Verification', 'Review and update']
      }
    ],
    prerequisites: ['Level 2 Food Safety', 'Industry experience'],
    certification: 'Level 3 HACCP',
    instructor: 'Food Safety Expert',
    rating: 4.7,
    studentsEnrolled: 230
  },
  {
    id: '9',
    slug: 'osha-30-construction',
    title: 'OSHA 30 Hour Construction Industry',
    category: 'OSHA Courses',
    subcategory: 'Construction Safety',
    duration: '30 Hours',
    level: 'Advanced',
    price: 'Contact for Price',
    description: 'Comprehensive safety training for construction industry supervisors and workers.',
    image: 'https://images.pexels.com/photos/159358/construction-site-build-construction-work-159358.jpeg?auto=compress&cs=tinysrgb&w=800',
    features: [
      'OSHA authorized training',
      'Construction focus',
      'Hazard recognition',
      'Prevention strategies',
      'Compliance training'
    ],
    curriculum: [
      {
        module: 'Construction Safety Basics',
        topics: ['OSHA standards', 'Fall protection', 'Electrical safety', 'PPE requirements']
      },
      {
        module: 'Advanced Topics',
        topics: ['Scaffolding', 'Excavation', 'Confined spaces', 'Health hazards']
      }
    ],
    prerequisites: ['Basic English proficiency', 'Construction industry experience helpful'],
    certification: 'OSHA 30-Hour Card',
    instructor: 'OSHA Authorized Trainer',
    rating: 4.9,
    studentsEnrolled: 320
  },
  {
    id: '10',
    slug: 'fire-engineering-diploma',
    title: 'Diploma in Fire Engineering & Safety Management',
    category: 'Fire Safety Courses',
    subcategory: 'Fire Engineering',
    duration: '12 Months',
    level: 'Professional',
    price: 'Contact for Price',
    description: 'Comprehensive training in fire engineering principles and safety management systems.',
    image: 'https://images.pexels.com/photos/266920/pexels-photo-266920.jpeg?auto=compress&cs=tinysrgb&w=800',
    features: [
      'Professional qualification',
      'Engineering focus',
      'Practical training',
      'Industry recognition',
      'Career advancement'
    ],
    curriculum: [
      {
        module: 'Fire Engineering',
        topics: ['Fire science', 'Building materials', 'Fire protection systems', 'Emergency planning']
      },
      {
        module: 'Safety Management',
        topics: ['Risk assessment', 'Safety systems', 'Legal requirements', 'Training programs']
      }
    ],
    prerequisites: ['Technical background', 'Basic engineering knowledge'],
    certification: 'Fire Engineering Diploma',
    instructor: 'Fire Engineering Expert',
    rating: 4.8,
    studentsEnrolled: 145
  }
];

export const getCourseBySlug = (slug: string): Course | undefined => {
  return courses.find(course => course.slug === slug);
};

export const getCoursesByCategory = (category: string): Course[] => {
  return courses.filter(course => course.category === category);
};

export const getCoursesBySubcategory = (subcategory: string): Course[] => {
  return courses.filter(course => course.subcategory === subcategory);
};

export const getCategories = (): string[] => {
  return [...new Set(courses.map(course => course.category))];
};

export const getSubcategoriesByCategory = (category: string): string[] => {
  return [...new Set(
    courses
      .filter(course => course.category === category)
      .map(course => course.subcategory)
  )];
};

export const getFeaturedCourses = (): Course[] => {
  return courses.slice(0, 3);
};