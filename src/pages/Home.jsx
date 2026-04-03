
import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, Users, GraduationCap, FolderHeart as HandHeart, ArrowRight, Phone, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import DonationButton from '@/components/DonationButton';
const Home = () => {
  const programs = [{
    icon: Heart,
    title: 'Elder Companionship Visits',
    description: 'Regular visits from trained volunteers to bring joy and meaningful conversation to senior citizens.',
    color: 'bg-[#8B4513]'
  }, {
    icon: Users,
    title: 'Community Circles',
    description: 'Group activities and cultural gatherings that celebrate our heritage and foster connections.',
    color: 'bg-[#2E8B57]'
  }, {
    icon: GraduationCap,
    title: 'Volunteer Training',
    description: 'Comprehensive programs to equip young volunteers with skills for compassionate elder care.',
    color: 'bg-[#4682B4]'
  }, {
    icon: HandHeart,
    title: 'Disability Support',
    description: 'Specialized assistance and resources for seniors with physical and cognitive challenges.',
    color: 'bg-[#D2691E]'
  }];
  const testimonials = [{
    name: 'Mrs. Lakshmi Sharma',
    age: '78 years',
    text: 'These young volunteers are like my own grandchildren. Their visits have brought so much happiness into my life. I look forward to every Tuesday afternoon!',
    location: 'Mumbai'
  }, {
    name: 'Mr. Rajesh Kumar',
    age: '82 years',
    text: 'After my wife passed away, I felt very lonely. The Community Circles program helped me find new friends and purpose. Thank you for caring about us elders.',
    location: 'Pune'
  }, {
    name: 'Priya Desai',
    age: '22 years, Volunteer',
    text: 'Working with Lifefulness has taught me the true meaning of seva. The wisdom and stories our elders share are priceless. I am grateful for this opportunity.',
    location: 'Bangalore'
  }];
  const stats = [{
    number: '2,501+',
    label: 'Senior Citizens Served'
  }, {
    number: '500+',
    label: 'Active Volunteers'
  }, {
    number: '15',
    label: 'Cities Across India'
  }, {
    number: '10,000+',
    label: 'Hours of Companionship'
  }];
  return <>
      <Helmet>
        <title>Lifefulness Foundation - Bridging Generations Through Compassion</title>
        <meta name="description" content="Lifefulness Foundation connects youth volunteers with senior citizens across India, providing companionship, community support, and care for our elders." />
      </Helmet>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#8B4513] to-[#D2691E] text-white py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }}></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{
            opacity: 0,
            x: -50
          }} animate={{
            opacity: 1,
            x: 0
          }} transition={{
            duration: 0.8
          }}>
              <h1 className="text-4xl lg:text-5xl font-bold mb-6 leading-tight">Elder-centered Spaces for Connected & Creative Experiences</h1>
              <p className="text-xl lg:text-2xl mb-8 leading-relaxed opacity-95">Research consistently shows that social connection and purposeful activity are the two strongest predictors of healthy aging. 
