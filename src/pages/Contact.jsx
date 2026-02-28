import ContactForm from '../components/ContactForm';

export default function Contact() {
  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Contact Us</h1>
      <div className="bg-white p-8 rounded-lg shadow-md">
        <p className="text-gray-700 mb-6">
          Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
        </p>
        <ContactForm />
        
        <div className="mt-8 pt-8 border-t">
          <h3 className="text-xl font-semibold mb-4">Other Ways to Reach Us</h3>
          <div className="space-y-2 text-gray-700">
            <p>📧 Email: info@dreamhomes.com</p>
            <p>📞 Phone: (555) 123-4567</p>
            <p>📍 Address: 123 Real Estate Ave, Property City, PC 12345</p>
          </div>
        </div>
      </div>
    </div>
  );
}