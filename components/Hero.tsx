
import React from 'react';
import { Link } from 'react-router-dom';

interface HeroProps {
  title: string;
  subtitle: string;
  ctaText: string;
  ctaLink: string;
  imageUrl: string;
}

const Hero: React.FC<HeroProps> = ({ title, subtitle, ctaText, ctaLink, imageUrl }) => {
  return (
    <section className="relative h-[60vh] min-h-[400px] flex items-center text-white">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${imageUrl})` }}
      >
        <div className="absolute inset-0 bg-black opacity-50"></div>
      </div>
      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 text-center animate-fade-in">
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4 drop-shadow-lg">
          {title}
        </h1>
        <p className="text-lg md:text-xl max-w-3xl mx-auto mb-8 drop-shadow-md">
          {subtitle}
        </p>
        <Link
          to={ctaLink}
          className="inline-block bg-primary hover:bg-primary-dark text-white font-bold py-3 px-8 rounded-full text-lg transition-transform transform hover:scale-105"
        >
          {ctaText}
        </Link>
      </div>
    </section>
  );
};

export default Hero;
