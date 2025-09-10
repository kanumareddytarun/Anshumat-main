
import React, { useState, useMemo } from 'react';
import { INITIATIVES_DATA } from '../constants';
import InitiativeCard from '../components/InitiativeCard';

const Initiatives: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = useMemo(() => 
    ['All', ...Array.from(new Set(INITIATIVES_DATA.map(i => i.category)))],
    []
  );

  const filteredInitiatives = useMemo(() => 
    selectedCategory === 'All'
      ? INITIATIVES_DATA
      : INITIATIVES_DATA.filter(i => i.category === selectedCategory),
    [selectedCategory]
  );

  return (
    <div className="animate-fade-in">
       <div className="bg-light-card dark:bg-dark-card py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">Our Initiatives</h1>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500 dark:text-gray-300">
            Explore the diverse range of projects we undertake to drive meaningful change.
          </p>
        </div>
      </div>
      
      <div className="py-16 md:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center flex-wrap gap-2 mb-12">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full font-medium transition-colors ${
                  selectedCategory === category
                    ? 'bg-primary text-white'
                    : 'bg-gray-200 dark:bg-gray-700 text-light-text dark:text-dark-text hover:bg-gray-300 dark:hover:bg-gray-600'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredInitiatives.map(initiative => (
              <InitiativeCard key={initiative.id} initiative={initiative} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Initiatives;
