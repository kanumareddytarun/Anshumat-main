
import { Initiative, Program, TeamMember, Testimonial } from './types';

export const INITIATIVES_DATA: Initiative[] = [
  { id: '1', title: 'Education for All', category: 'Education', shortDescription: 'Providing quality education to underprivileged children.', imageUrl: 'https://picsum.photos/seed/education/400/300' },
  { id: '2', title: 'Clean Water Project', category: 'Health', shortDescription: 'Ensuring access to clean and safe drinking water in rural areas.', imageUrl: 'https://picsum.photos/seed/water/400/300' },
  { id: '3', title: 'Women Empowerment', category: 'Empowerment', shortDescription: 'Skill development and financial literacy programs for women.', imageUrl: 'https://picsum.photos/seed/women/400/300' },
  { id: '4', title: 'Environmental Conservation', category: 'Environment', shortDescription: 'Tree plantation drives and awareness campaigns for a greener planet.', imageUrl: 'https://picsum.photos/seed/nature/400/300' },
  { id: '5', title: 'Healthcare Access', category: 'Health', shortDescription: 'Mobile health clinics providing primary care in remote villages.', imageUrl: 'https://picsum.photos/seed/health/400/300' },
  { id: '6', title: 'Digital Literacy', category: 'Education', shortDescription: 'Bridging the digital divide with basic computer training programs.', imageUrl: 'https://picsum.photos/seed/digital/400/300' },
];

export const PROGRAMS_DATA: Program[] = [
  { 
    slug: 'youth-mentorship-program', 
    title: 'Youth Mentorship Program', 
    subtitle: 'Guiding the leaders of tomorrow.',
    imageUrl: 'https://picsum.photos/seed/mentor/400/300',
    description: 'Our Youth Mentorship Program pairs experienced professionals with young individuals to provide guidance, support, and encouragement. This program aims to help youth navigate their career paths, develop essential life skills, and build confidence.',
    schedule: 'Bi-weekly sessions, Saturdays 10 AM - 12 PM',
    eligibility: 'Open to individuals aged 16-24.'
  },
  { 
    slug: 'community-leadership-workshop', 
    title: 'Community Leadership Workshop', 
    subtitle: 'Empowering community changemakers.',
    imageUrl: 'https://picsum.photos/seed/leadership/400/300',
    description: 'This intensive workshop is designed for aspiring community leaders. Participants will learn about project management, public speaking, fundraising, and community organizing. The goal is to equip them with the tools to drive positive change in their communities.',
    schedule: '4-week course, Tuesdays & Thursdays 6 PM - 8 PM',
    eligibility: 'Open to all community members.'
  },
  { 
    slug: 'tech-skills-bootcamp', 
    title: 'Tech Skills Bootcamp', 
    subtitle: 'Building skills for the digital age.',
    imageUrl: 'https://picsum.photos/seed/tech/400/300',
    description: 'A 12-week immersive bootcamp covering the fundamentals of web development. Students will learn HTML, CSS, JavaScript, and React to build modern web applications. No prior coding experience is required.',
    schedule: 'Full-time, Monday-Friday 9 AM - 5 PM',
    eligibility: 'Open to all applicants. Selection based on an aptitude test.'
  },
];

export const TEAM_DATA: TeamMember[] = [
    { name: 'Dr. Aarav Sharma', role: 'Founder & CEO', bio: 'With over 20 years of experience in social work, Dr. Sharma founded Anshumat to create a lasting impact on society.', imageUrl: 'https://picsum.photos/seed/ceo/200/200' },
    { name: 'Priya Mehta', role: 'Director of Programs', bio: 'Priya is an expert in program design and implementation, ensuring our initiatives are effective and sustainable.', imageUrl: 'https://picsum.photos/seed/director/200/200' },
    { name: 'Rohan Verma', role: 'Head of Community Outreach', bio: 'Rohan connects our foundation with communities, building bridges of trust and collaboration.', imageUrl: 'https://picsum.photos/seed/outreach/200/200' },
    { name: 'Sunita Gupta', role: 'Chief Financial Officer', bio: 'Sunita manages our finances with transparency and integrity, ensuring every donation is maximized for impact.', imageUrl: 'https://picsum.photos/seed/cfo/200/200' },
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  { quote: 'The mentorship program completely changed my perspective and gave me the confidence to pursue my dreams.', author: 'Anjali Singh', role: 'Program Participant' },
  { quote: 'Anshumat Foundation\'s work in our village has been transformative. Access to clean water has improved everyone\'s health.', author: 'Rajesh Kumar', role: 'Community Leader' },
  { quote: 'Volunteering here has been an incredibly rewarding experience. The team is passionate and truly dedicated to the cause.', author: 'Meera Desai', role: 'Volunteer' },
];

export const STATS_DATA = [
    { value: 10000, label: 'Lives Touched' },
    { value: 50, label: 'Projects Completed' },
    { value: 500, label: 'Volunteers Engaged' },
    { value: 15, label: 'Communities Served' },
];
