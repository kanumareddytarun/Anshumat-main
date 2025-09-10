
import React, { useState, useEffect, useCallback } from 'react';
import { Testimonial } from '../types';

interface TestimonialSliderProps {
  testimonials: Testimonial[];
}

const TestimonialSlider: React.FC<TestimonialSliderProps> = ({ testimonials }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prevIndex) =>
      prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
    );
  }, [testimonials.length]);

  const prevSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1
    );
  };

  useEffect(() => {
    const slideInterval = setInterval(nextSlide, 5000);
    return () => clearInterval(slideInterval);
  }, [nextSlide]);

  if (!testimonials || testimonials.length === 0) {
    return null;
  }

  const currentTestimonial = testimonials[currentIndex];

  return (
    <div className="relative w-full max-w-3xl mx-auto text-center">
      <div className="overflow-hidden">
        <div
          className="flex transition-transform duration-500 ease-in-out"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {testimonials.map((testimonial, index) => (
            <div key={index} className="w-full flex-shrink-0 px-4">
              <blockquote className="text-xl md:text-2xl italic mb-4">
                "{testimonial.quote}"
              </blockquote>
              <cite className="block font-bold text-lg not-italic">
                {testimonial.author}
              </cite>
              <span className="text-md text-gray-500 dark:text-gray-400">
                {testimonial.role}
              </span>
            </div>
          ))}
        </div>
      </div>
      
      <button
        onClick={prevSlide}
        aria-label="Previous testimonial"
        className="absolute top-1/2 left-0 -translate-y-1/2 -translate-x-12 p-2 rounded-full bg-light-card/50 dark:bg-dark-card/50 hover:bg-light-card dark:hover:bg-dark-card transition-colors"
      >
        &#10094;
      </button>
      <button
        onClick={nextSlide}
        aria-label="Next testimonial"
        className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-12 p-2 rounded-full bg-light-card/50 dark:bg-dark-card/50 hover:bg-light-card dark:hover:bg-dark-card transition-colors"
      >
        &#10095;
      </button>

      <div className="flex justify-center mt-8 space-x-2">
          {testimonials.map((_, index) => (
              <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  aria-label={`Go to testimonial ${index + 1}`}
                  className={`w-3 h-3 rounded-full transition-colors ${currentIndex === index ? 'bg-primary' : 'bg-gray-300 dark:bg-gray-600'}`}
              />
          ))}
      </div>
    </div>
  );
};

export default TestimonialSlider;
