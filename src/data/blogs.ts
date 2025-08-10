export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  author: string;
  publishDate: string;
  readTime: string;
  image: string;
  tags: string[];
}

export const blogPosts: BlogPost[] = [
  {
    id: '1',
    slug: 'top-5-certifications-safety-officers',
    title: 'Top 5 Certifications for Safety Officers in 2024',
    excerpt: 'Discover the most valuable safety certifications that can boost your career prospects and enhance your professional credibility in the safety industry.',
    content: `
      <p>In today's competitive job market, having the right certifications can make all the difference in your safety career. Here are the top 5 certifications that every safety professional should consider:</p>
      
      <h2>1. Certified Safety Professional (CSP)</h2>
      <p>The CSP certification is one of the most prestigious credentials in the safety field. It demonstrates advanced knowledge in safety management, risk assessment, and regulatory compliance.</p>
      
      <h2>2. Associate Safety Professional (ASP)</h2>
      <p>Perfect for entry-level safety professionals, the ASP certification provides a solid foundation in safety principles and practices.</p>
      
      <h2>3. Occupational Health and Safety Technologist (OHST)</h2>
      <p>This certification focuses on the technical aspects of occupational health and safety, including industrial hygiene and safety engineering.</p>
      
      <h2>4. Construction Health and Safety Technician (CHST)</h2>
      <p>Specifically designed for construction industry professionals, this certification covers construction-specific safety hazards and regulations.</p>
      
      <h2>5. Safety Management Specialist (SMS)</h2>
      <p>This certification emphasizes safety management systems and is ideal for professionals in leadership roles.</p>
      
      <p>Investing in these certifications will not only enhance your knowledge but also significantly improve your career prospects in the safety industry.</p>
    `,
    category: 'Career Development',
    author: 'Dr. Rajesh Kumar',
    publishDate: '2024-01-15',
    readTime: '5 min read',
    image: 'https://images.pexels.com/photos/416978/pexels-photo-416978.jpeg?auto=compress&cs=tinysrgb&w=800',
    tags: ['Certification', 'Career', 'Safety Professional', 'CSP', 'ASP']
  },
  {
    id: '2',
    slug: 'crack-first-safety-officer-interview',
    title: 'How to Crack Your First Safety Officer Interview',
    excerpt: 'Essential tips and strategies to help you succeed in your safety officer interview, including common questions and how to prepare effectively.',
    content: `
      <p>Landing your first safety officer position can be challenging, but with proper preparation, you can ace the interview. Here's your comprehensive guide:</p>
      
      <h2>Research the Company</h2>
      <p>Understanding the company's industry, safety challenges, and culture is crucial. Research their safety record, recent incidents, and safety initiatives.</p>
      
      <h2>Common Interview Questions</h2>
      <ul>
        <li>What is your approach to risk assessment?</li>
        <li>How would you handle a safety violation?</li>
        <li>Describe a time when you improved safety performance</li>
        <li>How do you stay updated with safety regulations?</li>
      </ul>
      
      <h2>Technical Knowledge</h2>
      <p>Be prepared to discuss safety regulations, hazard identification methods, and emergency response procedures relevant to the industry.</p>
      
      <h2>Soft Skills</h2>
      <p>Demonstrate your communication skills, leadership abilities, and problem-solving approach through specific examples.</p>
      
      <h2>Questions to Ask</h2>
      <p>Prepare thoughtful questions about the company's safety culture, training programs, and growth opportunities.</p>
    `,
    category: 'Interview Tips',
    author: 'Ms. Priya Sharma',
    publishDate: '2024-01-22',
    readTime: '7 min read',
    image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800',
    tags: ['Interview', 'Career', 'Job Search', 'Safety Officer', 'Tips']
  },
  {
    id: '3',
    slug: 'common-workplace-safety-mistakes',
    title: 'Common Mistakes in Workplace Safety and How to Avoid Them',
    excerpt: 'Learn about the most frequent workplace safety mistakes that organizations make and discover practical solutions to prevent them.',
    content: `
      <p>Even well-intentioned organizations can make critical safety mistakes. Here are the most common ones and how to avoid them:</p>
      
      <h2>1. Inadequate Training</h2>
      <p>Many organizations provide minimal safety training. Invest in comprehensive, regular training programs that are specific to your industry and workplace hazards.</p>
      
      <h2>2. Poor Communication</h2>
      <p>Safety information must be communicated clearly and consistently. Use multiple channels and ensure messages are understood by all employees.</p>
      
      <h2>3. Ignoring Near Misses</h2>
      <p>Near misses are valuable learning opportunities. Implement a robust reporting system and investigate all incidents thoroughly.</p>
      
      <h2>4. Lack of Management Commitment</h2>
      <p>Safety must be a top priority for leadership. Management should actively participate in safety programs and allocate necessary resources.</p>
      
      <h2>5. Outdated Safety Procedures</h2>
      <p>Regularly review and update safety procedures to reflect current best practices and regulatory changes.</p>
      
      <p>By addressing these common mistakes, organizations can significantly improve their safety performance and protect their workforce.</p>
    `,
    category: 'Safety Management',
    author: 'Mr. Amit Patel',
    publishDate: '2024-02-01',
    readTime: '6 min read',
    image: 'https://images.pexels.com/photos/1108101/pexels-photo-1108101.jpeg?auto=compress&cs=tinysrgb&w=800',
    tags: ['Workplace Safety', 'Safety Management', 'Best Practices', 'Risk Management']
  },
  {
    id: '4',
    slug: 'safety-officer-vs-hse-officer-difference',
    title: 'Safety Officer vs HSE Officer – What\'s the Difference?',
    excerpt: 'Understanding the key differences between Safety Officer and HSE Officer roles, including responsibilities, qualifications, and career paths.',
    content: `
      <p>Many people confuse Safety Officers with HSE Officers. While both roles focus on workplace safety, there are important distinctions:</p>
      
      <h2>Safety Officer Role</h2>
      <p>Safety Officers primarily focus on:</p>
      <ul>
        <li>Workplace safety compliance</li>
        <li>Accident prevention</li>
        <li>Safety training and awareness</li>
        <li>Incident investigation</li>
      </ul>
      
      <h2>HSE Officer Role</h2>
      <p>HSE (Health, Safety, and Environment) Officers have a broader scope:</p>
      <ul>
        <li>Health and safety management</li>
        <li>Environmental compliance</li>
        <li>Occupational health programs</li>
        <li>Sustainability initiatives</li>
      </ul>
      
      <h2>Qualifications</h2>
      <p>Both roles typically require safety certifications, but HSE Officers often need additional environmental management qualifications.</p>
      
      <h2>Career Progression</h2>
      <p>Safety Officers can advance to HSE roles with additional training and experience in environmental management.</p>
      
      <h2>Salary Expectations</h2>
      <p>HSE Officers generally command higher salaries due to their broader responsibilities and specialized knowledge.</p>
    `,
    category: 'Career Guidance',
    author: 'Dr. Meera Joshi',
    publishDate: '2024-02-08',
    readTime: '4 min read',
    image: 'https://images.pexels.com/photos/73833/fire-fighter-fire-portrait-dangerous-73833.jpeg?auto=compress&cs=tinysrgb&w=800',
    tags: ['Career', 'Safety Officer', 'HSE Officer', 'Job Roles', 'Career Path']
  }
];

export const getBlogBySlug = (slug: string): BlogPost | undefined => {
  return blogPosts.find(post => post.slug === slug);
};

export const getFeaturedBlogs = (): BlogPost[] => {
  return blogPosts.slice(0, 3);
};

export const getBlogsByCategory = (category: string): BlogPost[] => {
  return blogPosts.filter(post => post.category === category);
};