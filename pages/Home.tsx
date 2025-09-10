
import React from 'react';
import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import StatsCounter from '../components/StatsCounter';
import InitiativeCard from '../components/InitiativeCard';
import ProgramCard from '../components/ProgramCard';
import TestimonialSlider from '../components/TestimonialSlider';
import { INITIATIVES_DATA, PROGRAMS_DATA, TESTIMONIALS_DATA, STATS_DATA } from '../constants';

const Home: React.FC = () => {
  const featuredInitiatives = INITIATIVES_DATA.slice(0, 3);
  const featuredPrograms = PROGRAMS_DATA.slice(0, 3);

  return (
    <div className="animate-fade-in">
      <Hero
        title="Empowering Communities, Changing Lives"
        subtitle="Anshumat Foundation is a non-profit organization dedicated to creating sustainable social change through education, healthcare, and empowerment."
        ctaText="Get Involved"
        ctaLink="/contact"
        imageUrl="https://picsum.photos/seed/hero/1920/1080"
      />

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">Our Mission</h2>
          <p className="max-w-3xl mx-auto text-lg text-gray-600 dark:text-gray-300">
            To foster a society where every individual has the opportunity to achieve their full potential. We work tirelessly to address critical social challenges and create pathways to a better future for all.
          </p>
        </div>
      </section>
      
      <section className="bg-light-card dark:bg-dark-card py-16 md:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {STATS_DATA.map(stat => (
              <StatsCounter key={stat.label} value={stat.value} label={stat.label} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold tracking-tight text-center sm:text-4xl mb-12">Our Initiatives</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {featuredInitiatives.map(initiative => (
              <InitiativeCard key={initiative.id} initiative={initiative} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-light-card dark:bg-dark-card py-16 md:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold tracking-tight text-center sm:text-4xl mb-12">Latest Programs</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {featuredPrograms.map(program => (
              <ProgramCard key={program.slug} program={program} />
            ))}
          </div>
        </div>
      </section>
      
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold tracking-tight text-center sm:text-4xl mb-12">What People Say</h2>
            <TestimonialSlider testimonials={TESTIMONIALS_DATA} />
        </div>
      </section>
      
      <section className="bg-primary text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Make a Difference?</h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto">
            Join us in our mission to build a better world. Your support can change lives.
          </p>
          <Link to="/contact" className="inline-block bg-white text-primary font-bold py-3 px-8 rounded-full text-lg transition-transform transform hover:scale-105">
            Support Our Cause
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
