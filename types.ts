
export interface Initiative {
  id: string;
  title: string;
  category: string;
  shortDescription: string;
  imageUrl: string;
}

export interface Program {
  slug: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  description: string;
  schedule: string;
  eligibility: string;
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  imageUrl: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
}
