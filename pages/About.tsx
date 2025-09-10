
import React from 'react';
import { TEAM_DATA } from '../constants';
import { TeamMember } from '../types';

const TeamMemberCard: React.FC<{ member: TeamMember }> = ({ member }) => (
  <div className="text-center p-4">
    <img
      src={member.imageUrl}
      alt={member.name}
      className="w-32 h-32 rounded-full mx-auto mb-4 object-cover shadow-lg"
      loading="lazy"
    />
    <h3 className="text-xl font-bold">{member.name}</h3>
    <p className="text-primary dark:text-secondary-light font-medium">{member.role}</p>
    <p className="mt-2 text-gray-600 dark:text-gray-300 text-sm">{member.bio}</p>
  </div>
);

const About: React.FC = () => {
  return (
    <div className="animate-fade-in">
      <div className="bg-light-card dark:bg-dark-card py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">About Anshumat Foundation</h1>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500 dark:text-gray-300">
            Learn about our journey, our values, and the people driving our mission forward.
          </p>
        </div>
      </div>
      
      <div className="py-16 md:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">Our Mission & Vision</h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 mb-4">
                Our mission is to empower marginalized communities through sustainable initiatives in education, health, and livelihood. We envision a world where every individual has the opportunity to live a life of dignity and purpose.
              </p>
              <p className="text-lg text-gray-600 dark:text-gray-300">
                We believe in a collaborative approach, working closely with local communities to co-create solutions that are relevant, effective, and long-lasting. Transparency, integrity, and compassion are the cornerstones of our work.
              </p>
            </div>
            <div>
              <img src="https://picsum.photos/seed/mission/600/400" alt="Community gathering" className="rounded-lg shadow-xl" loading="lazy"/>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-light-card dark:bg-dark-card py-16 md:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold tracking-tight text-center sm:text-4xl mb-12">Meet Our Team</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {TEAM_DATA.map(member => (
              <TeamMemberCard key={member.name} member={member} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
