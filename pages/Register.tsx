
import React, { useState } from 'react';
import Input from '../components/form/Input';
import Textarea from '../components/form/Textarea';
import { PROGRAMS_DATA } from '../constants';

interface RegisterProps {
  preselectedProgram?: string;
  onFormSuccess?: () => void;
}

const Register: React.FC<RegisterProps> = ({ preselectedProgram, onFormSuccess }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    program: preselectedProgram || '',
    message: '',
  });
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const validate = () => {
    const newErrors: { [key: string]: string } = {};
    if (!formData.name) newErrors.name = 'Name is required.';
    if (!formData.email) {
      newErrors.email = 'Email is required.';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid.';
    }
    if (!formData.program) newErrors.program = 'Please select a program.';
    return newErrors;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      setIsSubmitting(true);
      // Simulate API call
      setTimeout(() => {
        console.log('Form data submitted:', formData);
        // Save to localStorage for demo purposes
        localStorage.setItem('formSubmission', JSON.stringify(formData));
        setIsSubmitting(false);
        setIsSuccess(true);
        if (onFormSuccess) {
            setTimeout(onFormSuccess, 2000); // Close modal after 2s
        }
      }, 1500);
    }
  };

  if (isSuccess) {
    return (
      <div className="text-center p-8 bg-green-50 dark:bg-green-900 rounded-lg">
        <h3 className="text-2xl font-bold text-green-800 dark:text-green-200">Thank You!</h3>
        <p className="mt-2 text-green-600 dark:text-green-300">Your registration has been received. We will be in touch shortly.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      <Input id="name" name="name" label="Full Name" type="text" value={formData.name} onChange={handleChange} required />
      {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}

      <Input id="email" name="email" label="Email Address" type="email" value={formData.email} onChange={handleChange} required />
      {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}

      <Input id="phone" name="phone" label="Phone Number (Optional)" type="tel" value={formData.phone} onChange={handleChange} />
      
      <div>
        <label htmlFor="program" className="block text-sm font-medium mb-1">Program of Interest</label>
        <select
          id="program"
          name="program"
          value={formData.program}
          onChange={handleChange}
          required
          className="w-full px-3 py-2 border border-light-border dark:border-dark-border rounded-md shadow-sm bg-light-background dark:bg-dark-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
        >
          <option value="" disabled>Select a program...</option>
          {PROGRAMS_DATA.map(p => (
            <option key={p.slug} value={p.title}>{p.title}</option>
          ))}
          <option value="Volunteer">General Volunteering</option>
        </select>
        {errors.program && <p className="text-red-500 text-sm">{errors.program}</p>}
      </div>

      <Textarea id="message" name="message" label="Message (Optional)" value={formData.message} onChange={handleChange} />
      
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-3 px-4 rounded-lg transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
      >
        {isSubmitting ? 'Submitting...' : 'Submit Registration'}
      </button>
    </form>
  );
};

export default Register;
