
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Heart, Users, GraduationCap, FolderHeart as HandHeart, Clock, MapPin, Calendar, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
const Programs = () => {
  const programs = [{
    icon: Heart,
    title: 'Elder Companionship Visits',
    tagline: 'Bringing Joy Through Personal Connections',
    description: 'Our flagship program connects trained volunteers with senior citizens for regular, meaningful visits. Each visit is carefully matched based on interests, language preferences, and location.',
    features: ['Weekly or bi-weekly visits scheduled at convenient times', 'Trained volunteers who understand senior care and cultural sensitivity', 'Activities include conversation, reading together, board games, and storytelling', 'Special celebration of birthdays and festivals together', 'Emergency contact system for immediate family notification if needed'],
    impact: 'Over 1,500 senior citizens currently enrolled with 95% reporting reduced feelings of loneliness',
    color: 'bg-[#8B4513]',
    gradient: 'from-[#8B4513] to-[#D2691E]'
  }, {
    icon: Users,
    title: 'Community Circles',
    tagline: 'Celebrating Culture & Building Friendships',
    description: 'Monthly group gatherings where senior citizens come together for cultural activities, traditional celebrations, yoga sessions, and social interaction in a safe, welcoming environment.',
    features: ['Monthly theme-based gatherings (festivals, music, art, health)', 'Traditional Indian cultural programs and celebrations', 'Group yoga and meditation sessions led by certified instructors', 'Healthy snacks and refreshments provided', 'Transportation assistance available for those who need it'],
    impact: 'Hosting 40+ community circles monthly across 15 cities, serving 800+ seniors each month',
    color: 'bg-[#2E8B57]',
    gradient: 'from-[#2E8B57] to-[#3CB371]'
  }, {
    icon: GraduationCap,
    title: 'Volunteer Training Program',
    tagline: 'Empowering Youth with Skills & Values',
    description: 'Comprehensive training program that equips young volunteers with the knowledge, skills, and sensitivity needed to provide exceptional care and companionship to senior citizens.',
    features: [' 3-day intensive training covering elder psychology, communication, and safety', 'Workshops on Indian cultural values and intergenerational respect', 'First aid and basic health monitoring training', 'Regular ongoing workshops and skill development sessions', 'Certification upon completion and ongoing support'],
    impact: '500+ volunteers trained with 90% retention rate and exceptional feedback from seniors',
    color: 'bg-[#4682B4]',
    gradient: 'from-[#4682B4] to-[#87CEEB]'
  }, {
    icon: HandHeart,
    title: 'Disability Support Services',
    tagline: 'Specialized Care with Dignity & Compassion',
    description: 'Dedicated support for senior citizens with physical disabilities, cognitive challenges, or chronic health conditions, ensuring they receive specialized attention and assistance.',
    features: ['Volunteers with specialized training in disability care', 'Assistance with mobility, medical appointments, and daily activities', 'Cognitive stimulation activities for seniors with memory challenges', 'Collaboration with healthcare professionals and therapists', 'Family counseling and caregiver support services'],
    impact: 'Supporting 200+ seniors with special needs and their families with dignity-centered care',
    color: 'bg-[#D2691E]',
    gradient: 'from-[#D2691E] to-[#FF8C42]'
  }];
  return <>
      <Helmet>
        <title>Our Programs - Lifefulness Foundation</title>
        <meta name="description" content="Explore Lifefulness Foundation's comprehensive programs including Elder Companionship Visits, Community Circles, Volunteer Training, and Disability Support Services for senior citizens." />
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
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">Golden Sparks Program</h1>
            <p className="text-xl lg:text-2xl leading-relaxed opacity-95">Comprehensive initiative based on evidence based practices is designed to bring joy, dignity, and meaningful connections to senior citizens through compassionate service and community engagement.</p>
          </motion.div>
        </div>
      </section>

      {/* Programs Detail */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-20">
            {programs.map((program, index) => {
            const Icon = program.icon;
            const isEven = index % 2 === 0;
            return <motion.div key={index} initial={{
              opacity: 0,
              y: 50
            }} whileInView={{
              opacity: 1,
              y: 0
            }} viewport={{
              once: true
            }} transition={{
              duration: 0.8
            }} className="grid lg:grid-cols-2 gap-12 items-start">
                  <div className={isEven ? 'lg:order-1' : 'lg:order-2'}>
                    <div className={`bg-gradient-to-br ${program.gradient} p-8 rounded-2xl text-white shadow-xl`}>
                      <div className="flex items-center gap-4 mb-6">
                        <div className="bg-white/20 backdrop-blur-sm w-16 h-16 rounded-full flex items-center justify-center flex-shrink-0">
                          <Icon className="w-8 h-8" />
                        </div>
                        <div>
                          <h2 className="text-3xl font-bold">{program.title}</h2>
                          <p className="text-lg opacity-90">{program.tagline}</p>
                        </div>
                      </div>
                      <img className="rounded-xl w-full h-64 object-cover mb-6" alt={`${program.title} program`} src="https://images.unsplash.com/photo-1560220604-509907ca9266" />
                      <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
                        <p className="text-lg font-semibold mb-2">Program Impact:</p>
                        <p className="text-base leading-relaxed">{program.impact}</p>
                      </div>
                    </div>
                  </div>

                  <div className={isEven ? 'lg:order-2' : 'lg:order-1'}>
                    <p className="text-xl text-gray-700 leading-relaxed mb-8">
                      {program.description}
                    </p>

                    <div className="bg-[#FFF8F0] rounded-xl p-8 mb-8">
                      <h3 className="text-2xl font-bold text-[#8B4513] mb-6">Program Features</h3>
                      <ul className="space-y-4">
                        {program.features.map((feature, idx) => <li key={idx} className="flex items-start gap-3">
                            <div className={`${program.color} w-2 h-2 rounded-full mt-2 flex-shrink-0`}></div>
                            <span className="text-lg text-gray-700 leading-relaxed">{feature}</span>
                          </li>)}
                      </ul>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4">
                      <Button asChild className={`${program.color} hover:opacity-90 text-white text-lg px-8 py-7`}>
                        <Link to="/get-involved">Join This Program</Link>
                      </Button>
                      <Button asChild variant="outline" className={`border-2 border-[#8B4513] text-[#8B4513] hover:bg-[#8B4513] hover:text-white text-lg px-8 py-7`}>
                        <Link to="/contact">Learn More</Link>
                      </Button>
                    </div>
                  </div>
                </motion.div>;
          })}
          </div>
        </div>
      </section>

      {/* How to Participate */}
      <section className="py-16 lg:py-24 bg-[#FFF8F0]">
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
            <h2 className="text-3xl lg:text-4xl font-bold text-[#8B4513] mb-6">How to Participate</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Getting involved is simple. Choose the path that best fits your availability and interests.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <motion.div initial={{
            opacity: 0,
            y: 30
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} transition={{
            duration: 0.6,
            delay: 0.1
          }} className="bg-white rounded-xl p-8 shadow-lg text-center">
              <div className="bg-[#8B4513] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Calendar className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-[#8B4513] mb-4">Volunteers</h3>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                Commit 2-4 hours per week. Complete training and start making a difference.
              </p>
              <Button asChild className="w-full bg-[#8B4513] hover:bg-[#6B3410] text-white text-base py-6">
                <Link to="/get-involved">Become a Volunteer</Link>
              </Button>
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
            duration: 0.6,
            delay: 0.2
          }} className="bg-white rounded-xl p-8 shadow-lg text-center">
              <div className="bg-[#2E8B57] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <MapPin className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-[#8B4513] mb-4">Senior Citizens</h3>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                Register for our programs and connect with our caring community.
              </p>
              <Button asChild className="w-full bg-[#2E8B57] hover:bg-[#267347] text-white text-base py-6">
                <Link to="/for-seniors">Register Now</Link>
              </Button>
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
            duration: 0.6,
            delay: 0.3
          }} className="bg-white rounded-xl p-8 shadow-lg text-center">
              <div className="bg-[#D2691E] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Phone className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-[#8B4513] mb-4">Have Questions?</h3>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                Call us to learn more about our programs and how to get started.
              </p>
              <Button asChild variant="outline" className="w-full border-2 border-[#8B4513] text-[#8B4513] hover:bg-[#8B4513] hover:text-white text-base py-6">
                <Link to="/contact">Contact Us</Link>
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Schedule Info */}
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
            <Clock className="w-16 h-16 mx-auto mb-6" />
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">Flexible Programs to Fit Your Schedule</h2>
            <p className="text-xl leading-relaxed opacity-95 mb-8">
              All our programs are designed with flexibility in mind. Whether you can dedicate a few hours weekly or prefer monthly gatherings, there's a way for you to participate and make an impact.
            </p>
            <div className="grid md:grid-cols-2 gap-6 text-left max-w-3xl mx-auto">
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
                <h3 className="text-xl font-bold mb-3">Companionship Visits</h3>
                <p className="text-base leading-relaxed">Flexible scheduling - choose days and times that work for you</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
                <h3 className="text-xl font-bold mb-3">Community Circles</h3>
                <p className="text-base leading-relaxed">Monthly events on weekends, typically 2-3 hours</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
                <h3 className="text-xl font-bold mb-3">Training Sessions</h3>
                <p className="text-base leading-relaxed">3-day program with flexible timing options</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
                <h3 className="text-xl font-bold mb-3">Support Services</h3>
                <p className="text-base leading-relaxed">On-demand assistance coordinated with families</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>;
};
export default Programs;