Join us in creating meaningful connections between youth volunteers and senior citizens across India. Together, we help bring joy, dignity, and purpose for each other.</p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild className="bg-white text-[#8B4513] hover:bg-gray-100 text-lg px-8 py-7 shadow-lg">
                  <Link to="/get-involved">Become a Volunteer</Link>
                </Button>
                //<DonationButton variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-[#8B4513] text-lg px-8 py-7" />
              </div>
              <div className="mt-8 flex items-center gap-6">
                <a href="tel:+91 79942 65009" className="flex items-center gap-2 text-lg hover:underline">
                  <Phone className="w-6 h-6" />
                  <span>+91 79942 65009</span>
                </a>
                <a href="https://wa.me/919876543210" className="flex items-center gap-2 text-lg hover:underline">
                  <MessageCircle className="w-6 h-6" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </motion.div>
            <motion.div initial={{
            opacity: 0,
            x: 50
          }} animate={{
            opacity: 1,
            x: 0
          }} transition={{
            duration: 0.8,
            delay: 0.2
          }} className="relative">
              <img className="rounded-2xl shadow-2xl w-full h-[500px] object-cover" alt="Indian elderly woman and young volunteer warmly interacting in a community setting, reflecting inter-generational connection" src="https://horizons-cdn.hostinger.com/13540037-dda6-45ad-99b8-d5d31824aef4/homepage-banner2-5SgSo.jpg" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission Overview */}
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
            <h2 className="text-3xl lg:text-4xl font-bold text-[#8B4513] mb-6">Our Mission</h2>
            <p className="text-xl lg:text-2xl text-gray-700 max-w-4xl mx-auto leading-relaxed">To honor and serve our senior citizens by creating a compassionate community where youth and elders come together, sharing wisdom, care, and meaningful relationships rooted in our cultural values.</p>
          </motion.div>

        {/* <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => <motion.div key={index} initial={{
            opacity: 0,
            scale: 0.8
          }} whileInView={{
            opacity: 1,
            scale: 1
          }} viewport={{
            once: true
          }} transition={{
            duration: 0.5,
            delay: index * 0.1
          }} className="bg-white rounded-xl p-8 text-center shadow-lg hover:shadow-xl transition-shadow">
                <div className="text-4xl lg:text-5xl font-bold text-[#8B4513] mb-3">{stat.number}</div>
                <div className="text-lg text-gray-600">{stat.label}</div>
              </motion.div>)}
          </div> */}
        </div>
      </section>

      {/* Programs Highlights */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-[#8B4513] mb-6">Our Programs</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Comprehensive initiatives designed to bring joy, dignity, and meaningful connections to senior citizens across India.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {programs.map((program, index) => {
            const Icon = program.icon;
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
            }} className="bg-[#FFF8F0] rounded-xl p-8 hover:shadow-lg transition-all group">
                  <div className={`${program.color} w-16 h-16 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-[#8B4513] mb-4">{program.title}</h3>
                  <p className="text-lg text-gray-600 leading-relaxed mb-6">{program.description}</p>
                  <Link to="/programs" className="inline-flex items-center gap-2 text-[#8B4513] font-semibold hover:gap-3 transition-all text-lg">
                    Learn More <ArrowRight className="w-5 h-5" />
                  </Link>
                </motion.div>;
          })}
          </div>

          <div className="text-center mt-12">
            <Button asChild className="bg-[#8B4513] hover:bg-[#6B3410] text-white text-lg px-8 py-7">
              <Link to="/programs">View All Programs</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials 
      <section className="py-16 lg:py-24 bg-gradient-to-br from-[#2E8B57] to-[#3CB371] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">Glimpses of Joy & Action</h2>
            <p className="text-xl opacity-95 max-w-3xl mx-auto leading-relaxed">Moments of senior citizens and our volunteers whose lives have been touched by our programs.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => <motion.div key={index} initial={{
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
          }} className="bg-white/10 backdrop-blur-sm rounded-xl p-8 hover:bg-white/20 transition-all">
                <p className="text-lg leading-relaxed mb-6 italic">"{testimonial.text}"</p>
                <div className="border-t border-white/30 pt-4">
                  <p className="font-bold text-xl mb-1">{testimonial.name}</p>
                  <p className="text-sm opacity-90">{testimonial.age}</p>
                  <p className="text-sm opacity-90">{testimonial.location}</p>
                </div>
              </motion.div>)}
          </div>
        </div>
      </section> */}

      {/* Call to Action */}
      <section className="py-16 lg:py-24 bg-[#8B4513] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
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
        }}>
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">Join Our Mission Today</h2>
            <p className="text-xl lg:text-2xl mb-10 leading-relaxed opacity-95">
              Whether you want to volunteer your time, make a donation, or connect a senior citizen with our programs, every action creates meaningful impact.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild className="bg-white text-[#8B4513] hover:bg-gray-100 text-lg px-8 py-7">
                <Link to="/get-involved">Get Involved</Link>
              </Button>
              <Button asChild variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-[#8B4513] text-lg px-8 py-7">
                <Link to="/for-seniors">For Senior Citizens</Link>
              </Button>
              
              //<DonationButton className="bg-[#D2691E] hover:bg-[#B8591E] text-white text-lg px-8 py-7" />
            </div>
          </motion.div>
        </div>
      </section>
    </>;
};
export default Home;