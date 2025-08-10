export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  course: string;
  rating: number;
  content: string;
  image: string;
  date: string;
}

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Rajesh Kumar',
    role: 'Safety Manager',
    company: 'Tata Steel',
    course: 'Safety Management System',
    rating: 5,
    content: 'The Safety Management System course was exceptional. The practical approach and real-world examples helped me implement effective safety protocols in my organization. Highly recommended!',
    image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150',
    date: '2024-01-15'
  },
  {
    id: '2',
    name: 'Priya Sharma',
    role: 'Environmental Consultant',
    company: 'Green Solutions Pvt Ltd',
    course: 'Environmental Management (ISO 14001)',
    rating: 5,
    content: 'Outstanding training program! The ISO 14001 course provided comprehensive knowledge about environmental management systems. The instructors were knowledgeable and supportive throughout.',
    image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150',
    date: '2024-01-20'
  },
  {
    id: '3',
    name: 'Mohammed Ali',
    role: 'Quality Assurance Lead',
    company: 'Mahindra & Mahindra',
    course: 'Quality Management (ISO 9001)',
    rating: 5,
    content: 'The quality management course exceeded my expectations. The content was well-structured, and the practical exercises helped me understand ISO 9001 requirements thoroughly.',
    image: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=150',
    date: '2024-02-05'
  },
  {
    id: '4',
    name: 'Sunita Patel',
    role: 'Fire Safety Officer',
    company: 'Reliance Industries',
    course: 'Fire Safety Management',
    rating: 4,
    content: 'Great course for anyone looking to specialize in fire safety. The hands-on training with fire safety equipment was particularly valuable. Good job placement support too.',
    image: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=150',
    date: '2024-02-12'
  },
  {
    id: '5',
    name: 'Amit Gupta',
    role: 'HSE Manager',
    company: 'L&T Construction',
    course: 'Occupational Health & Safety',
    rating: 5,
    content: 'Comprehensive OHS training that covered all aspects of workplace safety. The course material was up-to-date with current regulations and industry best practices.',
    image: 'https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg?auto=compress&cs=tinysrgb&w=150',
    date: '2024-02-18'
  },
  {
    id: '6',
    name: 'Kavya Reddy',
    role: 'Risk Analyst',
    company: 'HDFC Bank',
    course: 'Risk Assessment & Management',
    rating: 5,
    content: 'Excellent training on risk management methodologies. The course helped me develop advanced skills in risk assessment and implement effective risk control measures.',
    image: 'https://images.pexels.com/photos/1181424/pexels-photo-1181424.jpeg?auto=compress&cs=tinysrgb&w=150',
    date: '2024-02-25'
  }
];

export const getFeaturedTestimonials = (): Testimonial[] => {
  return testimonials.slice(0, 3);
};