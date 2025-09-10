
import React from 'react';
import { Link } from 'react-router-dom';
import { Program } from '../types';

interface ProgramCardProps {
  program: Program;
}

const ProgramCard: React.FC<ProgramCardProps> = ({ program }) => {
  return (
    <div className="bg-light-card dark:bg-dark-card rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300 animate-slide-in-up">
      <img src={program.imageUrl} alt={program.title} className="w-full h-48 object-cover" loading="lazy" />
      <div className="p-6">
        <h3 className="text-xl font-bold mb-2">{program.title}</h3>
        <p className="text-gray-600 dark:text-gray-300 mb-4">{program.subtitle}</p>
        <Link
          to={`/programs/${program.slug}`}
          className="inline-block bg-primary hover:bg-primary-dark text-white font-bold py-2 px-4 rounded-full transition-colors"
        >
          View Details
        </Link>
      </div>
    </div>
  );
};

export default ProgramCard;
