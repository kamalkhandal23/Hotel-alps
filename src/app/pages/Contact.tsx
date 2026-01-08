import { useState } from 'react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Card, CardContent } from '../components/ui/card';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    alert('Thank you for contacting us! We will get back to you soon.');
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.id]: e.target.value
    });
  };

  const contactInfo = [
    {
      icon: Phone,
      title: 'Phone',
      content: '+91 1234 567890',
      link: 'tel:+911234567890'
    },
    {
      icon: Mail,
      title: 'Email',
      content: 'info@alpshoteldalhousie.com',
      link: 'mailto:info@alpshoteldalhousie.com'
    },
    {
      icon: MapPin,
      title: 'Address',
      content: 'Mall Road, Dalhousie, Himachal Pradesh 176304',
      link: 'https://maps.google.com'
    },
    {
      icon: Clock,
      title: 'Hours',
      content: '24/7 Service Available',
      link: null
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="py-16 md:py-20 bg-gradient-to-r from-emerald-800 to-emerald-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl mb-4">Contact Us</h1>
          <p className="text-lg md:text-xl text-emerald-100">
            We're here to help and answer any questions you might have
          </p>
        </div>
      </section>

      {/* Contact Information Cards */}
      <section className="py-16 md:py-24 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactInfo.map((info, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <info.icon size={40} className="text-emerald-600 mx-auto mb-4" />
                  <h3 className="text-lg mb-2 text-gray-900">{info.title}</h3>
                  {info.link ? (
                    <a
                      href={info.link}
                      className="text-gray-600 hover:text-emerald-600 transition-colors"
                    >
                      {info.content}
                    </a>
                  ) : (
                    <p className="text-gray-600">{info.content}</p>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Map */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <h2 className="text-3xl mb-6 text-gray-900">Send Us a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <Label htmlFor="name">Full Name *</Label>
                  <Input
                    id="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="mt-2"
                    placeholder="Enter your name"
                  />
                </div>

                <div>
                  <Label htmlFor="email">Email Address *</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="mt-2"
                    placeholder="your.email@example.com"
                  />
                </div>

                <div>
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    className="mt-2"
                    placeholder="+91 1234567890"
                  />
                </div>

                <div>
                  <Label htmlFor="message">Message *</Label>
                  <Textarea
                    id="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    className="mt-2"
                    rows={6}
                    placeholder="How can we help you?"
                  />
                </div>

                <Button type="submit" className="w-full bg-emerald-700 hover:bg-emerald-800">
                  Send Message
                </Button>
              </form>
            </div>

            {/* Map */}
            <div>
              <h2 className="text-3xl mb-6 text-gray-900">Find Us</h2>
              <div className="aspect-[4/3] rounded-lg overflow-hidden bg-gray-200">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3380.877652865!2d75.97693!3d32.54339!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391b51c59f96c1cb%3A0x5c5c5c5c5c5c5c5c!2sDalhousie%2C%20Himachal%20Pradesh!5e0!3m2!1sen!2sin!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Alps Hotel Dalhousie Location"
                ></iframe>
              </div>

              <div className="mt-6 p-6 bg-emerald-50 rounded-lg">
                <h3 className="text-xl mb-3 text-gray-900">How to Reach</h3>
                <ul className="space-y-3 text-gray-700">
                  <li>
                    <strong>By Air:</strong> Pathankot Airport (80 km) - Taxi services available
                  </li>
                  <li>
                    <strong>By Train:</strong> Pathankot Railway Station (80 km) - Well connected
                  </li>
                  <li>
                    <strong>By Road:</strong> Direct buses from Delhi, Chandigarh, and nearby cities
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-stone-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl mb-8 text-center text-gray-900">Frequently Asked Questions</h2>
          
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-lg">
              <h3 className="text-lg mb-2 text-gray-900">What is the check-in and check-out time?</h3>
              <p className="text-gray-600">Check-in time is 2:00 PM and check-out time is 12:00 PM (noon). Early check-in and late check-out are subject to availability.</p>
            </div>

            <div className="bg-white p-6 rounded-lg">
              <h3 className="text-lg mb-2 text-gray-900">Do you provide airport/railway station pickup?</h3>
              <p className="text-gray-600">Yes, we provide pickup and drop services from Pathankot Airport and Railway Station at an additional cost. Please inform us in advance.</p>
            </div>

            <div className="bg-white p-6 rounded-lg">
              <h3 className="text-lg mb-2 text-gray-900">Is parking available?</h3>
              <p className="text-gray-600">Yes, we offer free parking facilities for all our guests.</p>
            </div>

            <div className="bg-white p-6 rounded-lg">
              <h3 className="text-lg mb-2 text-gray-900">What is your cancellation policy?</h3>
              <p className="text-gray-600">Free cancellation up to 48 hours before check-in. Cancellations made within 48 hours will incur a charge of one night's stay.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
