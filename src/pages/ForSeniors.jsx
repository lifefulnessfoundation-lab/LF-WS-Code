import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Phone, MessageCircle, Mail, Heart, Users, Calendar, HelpCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import SeniorRegistrationForm from '@/components/SeniorRegistrationForm';
const ForSeniors = () => {
  const steps = [{
    number: '1',
    title: 'Contact Us',
    description: 'Call our helpline or fill the simple form below. Our staff speaks Hindi, English, and regional languages.',
    icon: Phone
  }, {
    number: '2',
    title: 'Brief Chat',
    description: 'We will have a friendly conversation to understand your interests and preferences.',
    icon: Users
  }, {
    number: '3',
    title: 'Get Matched',
    description: 'We will connect you with a caring volunteer or invite you to our community gatherings.',
    icon: Heart
  }, {
    number: '4',
    title: 'Start Enjoying',
    description: 'Begin receiving regular visits, join community events, and make new friends!',
    icon: Calendar
  }];
  const faqs = [{
    question: 'Is there any cost to join your programs?',
    answer: 'All our services are nominally charged for senior citizens. There will be no registration fee if you opt for sponsorship.'
  }, {
    question: 'What if I have health issues or mobility problems?',
    answer: 'We have trained volunteers who can visit you at home. We also have special programs for seniors with disabilities.'
  }, {
    question: 'Can family members register on my behalf?',
    answer: 'Yes! Family members are welcome to register their elderly parents or relatives. We will contact you to discuss preferences.'
  }, {
    question: 'How often will I receive visits?',
    answer: 'Typically once or twice a week, based on volunteer availability and your preference. You can adjust the schedule anytime.'
  }, {
    question: 'What activities do volunteers do during visits?',
    answer: 'Conversation, reading together, playing board games, going for walks, helping with phone calls, or simply keeping company - whatever makes you happy!'
  }, {
    question: 'Are volunteers properly trained?',
    answer: 'Yes! All volunteers complete comprehensive training in elder care, safety, and cultural sensitivity before starting visits.'
  }];
  return <>
      <Helmet>
        <title>For Senior Citizens - Lifefulness Foundation</title>
        <meta name="description" content="Easy registration process for senior citizens to join Lifefulness Foundation programs. Get companionship, join community events, and make new friends. Completely free service." />
      </Helmet>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#2E8B57] to-[#3CB371] text-white py-16 lg:py-24">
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
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">Welcome, Dear Elders!</h1>
            <p className="text-2xl lg:text-3xl leading-relaxed opacity-95 mb-8">
              Join our loving community and enjoy regular visits from caring volunteers, fun group activities, and meaningful friendships.
            </p>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 inline-block">
              <p className="text-2xl font-bold mb-2">Social connect is considered the "ultimate life hack" for a fulfilling life</p>
              <p className="text-xl">Our program brings you opportunities to be proactive, engage in community activities, utilize technology, nurture existing bonds, be open to new people and intergenerational bonding </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Emergency Contact */}
      <section className="py-8 bg-[#8B4513] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-center gap-8 text-center md:text-left">
            <div>
              <p className="text-xl mb-2 font-semibold">Need Help Right Now?</p>
              <p className="text-2xl lg:text-3xl font-bold">Call Our Helpline</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="tel:+917994265009" className="flex items-center justify-center gap-3 bg-white text-[#8B4513] px-8 py-5 rounded-xl font-bold text-xl hover:bg-gray-100 transition-colors">
                <Phone className="w-7 h-7" />
                +91 79942 65009
              </a>
              <a href="https://wa.me/917994265009" className="flex items-center justify-center gap-3 bg-[#25D366] text-white px-8 py-5 rounded-xl font-bold text-xl hover:bg-[#20BA5A] transition-colors">
                <MessageCircle className="w-7 h-7" />
                WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* How to Join */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
        }} className="text-center mb-12">
            <h2 className="text-3xl lg:text-5xl font-bold text-[#8B4513] mb-6">How to Join - Very Simple!</h2>
            <p className="text-xl lg:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Just 4 easy steps and you're all set to enjoy our programs
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {steps.map((step, index) => {
            const Icon = step.icon;
            return <motion.div key={index} initial={{
              opacity: 0,
              y: 30
            }} whileInView={{
              opacity: 1,
              y: 0
            }} viewport={{
              once: true
            }} transition={{
              duration: 0.5,
              delay: index * 0.1
            }} className="text-center">
                  <div className="bg-[#8B4513] text-white w-20 h-20 rounded-full flex items-center justify-center text-3xl font-bold mx-auto mb-6">
                    {step.number}
                  </div>
                  <div className="bg-[#2E8B57] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-[#8B4513] mb-4">{step.title}</h3>
                  <p className="text-lg text-gray-700 leading-relaxed">{step.description}</p>
                </motion.div>;
          })}
          </div>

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
        }} className="bg-[#FFF8F0] rounded-2xl p-12 text-center max-w-4xl mx-auto">
            <img className="w-full h-80 object-cover rounded-xl mb-8" alt="Happy senior citizens in community event" src="https://images.unsplash.com/photo-1685608635150-14b8e2cdd71f" />
            <h3 className="text-3xl font-bold text-[#8B4513] mb-6">What You'll Enjoy</h3>
            <div className="grid md:grid-cols-2 gap-6 text-left">
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <div className="bg-[#2E8B57] w-2 h-2 rounded-full mt-3 flex-shrink-0"></div>
                  <span className="text-xl text-gray-700 leading-relaxed">Regular friendly visits at your home</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="bg-[#2E8B57] w-2 h-2 rounded-full mt-3 flex-shrink-0"></div>
                  <span className="text-xl text-gray-700 leading-relaxed">Monthly community gatherings with food and fun</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="bg-[#2E8B57] w-2 h-2 rounded-full mt-3 flex-shrink-0"></div>
                  <span className="text-xl text-gray-700 leading-relaxed">Festival celebrations together</span>
                </li>
              </ul>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <div className="bg-[#2E8B57] w-2 h-2 rounded-full mt-3 flex-shrink-0"></div>
                  <span className="text-xl text-gray-700 leading-relaxed">Help with phone calls, reading, or errands</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="bg-[#2E8B57] w-2 h-2 rounded-full mt-3 flex-shrink-0"></div>
                  <span className="text-xl text-gray-700 leading-relaxed">Companionship and someone to talk to</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="bg-[#2E8B57] w-2 h-2 rounded-full mt-3 flex-shrink-0"></div>
                  <span className="text-xl text-gray-700 leading-relaxed">New friendships with other seniors</span>
                </li>
              </ul>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Registration Form */}
      <section className="py-16 lg:py-24 bg-[#FFF8F0]">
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
        }} className="text-center mb-12">
            <h2 className="text-3xl lg:text-5xl font-bold text-[#8B4513] mb-6">Register Now - It's Easy!</h2>
            <p className="text-xl lg:text-2xl text-gray-600 leading-relaxed">
              Fill this simple form or call us at <a href="tel:+917994265009" className="text-[#8B4513] font-bold hover:underline">+91 79942 65009</a>
            </p>
          </motion.div>
          <SeniorRegistrationForm />
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 lg:py-24 bg-white">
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
        }} className="text-center mb-12">
            <div className="flex items-center justify-center gap-4 mb-6">
              <HelpCircle className="w-12 h-12 text-[#8B4513]" />
              <h2 className="text-3xl lg:text-5xl font-bold text-[#8B4513]">Common Questions</h2>
            </div>
            <p className="text-xl text-gray-600 leading-relaxed">
              We've answered the most frequently asked questions below
            </p>
          </motion.div>

          <div className="space-y-6">
            {faqs.map((faq, index) => <motion.div key={index} initial={{
            opacity: 0,
            y: 20
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} transition={{
            duration: 0.5,
            delay: index * 0.1
          }} className="bg-[#FFF8F0] rounded-xl p-8 shadow-lg">
                <h3 className="text-2xl font-bold text-[#8B4513] mb-4">{faq.question}</h3>
                <p className="text-xl text-gray-700 leading-relaxed">{faq.answer}</p>
              </motion.div>)}
          </div>
        </div>
      </section>

      {/* Contact Options */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-[#4682B4] to-[#87CEEB] text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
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
            <h2 className="text-3xl lg:text-5xl font-bold mb-6">We're Here to Help!</h2>
            <p className="text-xl lg:text-2xl mb-12 leading-relaxed opacity-95">
              Contact us in any way that's comfortable for you
            </p>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8">
                <Phone className="w-12 h-12 mx-auto mb-4" />
                <h3 className="text-2xl font-bold mb-3">Call Us</h3>
                <p className="text-lg mb-4">Available Mon-Sat, 9 AM - 6 PM</p>
                <a href="tel:+917994265009" className="text-2xl font-bold hover:underline">+91 79942 65009</a>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8">
                <MessageCircle className="w-12 h-12 mx-auto mb-4" />
                <h3 className="text-2xl font-bold mb-3">WhatsApp</h3>
                <p className="text-lg mb-4">Send us a message anytime</p>
                <a href="https://wa.me/917994265009" className="text-2xl font-bold hover:underline">Chat with Us</a>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8">
                <Mail className="w-12 h-12 mx-auto mb-4" />
                <h3 className="text-2xl font-bold mb-3">Email</h3>
                <p className="text-lg mb-4">We'll respond within 24 hours</p>
                <a href="mailto:lifefulness.foundation@gmail.com" className="text-xl font-bold hover:underline break-all">lifefulness.foundation@gmail.com</a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>;
};
export default ForSeniors;