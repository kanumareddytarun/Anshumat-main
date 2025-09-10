
import React from 'react';
import { Link } from 'react-router-dom';
import { Initiative } from '../types';

interface InitiativeCardProps {
  initiative: Initiative;
}

const InitiativeCard: React.FC<InitiativeCardProps> = ({ initiative }) => {
  return (
    <div className="bg-light-card dark:bg-dark-card rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300 animate-slide-in-up">
      <img src={initiative.imageUrl} alt={initiative.title} className="w-full h-48 object-cover" loading="lazy" />
      <div className="p-6">
        <span className="inline-block bg-secondary/10 text-secondary-dark dark:text-secondary-light px-2 py-1 text-sm font-semibold rounded-full mb-2">
          {initiative.category}
        </span>
        <h3 className="text-xl font-bold mb-2">{initiative.title}</h3>
        <p className="text-gray-600 dark:text-gray-300 mb-4">{initiative.shortDescription}</p>
        <Link to="/initiatives" className="font-semibold text-primary dark:text-secondary-light hover:underline">
          Learn More &rarr;
        </Link>
      </div>
    </div>
  );
};

export default InitiativeCard;
