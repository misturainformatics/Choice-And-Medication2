'use client';
import { useState } from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    telephone: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
    // Reset form
    setFormData({
      name: '',
      email: '',
      telephone: '',
      message: '',
    });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <div className="font-body text-gray-700 bg-secondary">
      {/* Hero Section */}
      <section className="py-20 text-white bg-primary">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold font-heading mb-4">Get in Touch</h1>
          <p className="text-lg max-w-3xl mx-auto text-lavender">
            We&apos;d love to hear from you. Whether you have a question about our
            services, pricing, or anything else, our team is ready to answer
            all your questions.
          </p>
        </div>
      </section>

      {/* Contact Form and Info Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="p-8 rounded-lg shadow-lg bg-secondary">
            <h2 className="text-3xl font-bold text-primary font-heading mb-6">
              Send Us a Message
            </h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium mb-1 text-gray-600"
                >
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium mb-1 text-gray-600"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div>
                <label
                  htmlFor="telephone"
                  className="block text-sm font-medium mb-1 text-gray-600"
                >
                  Telephone
                </label>
                <input
                  type="tel"
                  id="telephone"
                  name="telephone"
                  value={formData.telephone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium mb-1 text-gray-600"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-primary text-white font-bold py-3 px-6 rounded-full hover:bg-purple-900 transition-colors"
              >
                Submit Message
              </button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="flex flex-col justify-center">
            <h2 className="text-3xl font-bold text-primary font-heading mb-6">
              Contact Information
            </h2>
            <p className="mb-8 text-gray-600">
              To get in touch with the Choice and Medication team (Mistura
              Enterprise Ltd) about this information web-service provided to
              your healthcare organisation please fill in the form and we will
              come back to you as quickly as possible.
            </p>
            <div className="space-y-6">
              <div className="flex items-center">
                <Mail size={24} className="text-primary mr-4" />
                <span className="text-gray-600">
                  contact@choiceandmedication.com
                </span>
              </div>
              <div className="flex items-center">
                <Phone size={24} className="text-primary mr-4" />
                <span className="text-gray-600">+1 (234) 567-890</span>
              </div>
              <div className="flex items-center">
                <MapPin size={24} className="text-primary mr-4" />
                <span className="text-gray-600">
                  123 Health St, Medtown, UK
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
