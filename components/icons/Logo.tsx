
import React from 'react';
import { useTheme } from '../../hooks/useTheme';

const Logo: React.FC = () => {
  const { theme } = useTheme();
  const fillColor = theme === 'dark' ? '#f1f5f9' : '#0f172a'; // slate-100 or slate-900

  return (
    <svg width="200" height="40" viewBox="0 0 200 40" xmlns="http://www.w3.org/2000/svg">
      <text 
        x="0" 
        y="30" 
        fontFamily="Arial, sans-serif" 
        fontSize="24" 
        fontWeight="bold" 
        fill={fillColor}
        className="transition-colors duration-300"
      >
        Anshumat
      </text>
      <text 
        x="125" 
        y="30" 
        fontFamily="Arial, sans-serif" 
        fontSize="24" 
        fill={fillColor}
        className="transition-colors duration-300"
      >
        .org
      </text>
    </svg>
  );
};

export default Logo;
