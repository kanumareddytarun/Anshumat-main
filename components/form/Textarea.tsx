
import React from 'react';

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  id: string;
}

const Textarea: React.FC<TextareaProps> = ({ label, id, ...props }) => {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium mb-1">
        {label}
      </label>
      <textarea
        id={id}
        rows={4}
        {...props}
        className="w-full px-3 py-2 border border-light-border dark:border-dark-border rounded-md shadow-sm bg-light-background dark:bg-dark-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
      />
    </div>
  );
};

export default Textarea;
