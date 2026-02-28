import { useState } from 'react';
import Input from './ui/Input';
import Button from './ui/Button';
import { useToast } from '../context/ToastContext';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const { showToast } = useToast();

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    showToast('Thank you! We will contact you soon.');
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        label="Name"
        placeholder="Your name"
        value={formData.name}
        onChange={(e) => handleChange('name', e.target.value)}
        required
      />
      <Input
        label="Email"
        type="email"
        placeholder="your@email.com"
        value={formData.email}
        onChange={(e) => handleChange('email', e.target.value)}
        required
      />
      <Input
        label="Phone"
        type="tel"
        placeholder="Your phone number"
        value={formData.phone}
        onChange={(e) => handleChange('phone', e.target.value)}
      />
      <div className="flex flex-col gap-1">
        <label className="text-sm font-medium text-gray-700">Message</label>
        <textarea
          placeholder="Your message"
          value={formData.message}
          onChange={(e) => handleChange('message', e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 min-h-32"
          required
        />
      </div>
      <Button type="submit" className="w-full">Send Message</Button>
    </form>
  );
}