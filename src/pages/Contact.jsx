import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, MessageCircle, Clock, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { useToast } from '@/components/ui/use-toast';
const Contact = () => {
  const {
    toast
  } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const handleSubmit = e => {
    e.preventDefault();

    // Store in localStorage
    const existingMessages = JSON.parse(localStorage.getItem('contactMessages') || '[]');
    const newMessage = {
      ...formData,
      id: Date.now(),
      submittedAt: new Date().toISOString()
    };
    localStorage.setItem('contactMessages', JSON.stringify([...existingMessages, newMessage]));
    toast({
      title: "Message Sent Successfully! 📧",
      description: "Thank you for reaching out! We'll get back to you within 24 hours.",
      duration: 5000
    });

    // Reset form
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: ''
    });
  };
  const handleChange = e => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };
  const handleNewsletterSubmit = e => {
    e.preventDefault();
    const email = e.target.email.value;

    // Store in localStorage
    const existingSubscribers = JSON.parse(localStorage.getItem('newsletterSubscribers') || '[]');
    if (!existingSubscribers.includes(email)) {
      localStorage.setItem('newsletterSubscribers', JSON.stringify([...existingSubscribers, email]));
    }
    toast({
      title: "🎉 Successfully Subscribed!",
      description: "You'll receive our monthly newsletter with inspiring stories and updates.",
      duration: 5000
    });
    e.target.reset();
  };
  return <>
      <Helmet>
        <title>Contact Us - Lifefulness Foundation</title>
        <meta name="description" content="Get in touch with Lifefulness Foundation. Call, email, WhatsApp, or fill out our contact form. We're here to answer your questions and help you get involved." />
      </Helmet>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#8B4513] to-[#D2691E] text-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{
          opacity: 0,
          y: 30
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.8
        }} className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">Contact Us</h1>
            <p className="text-xl lg:text-2xl leading-relaxed opacity-95">
              We'd love to hear from you! Whether you have questions, want to volunteer, or need assistance, we're here to help.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Information Cards */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            <motion.div initial={{
            opacity: 0,
            y: 30
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} transition={{
            duration: 0.5
          }} className="bg-[#FFF8F0] rounded-xl p-8 text-center shadow-lg hover:shadow-xl transition-shadow">
              <div className="bg-[#8B4513] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Phone className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-[#8B4513] mb-4">Call Us</h3>
              <p className="text-base text-gray-600 mb-4">Available Mon-Sat<br />9 AM - 6 PM IST</p>
              <a href="tel:+917994265009" className="text-xl font-bold text-[#8B4513] hover:underline">+91 79942 65009</a>
            </motion.div>

            <motion.div initial={{
            opacity: 0,
            y: 30
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} transition={{
            duration: 0.5,
            delay: 0.1
          }} className="bg-[#FFF8F0] rounded-xl p-8 text-center shadow-lg hover:shadow-xl transition-shadow">
              <div className="bg-[#25D366] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <MessageCircle className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-[#8B4513] mb-4">WhatsApp</h3>
              <p className="text-base text-gray-600 mb-4">Quick response<br />within 2 hours</p>
              <a href="https://wa.me/917994265009" className="text-xl font-bold text-[#25D366] hover:underline">
                Chat with Us
              </a>
            </motion.div>

            <motion.div initial={{
            opacity: 0,
            y: 30
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} transition={{
            duration: 0.5,
            delay: 0.2
          }} className="bg-[#FFF8F0] rounded-xl p-8 text-center shadow-lg hover:shadow-xl transition-shadow">
              <div className="bg-[#2E8B57] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Mail className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-[#8B4513] mb-4">Email</h3>
              <p className="text-base text-gray-600 mb-4">We respond within<br />24 hours</p>
              <a href="mailto:lifefulness.foundation@gmail.com" className="text-lg font-bold text-[#2E8B57] hover:underline break-all">lifefulness.foundation@gmail.com</a>
            </motion.div>

            <motion.div initial={{
            opacity: 0,
            y: 30
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} transition={{
            duration: 0.5,
            delay: 0.3
          }} className="bg-[#FFF8F0] rounded-xl p-8 text-center shadow-lg hover:shadow-xl transition-shadow">
              <div className="bg-[#4682B4] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <MapPin className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-[#8B4513] mb-4">Visit Us</h3>
              <p className="text-base text-gray-600 mb-4">Main Office</p>
              <p className="text-base font-semibold text-gray-700">
                Bengaluru, Karnataka<br />India
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Form & Map Section */}
      <section className="py-16 lg:py-24 bg-[#FFF8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div initial={{
            opacity: 0,
            x: -50
          }} whileInView={{
            opacity: 1,
            x: 0
          }} viewport={{
            once: true
          }} transition={{
            duration: 0.8
          }}>
              <div className="bg-white rounded-2xl shadow-xl p-8 lg:p-12">
                <h2 className="text-3xl font-bold text-[#8B4513] mb-8">Send Us a Message</h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <Label htmlFor="name" className="text-lg font-semibold text-gray-700 mb-2 block">Name *</Label>
                    <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required className="w-full px-4 py-4 text-lg border-2 border-gray-300 rounded-lg focus:border-[#8B4513] focus:outline-none" placeholder="Your full name" />
                  </div>

                  <div>
                    <Label htmlFor="email" className="text-lg font-semibold text-gray-700 mb-2 block">Email *</Label>
                    <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required className="w-full px-4 py-4 text-lg border-2 border-gray-300 rounded-lg focus:border-[#8B4513] focus:outline-none" placeholder="your.email@example.com" />
                  </div>

                  <div>
                    <Label htmlFor="phone" className="text-lg font-semibold text-gray-700 mb-2 block">Phone Number</Label>
                    <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange} className="w-full px-4 py-4 text-lg border-2 border-gray-300 rounded-lg focus:border-[#8B4513] focus:outline-none" placeholder="+91 79942 65009" />
                  </div>

                  <div>
                    <Label htmlFor="subject" className="text-lg font-semibold text-gray-700 mb-2 block">Subject *</Label>
                    <select id="subject" name="subject" value={formData.subject} onChange={handleChange} required className="w-full px-4 py-4 text-lg border-2 border-gray-300 rounded-lg focus:border-[#8B4513] focus:outline-none">
                      <option value="">Select a subject</option>
                      <option value="volunteer">I want to volunteer</option>
                      <option value="senior-registration">Register a senior citizen</option>
                      <option value="donation">Donation inquiry</option>
                      <option value="partnership">Partnership opportunity</option>
                      <option value="general">General inquiry</option>
                      <option value="feedback">Feedback</option>
                    </select>
                  </div>

                  <div>
                    <Label htmlFor="message" className="text-lg font-semibold text-gray-700 mb-2 block">Message *</Label>
                    <textarea id="message" name="message" value={formData.message} onChange={handleChange} required rows="6" className="w-full px-4 py-4 text-lg border-2 border-gray-300 rounded-lg focus:border-[#8B4513] focus:outline-none resize-none" placeholder="Tell us how we can help you..." />
                  </div>

                  <Button type="submit" className="w-full bg-[#8B4513] hover:bg-[#6B3410] text-white text-xl py-7">
                    <Send className="w-5 h-5 mr-2" />
                    Send Message
                  </Button>
                </form>
              </div>
            </motion.div>

            {/* Office Hours & Additional Info */}
            <motion.div initial={{
            opacity: 0,
            x: 50
          }} whileInView={{
            opacity: 1,
            x: 0
          }} viewport={{
            once: true
          }} transition={{
            duration: 0.8
          }} className="space-y-8">
              <div className="bg-white rounded-2xl shadow-xl p-8">
                <div className="flex items-center gap-4 mb-6">
                  <div className="bg-[#4682B4] w-12 h-12 rounded-full flex items-center justify-center">
                    <Clock className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-[#8B4513]">Office Hours</h3>
                </div>
                <div className="space-y-3 text-lg text-gray-700">
                  <div className="flex justify-between">
                    <span className="font-semibold">Monday - Friday:</span>
                    <span>9:00 AM - 6:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-semibold">Saturday:</span>
                    <span>10:00 AM - 4:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-semibold">Sunday:</span>
                    <span>Closed</span>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-[#2E8B57] to-[#3CB371] text-white rounded-2xl shadow-xl p-8">
                <h3 className="text-2xl font-bold mb-4">Emergency Contact</h3>
                <p className="text-lg leading-relaxed mb-6">
                  If you need immediate assistance for a senior citizen in distress, please call our 24/7 emergency helpline:
                </p>
                <a href="tel:+917994265009" className="flex items-center justify-center gap-3 bg-white text-[#2E8B57] px-6 py-4 rounded-lg font-bold text-xl hover:bg-gray-100 transition-colors">
                  <Phone className="w-6 h-6" />
                  +91 79942 65009
                </a>
              </div>

              <div className="bg-white rounded-2xl shadow-xl p-8">
                <h3 className="text-2xl font-bold text-[#8B4513] mb-6">Connect on Social Media</h3>
                <div className="grid grid-cols-3 gap-4">
                  <button onClick={() => toast({
                  title: "🚧 Coming Soon!",
                  description: "Our social media pages are being set up. Stay tuned!"
                })} className="aspect-square bg-[#FFF8F0] rounded-lg flex items-center justify-center hover:bg-[#8B4513] hover:text-white transition-all text-2xl font-bold text-[#8B4513]">
                    f
                  </button>
                  <button onClick={() => toast({
                  title: "🚧 Coming Soon!",
                  description: "Our social media pages are being set up. Stay tuned!"
                })} className="aspect-square bg-[#FFF8F0] rounded-lg flex items-center justify-center hover:bg-[#8B4513] hover:text-white transition-all text-2xl font-bold text-[#8B4513]">
                    𝕏
                  </button>
                  <button onClick={() => toast({
                  title: "🚧 Coming Soon!",
                  description: "Our social media pages are being set up. Stay tuned!"
                })} className="aspect-square bg-[#FFF8F0] rounded-lg flex items-center justify-center hover:bg-[#8B4513] hover:text-white transition-all text-2xl font-bold text-[#8B4513]">
                    in
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-[#8B4513] to-[#D2691E] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{
          opacity: 0,
          y: 30
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: true
        }} transition={{
          duration: 0.6
        }} className="text-center">
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">Stay Updated</h2>
            <p className="text-xl leading-relaxed opacity-95 mb-8">
              Subscribe to our monthly newsletter for inspiring stories, volunteer opportunities, and updates from Lifefulness Foundation.
            </p>
            <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-4 max-w-2xl mx-auto">
              <input type="email" name="email" required placeholder="Enter your email address" className="flex-1 px-6 py-5 text-lg rounded-lg text-gray-800 focus:outline-none focus:ring-4 focus:ring-white/50" />
              <Button type="submit" className="bg-white text-[#8B4513] hover:bg-gray-100 text-lg px-8 py-5 whitespace-nowrap">
                Subscribe Now
              </Button>
            </form>
            <p className="text-sm mt-4 opacity-90">We respect your privacy. Unsubscribe anytime.</p>
          </motion.div>
        </div>
      </section>
    </>;
};
export default Contact;