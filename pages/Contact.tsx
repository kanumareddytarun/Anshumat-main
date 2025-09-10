
import React, { useState } from 'react';
import Input from '../components/form/Input';
import Textarea from '../components/form/Textarea';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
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
    if (!formData.subject) newErrors.subject = 'Subject is required.';
    if (!formData.message) newErrors.message = 'Message is required.';
    return newErrors;
  };
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      setIsSubmitting(true);
      // This is where you would integrate with a service like Formspree or EmailJS
      // For this demo, we'll simulate a successful submission.
      setTimeout(() => {
        console.log('Form data submitted:', formData);
        setIsSubmitting(false);
        setIsSuccess(true);
        setFormData({ name: '', email: '', subject: '', message: '' }); // Reset form
      }, 1500);
    }
  };


  return (
    <div className="animate-fade-in">
      <div className="bg-light-card dark:bg-dark-card py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">Get In Touch</h1>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500 dark:text-gray-300">
            We'd love to hear from you. Whether you have a question, a suggestion, or want to partner with us, please reach out.
          </p>
        </div>
      </div>

      <div className="py-16 md:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-2xl font-bold mb-6">Contact Form</h2>
              {isSuccess ? (
                <div className="p-4 bg-green-100 dark:bg-green-900 border border-green-200 dark:border-green-700 text-green-800 dark:text-green-100 rounded-md">
                  Thank you for your message! We'll get back to you soon.
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <Input id="name" name="name" label="Your Name" type="text" value={formData.name} onChange={handleChange} required />
                  {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}
                  
                  <Input id="email" name="email" label="Your Email" type="email" value={formData.email} onChange={handleChange} required />
                  {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}

                  <Input id="subject" name="subject" label="Subject" type="text" value={formData.subject} onChange={handleChange} required />
                  {errors.subject && <p className="text-red-500 text-sm">{errors.subject}</p>}

                  <Textarea id="message" name="message" label="Your Message" value={formData.message} onChange={handleChange} required />
                  {errors.message && <p className="text-red-500 text-sm">{errors.message}</p>}
                  
                  <button type="submit" disabled={isSubmitting} className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-3 px-4 rounded-lg transition-colors disabled:bg-gray-400">
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                  </button>
                </form>
              )}
            </div>
            <div className="space-y-8">
                <div>
                    <h3 className="text-xl font-bold mb-2">Our Office</h3>
                    <p className="text-gray-600 dark:text-gray-300">123 Impact Lane, Social Good City, 45678</p>
                </div>
                <div>
                    <h3 className="text-xl font-bold mb-2">Email Us</h3>
                    <p className="text-gray-600 dark:text-gray-300">
                        <a href="mailto:contact@anshumat.org" className="text-primary dark:text-secondary-light hover:underline">contact@anshumat.org</a>
                    </p>
                </div>
                <div>
                    <h3 className="text-xl font-bold mb-2">Call Us</h3>
                    <p className="text-gray-600 dark:text-gray-300">(123) 456-7890</p>
                </div>
                <div className="aspect-w-16 aspect-h-9 rounded-lg overflow-hidden shadow-lg">
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.086431109915!2d-122.41941548468165!3d37.77492957975878!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8085808c1e855555%3A0x1b1f69222c1b4b20!2sSan%20Francisco%20City%20Hall!5e0!3m2!1sen!2sus!4v1618332158482!5m2!1sen!2sus"
                        width="100%"
                        height="300"
                        style={{ border: 0 }}
                        allowFullScreen={true}
                        loading="lazy"
                        title="Google Maps Location"
                    ></iframe>
                </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
