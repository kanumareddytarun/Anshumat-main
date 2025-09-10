
import React from 'react';
import { PROGRAMS_DATA } from '../constants';
import ProgramCard from '../components/ProgramCard';

const Programs: React.FC = () => {
  return (
    <div className="animate-fade-in">
      <div className="bg-light-card dark:bg-dark-card py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">Our Programs</h1>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500 dark:text-gray-300">
            Discover our programs designed to educate, empower, and uplift individuals and communities.
          </p>
        </div>
      </div>
      
      <div className="py-16 md:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {PROGRAMS_DATA.map(program => (
              <ProgramCard key={program.slug} program={program} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Programs;
