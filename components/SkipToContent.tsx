
import React from 'react';

const SkipToContent: React.FC = () => {
  return (
    <a 
      href="#main-content" 
      className="absolute left-0 -translate-y-full p-3 bg-primary-dark text-white focus:translate-y-0 transition-transform duration-300"
    >
      Skip to main content
    </a>
  );
};

export default SkipToContent;
