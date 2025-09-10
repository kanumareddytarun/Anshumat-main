
import React from 'react';
import useAnimatedCounter from '../hooks/useAnimatedCounter';

interface StatsCounterProps {
  value: number;
  label: string;
}

const StatsCounter: React.FC<StatsCounterProps> = ({ value, label }) => {
  const { count, ref } = useAnimatedCounter<HTMLSpanElement>(value, 2000);

  return (
    <div className="text-center">
      <span ref={ref} className="block text-4xl md:text-5xl font-bold text-primary dark:text-secondary-light">
        {count.toLocaleString()}+
      </span>
      <span className="block mt-2 text-lg text-light-text dark:text-dark-text">{label}</span>
    </div>
  );
};

export default StatsCounter;
