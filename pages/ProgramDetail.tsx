
import React, { useState, useMemo } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { PROGRAMS_DATA } from '../constants';
import Modal from '../components/Modal';
import Register from './Register';

const ProgramDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const program = useMemo(() => 
    PROGRAMS_DATA.find(p => p.slug === slug), 
    [slug]
  );
  
  if (!program) {
    return <Navigate to="/404" replace />;
  }

  return (
    <div className="animate-fade-in">
      <div className="relative h-80 bg-cover bg-center" style={{ backgroundImage: `url(${program.imageUrl})` }}>
        <div className="absolute inset-0 bg-black opacity-50"></div>
        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-center text-white">
          <h1 className="text-4xl md:text-5xl font-extrabold">{program.title}</h1>
          <p className="text-xl md:text-2xl mt-2">{program.subtitle}</p>
        </div>
      </div>

      <div className="py-16 md:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <h2 className="text-2xl font-bold mb-4">Program Description</h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 whitespace-pre-line">{program.description}</p>
            </div>
            <div className="lg:col-span-1">
              <div className="bg-light-card dark:bg-dark-card p-6 rounded-lg shadow-lg">
                <h3 className="text-xl font-bold mb-4">Program Details</h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold">Schedule</h4>
                    <p className="text-gray-600 dark:text-gray-300">{program.schedule}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold">Eligibility</h4>
                    <p className="text-gray-600 dark:text-gray-300">{program.eligibility}</p>
                  </div>
                </div>
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="mt-6 w-full bg-primary hover:bg-primary-dark text-white font-bold py-3 px-4 rounded-lg transition-colors"
                >
                  Register Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={`Register for ${program.title}`}>
        <Register preselectedProgram={program.title} onFormSuccess={() => setIsModalOpen(false)} />
      </Modal>
    </div>
  );
};

export default ProgramDetail;
