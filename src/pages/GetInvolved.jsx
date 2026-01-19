
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Users, Heart, Briefcase, Gift, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import VolunteerForm from '@/components/VolunteerForm';
import DonationButton from '@/components/DonationButton';

const GetInvolved = () => {
  const volunteerBenefits = [
    'Make a meaningful difference in seniors\' lives',
    'Gain valuable life skills and cultural wisdom',
    'Flexible scheduling to fit your lifestyle',
    'Comprehensive training and ongoing support',
    'Certificate of service and recognition',
    'Join a community of compassionate changemakers'
  ];

  const donorLevels = [
    {
      name: 'Friend of Elders',
      amount: '₹500/month',
      impact: 'Supports 2 companionship visits',
      color: 'bg-[#4682B4]'
    },
    {
      name: 'Community Builder',
      amount: '₹2,000/month',
      impact: 'Sponsors monthly Community Circle',
      color: 'bg-[#2E8B57]'
    },
    {
      name: 'Changemaker',
      amount: '₹5,000/month',
      impact: 'Trains 5 new volunteers',
      color: 'bg-[#8B4513]'
    },
    {
      name: 'Legacy Partner',
      amount: '₹10,000+/month',
      impact: 'Sustains complete program in one city',
      color: 'bg-[#D2691E]'
    }
  ];

  return (
    <>
      <Helmet>
        <title>Get Involved - Lifefulness Foundation</title>
        <meta name="description" content="Join Lifefulness Foundation as a volunteer, community member, or donor. Make a meaningful difference in the lives of senior citizens across India." />
      </Helmet>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#8B4513] to-[#D2691E] text-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">Get Involved</h1>
            <p className="text-xl lg:text-2xl leading-relaxed opacity-95">
              Whether you have time to volunteer, resources to donate, or simply want to spread awareness, there are many ways to support our mission and transform lives.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Young Volunteers Section */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="bg-[#8B4513] w-16 h-16 rounded-full flex items-center justify-center">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-3xl lg:text-4xl font-bold text-[#8B4513]">For Young Volunteers</h2>
              </div>
              <p className="text-xl text-gray-700 leading-relaxed mb-8">
                Join hundreds of youth across India who are making a real difference. Our volunteer program offers you the opportunity to connect with senior citizens, learn from their wisdom, and develop skills that will serve you throughout life.
              </p>

              <div className="bg-[#FFF8F0] rounded-xl p-8 mb-8">
                <h3 className="text-2xl font-bold text-[#8B4513] mb-6">Why Volunteer With Us?</h3>
                <ul className="space-y-4">
                  {volunteerBenefits.map((benefit, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle className="w-6 h-6 text-[#2E8B57] flex-shrink-0 mt-1" />
                      <span className="text-lg text-gray-700 leading-relaxed">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-[#4682B4] text-white rounded-xl p-8">
                <h3 className="text-2xl font-bold mb-4">Requirements</h3>
                <ul className="space-y-3 text-lg">
                  <li>• Age 16-35 years</li>
                  <li>• Commitment of 2-4 hours per week</li>
                  <li>• Compassionate and patient personality</li>
                  <li>• Ability to communicate in Hindi or regional languages</li>
                  <li>• Complete our 3-day training program</li>
                </ul>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <img className="rounded-2xl shadow-xl w-full h-[600px] object-cover mb-8" alt="Young volunteers with senior citizens" src="https://images.unsplash.com/photo-1560220604-509907ca9266" />
              <div className="bg-gradient-to-br from-[#2E8B57] to-[#3CB371] text-white rounded-xl p-8 text-center">
                <h3 className="text-2xl font-bold mb-4">Ready to Make a Difference?</h3>
                <p className="text-lg mb-6 leading-relaxed">Fill out the volunteer application form below and start your journey of service and growth.</p>
                <div className="flex justify-center">
                  <Heart className="w-12 h-12" />
                </div>
              </div>
            </motion.div>
          </div>

          {/* Volunteer Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <VolunteerForm />
          </motion.div>
        </div>
      </section>

      {/* Community Members Section */}
      <section className="py-16 lg:py-24 bg-[#FFF8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="bg-[#2E8B57] w-16 h-16 rounded-full flex items-center justify-center">
                <Briefcase className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-3xl lg:text-4xl font-bold text-[#8B4513]">For Community Members</h2>
            </div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Even if you can't volunteer regularly, there are many ways you can support our mission and help senior citizens in your community.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <h3 className="text-2xl font-bold text-[#8B4513] mb-4">Spread Awareness</h3>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                Share our mission on social media, talk to friends and family, and help us reach more people who want to make a difference.
              </p>
              <ul className="space-y-3 text-base text-gray-700">
                <li>• Follow us on social media</li>
                <li>• Share our success stories</li>
                <li>• Organize awareness events</li>
                <li>• Connect seniors to our programs</li>
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <h3 className="text-2xl font-bold text-[#8B4513] mb-4">Host Events</h3>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                Organize fundraising events, cultural programs, or awareness campaigns in your community or workplace.
              </p>
              <ul className="space-y-3 text-base text-gray-700">
                <li>• Birthday fundraisers</li>
                <li>• Corporate CSR partnerships</li>
                <li>• Community gatherings</li>
                <li>• Cultural celebration sponsorships</li>
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <h3 className="text-2xl font-bold text-[#8B4513] mb-4">Professional Support</h3>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                Offer your professional skills - healthcare, legal, technology, marketing, or administrative support.
              </p>
              <ul className="space-y-3 text-base text-gray-700">
                <li>• Pro bono consultations</li>
                <li>• Skills-based volunteering</li>
                <li>• Board member positions</li>
                <li>• Advisory roles</li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Donors Section */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="bg-[#D2691E] w-16 h-16 rounded-full flex items-center justify-center">
                <Gift className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-3xl lg:text-4xl font-bold text-[#8B4513]">For Donors</h2>
            </div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Your financial support enables us to expand our programs, train more volunteers, and reach more senior citizens in need across India.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {donorLevels.map((level, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`${level.color} text-white rounded-xl p-8 text-center hover:scale-105 transition-transform`}
              >
                <h3 className="text-2xl font-bold mb-3">{level.name}</h3>
                <div className="text-3xl font-bold mb-4">{level.amount}</div>
                <p className="text-lg leading-relaxed">{level.impact}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-br from-[#8B4513] to-[#D2691E] text-white rounded-2xl p-12 text-center"
          >
            <h3 className="text-3xl font-bold mb-6">How Your Donation Helps</h3>
            <div className="grid md:grid-cols-3 gap-8 mb-8">
              <div>
                <div className="text-4xl font-bold mb-3">₹500</div>
                <p className="text-lg leading-relaxed">Provides supplies for 2 companionship visits</p>
              </div>
              <div>
                <div className="text-4xl font-bold mb-3">₹2,000</div>
                <p className="text-lg leading-relaxed">Sponsors a Community Circle event for 20 seniors</p>
              </div>
              <div>
                <div className="text-4xl font-bold mb-3">₹5,000</div>
                <p className="text-lg leading-relaxed">Trains and certifies 5 new volunteers</p>
              </div>
            </div>
            <DonationButton className="bg-white text-[#8B4513] hover:bg-gray-100 text-xl px-12 py-8" />
            <p className="mt-6 text-base opacity-90">All donations are tax-deductible under Section 80G</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-12 bg-[#FFF8F0] rounded-xl p-8"
          >
            <h3 className="text-2xl font-bold text-[#8B4513] mb-6 text-center">Other Ways to Donate</h3>
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div>
                <h4 className="text-xl font-bold text-[#8B4513] mb-3">In-Kind Donations</h4>
                <p className="text-base text-gray-700 leading-relaxed">Donate supplies, equipment, or services that support our programs</p>
              </div>
              <div>
                <h4 className="text-xl font-bold text-[#8B4513] mb-3">Corporate Matching</h4>
                <p className="text-base text-gray-700 leading-relaxed">Double your impact through employer matching gift programs</p>
              </div>
              <div>
                <h4 className="text-xl font-bold text-[#8B4513] mb-3">Legacy Giving</h4>
                <p className="text-base text-gray-700 leading-relaxed">Include Lifefulness in your will or estate planning</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default GetInvolved;