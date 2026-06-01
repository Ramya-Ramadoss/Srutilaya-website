import { useState } from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import SectionDivider from '../components/SectionDivider';

const Contact = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    emailAddr: '',
    phoneNum: '',
    address: '',
    inquiryType: 'admissions',
    messageText: ''
  });
  
  const [status, setStatus] = useState({ type: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: '', message: '' });

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus({ type: 'success', message: 'Your inquiry has been sent successfully. We will get back to you soon.' });
        setFormData({ fullName: '', emailAddr: '', phoneNum: '', address: '', inquiryType: 'admissions', messageText: '' });
      } else {
        setStatus({ type: 'error', message: data.error || 'Failed to send inquiry.' });
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      setStatus({ type: 'error', message: 'Network error. Please try again later or contact us directly via email.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-palm min-h-screen py-20 px-4">
      <div className="max-w-4xl mx-auto text-center mb-16">
        <h1 className="text-5xl text-maroon mb-6">Contact Us</h1>
        <div className="w-24 h-1 bg-gold mx-auto mb-8"></div>
        <p className="font-sans text-dark text-lg leading-relaxed">
          We welcome inquiries from prospective students, parents, and classical arts enthusiasts.
        </p>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Contact Information & Map */}
        <div className="space-y-8 flex flex-col">
          <div className="bg-white/50 p-10 md:p-12 temple-border flex-grow">
            <h3 className="text-3xl text-maroon mb-8 border-b border-gold/30 pb-4">Reach Out</h3>
            
            <div className="space-y-8">
              <div className="flex items-start space-x-6">
                <MapPin className="text-vermilion mt-1 shrink-0" size={24} />
                <div>
                  <h4 className="font-sans font-semibold text-maroon uppercase tracking-widest text-sm mb-2">Academy Location</h4>
                  <p className="font-sans text-dark text-base leading-relaxed">
                    108 Temple Road, Cultural District<br />
                    Mylapore, Chennai - 600004<br />
                    Tamil Nadu, India
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-6">
                <Phone className="text-vermilion mt-1 shrink-0" size={24} />
                <div>
                  <h4 className="font-sans font-semibold text-maroon uppercase tracking-widest text-sm mb-2">Phone</h4>
                  <p className="font-sans text-dark text-base">+91 98765 43210</p>
                  <p className="font-sans text-dark text-base">+91 44 2464 0000</p>
                </div>
              </div>

              <div className="flex items-start space-x-6">
                <Mail className="text-vermilion mt-1 shrink-0" size={24} />
                <div>
                  <h4 className="font-sans font-semibold text-maroon uppercase tracking-widest text-sm mb-2">Email</h4>
                  <p className="font-sans text-dark text-base">namaskaram@srutilaya.edu</p>
                  <p className="font-sans text-dark text-base">admissions@srutilaya.edu</p>
                </div>
              </div>

              <div className="flex items-start space-x-6">
                <Clock className="text-vermilion mt-1 shrink-0" size={24} />
                <div>
                  <h4 className="font-sans font-semibold text-maroon uppercase tracking-widest text-sm mb-2">Working Hours</h4>
                  <p className="font-sans text-dark text-base">Monday - Friday: 4:00 PM - 8:00 PM</p>
                  <p className="font-sans text-dark text-base">Saturday - Sunday: 8:00 AM - 1:00 PM</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Live Google Map Iframe */}
          <div className="w-full h-64 md:h-80 border-2 border-gold/30 temple-border p-1 bg-white">
             <iframe 
               src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15546.790587786043!2d80.25993805!3d13.0336209!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5267cd981d43a5%3A0xaadbc329a4a75412!2sMylapore%2C%20Chennai%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1715000000000!5m2!1sen!2sin" 
               width="100%" 
               height="100%" 
               style={{ border: 0 }} 
               allowFullScreen="" 
               loading="lazy" 
               referrerPolicy="no-referrer-when-downgrade"
               title="Srutilaya Location Map"
             ></iframe>
          </div>
        </div>

        {/* Contact Form */}
        <div className="bg-white p-10 md:p-12 shadow-md temple-border border-gold">
          <h3 className="text-3xl text-maroon mb-8 border-b border-gold/30 pb-4">Send an Inquiry</h3>
          
          {status.message && (
            <div className={`p-4 mb-8 font-sans text-sm ${status.type === 'error' ? 'bg-vermilion/10 text-vermilion border border-vermilion/30' : 'bg-green-100 text-green-800 border border-green-300'}`}>
              {status.message}
            </div>
          )}

          <form className="space-y-8" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label htmlFor="fullName" className="block font-sans text-xs uppercase tracking-wider text-maroon font-bold">Full Name *</label>
                <input 
                  type="text" 
                  id="fullName" 
                  value={formData.fullName}
                  onChange={handleChange}
                  className="w-full bg-dark/5 border border-dark/20 px-4 py-3 focus:outline-none focus:border-vermilion focus:ring-1 focus:ring-vermilion transition-all font-sans text-maroon"
                  required
                />
              </div>
              
              <div className="space-y-2">
                <label htmlFor="emailAddr" className="block font-sans text-xs uppercase tracking-wider text-maroon font-bold">Email Address *</label>
                <input 
                  type="email" 
                  id="emailAddr" 
                  value={formData.emailAddr}
                  onChange={handleChange}
                  className="w-full bg-dark/5 border border-dark/20 px-4 py-3 focus:outline-none focus:border-vermilion focus:ring-1 focus:ring-vermilion transition-all font-sans text-maroon"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label htmlFor="phoneNum" className="block font-sans text-xs uppercase tracking-wider text-maroon font-bold">Phone Number</label>
                <input 
                  type="tel" 
                  id="phoneNum" 
                  value={formData.phoneNum}
                  onChange={handleChange}
                  className="w-full bg-dark/5 border border-dark/20 px-4 py-3 focus:outline-none focus:border-vermilion focus:ring-1 focus:ring-vermilion transition-all font-sans text-maroon"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="inquiryType" className="block font-sans text-xs uppercase tracking-wider text-maroon font-bold">Inquiry Type</label>
                <select 
                  id="inquiryType" 
                  value={formData.inquiryType}
                  onChange={handleChange}
                  className="w-full bg-dark/5 border border-dark/20 px-4 py-3 focus:outline-none focus:border-vermilion focus:ring-1 focus:ring-vermilion transition-all font-sans text-maroon"
                >
                  <option value="admissions">Admissions</option>
                  <option value="performance">Performance Request</option>
                  <option value="general">General Inquiry</option>
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="address" className="block font-sans text-xs uppercase tracking-wider text-maroon font-bold">Address</label>
              <input 
                type="text" 
                id="address" 
                value={formData.address}
                onChange={handleChange}
                className="w-full bg-dark/5 border border-dark/20 px-4 py-3 focus:outline-none focus:border-vermilion focus:ring-1 focus:ring-vermilion transition-all font-sans text-maroon"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="messageText" className="block font-sans text-xs uppercase tracking-wider text-maroon font-bold">Message *</label>
              <textarea 
                id="messageText" 
                rows="5" 
                value={formData.messageText}
                onChange={handleChange}
                className="w-full bg-dark/5 border border-dark/20 px-4 py-3 focus:outline-none focus:border-vermilion focus:ring-1 focus:ring-vermilion transition-all font-sans text-maroon resize-none"
                required
              ></textarea>
            </div>

            <button 
              type="submit" 
              disabled={isSubmitting}
              className="w-full py-4 bg-maroon text-gold font-sans uppercase tracking-widest text-sm hover:bg-vermilion hover:text-palm transition-colors duration-500 mt-4 disabled:opacity-50"
            >
              {isSubmitting ? 'Sending...' : 'Send Message'}
            </button>
          </form>
        </div>
      </div>
      
      <div className="mt-20">
        <SectionDivider />
      </div>
    </div>
  );
};

export default Contact;
