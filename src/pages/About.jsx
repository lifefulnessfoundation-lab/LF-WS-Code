
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Heart, Users, Award, Globe } from 'lucide-react';
const About = () => {
  const values = [{
    icon: Heart,
    title: 'Compassion',
    description: 'We approach every interaction with empathy, respect, and genuine care for our elders.'
  }, {
    icon: Users,
    title: 'Community',
    description: 'Building strong connections between generations strengthens the fabric of our society.'
  }, {
    icon: Award,
    title: 'Excellence',
    description: 'We maintain the highest standards in volunteer training and program delivery.'
  }, {
    icon: Globe,
    title: 'Cultural Heritage',
    description: 'Honoring Indian traditions of respecting and caring for our senior citizens.'
  }];
  return <>
      <Helmet>
        <title>About Us - Lifefulness Foundation</title>
        <meta name="description" content="Learn about Lifefulness Foundation's mission to bridge generations through compassionate service and meaningful connections with senior citizens across India." />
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
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">About Lifefulness Foundation</h1>
            <p className="text-xl lg:text-2xl leading-relaxed opacity-95">
              Dedicated to honoring our elders and creating meaningful connections across generations through compassionate service.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Founder's Message */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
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
              <img className="rounded-2xl shadow-xl w-full h-[500px] object-cover" alt="Founder of Lifefulness Foundation" src="https://horizons-cdn.hostinger.com/13540037-dda6-45ad-99b8-d5d31824aef4/logo3-ppt-SwLcL.png" />
            </motion.div>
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
          }}>
              <h2 className="text-3xl lg:text-4xl font-bold text-[#8B4513] mb-6">Founder's Message</h2>
              <div className="space-y-4 text-lg text-gray-700 leading-relaxed">
                <p>
                  Namaste and warm greetings to you all,
                </p>
                <p>Growing up in India, we all have witnessed the beautiful tradition of joint families where grandparents were central to our lives. They were our storytellers, our moral compass, and the keepers of our cultural heritage. However, as society evolved, we now notice many senior citizens living in isolation, separated from the warmth of family and community.</p>
                <p>This realization led to the birth of Lifefulness Foundation in 2025. Our mission is simple yet profound: to restore the dignity, joy, and sense of purpose that every senior citizen deserves. We believe that by bridging the gap between generations, we not only enrich the lives of our elders but also instill values of compassion and respect in our youth.</p>
                <p>At Lifefulness Foundation young volunteers are dedicating their time to bring smiles to thousands of senior citizens. Every conversation shared, every festival celebrated together, and every moment of companionship is a testament to the power of human connection.</p>
                <p>Join this community where wisdom meets vitality. Whether you are a young person seeking to make a difference, a community member wanting to support, or a senior citizen looking for opportunity to cherish aging, there is a place for you in our Lifefulness family.</p>
                <p className="font-semibold italic">
                  With gratitude and hope,<br />
                  Founder & Director<br />
                  Lifefulness Foundation
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Story */}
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
            <h2 className="text-3xl lg:text-4xl font-bold text-[#8B4513] mb-6"></h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed"></p>
          </motion.div>

          <div className="max-w-4xl mx-auto space-y-8">
            <motion.div initial={{
            opacity: 0,
            x: -30
          }} whileInView={{
            opacity: 1,
            x: 0
          }} viewport={{
            once: true
          }} transition={{
            duration: 0.6
          }} className="bg-white rounded-xl p-8 shadow-lg">
              <div className="flex items-center gap-4 mb-4">
                <div className="bg-[#8B4513] text-white text-2xl font-bold rounded-full w-16 h-16 flex items-center justify-center flex-shrink-0">
                  2018
                </div>
                <h3 className="text-2xl font-bold text-[#8B4513]"></h3>
              </div>
              <p className="text-lg text-gray-700 leading-relaxed"></p>
            </motion.div>

            <motion.div initial={{
            opacity: 0,
            x: 30
          }} whileInView={{
            opacity: 1,
            x: 0
          }} viewport={{
            once: true
          }} transition={{
            duration: 0.6
          }} className="bg-white rounded-xl p-8 shadow-lg">
              <div className="flex items-center gap-4 mb-4">
                <div className="bg-[#2E8B57] text-white text-2xl font-bold rounded-full w-16 h-16 flex items-center justify-center flex-shrink-0">
                  2020
                </div>
                <h3 className="text-2xl font-bold text-[#8B4513]"></h3>
              </div>
              <p className="text-lg text-gray-700 leading-relaxed"></p>
            </motion.div>

            <motion.div initial={{
            opacity: 0,
            x: -30
          }} whileInView={{
            opacity: 1,
            x: 0
          }} viewport={{
            once: true
          }} transition={{
            duration: 0.6
          }} className="bg-white rounded-xl p-8 shadow-lg">
              <div className="flex items-center gap-4 mb-4">
                <div className="bg-[#4682B4] text-white text-2xl font-bold rounded-full w-16 h-16 flex items-center justify-center flex-shrink-0">
                  2022
                </div>
                <h3 className="text-2xl font-bold text-[#8B4513]"></h3>
              </div>
              <p className="text-lg text-gray-700 leading-relaxed"></p>
            </motion.div>

            <motion.div initial={{
            opacity: 0,
            x: 30
          }} whileInView={{
            opacity: 1,
            x: 0
          }} viewport={{
            once: true
          }} transition={{
            duration: 0.6
          }} className="bg-white rounded-xl p-8 shadow-lg">
              <div className="flex items-center gap-4 mb-4">
                <div className="bg-[#D2691E] text-white text-2xl font-bold rounded-full w-16 h-16 flex items-center justify-center flex-shrink-0">
                  2025
                </div>
                <h3 className="text-2xl font-bold text-[#8B4513]"></h3>
              </div>
              <p className="text-lg text-gray-700 leading-relaxed"></p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Values */}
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
            <h2 className="text-3xl lg:text-4xl font-bold text-[#8B4513] mb-6">Our Core Values</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              The principles that guide every action we take and every connection we facilitate.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
            const Icon = value.icon;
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
            }} className="text-center group">
                  <div className="bg-[#8B4513] w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                    <Icon className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-[#8B4513] mb-4">{value.title}</h3>
                  <p className="text-lg text-gray-600 leading-relaxed">{value.description}</p>
                </motion.div>;
          })}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-[#2E8B57] to-[#3CB371] text-white">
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
        }} className="text-center">
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">Our Dedicated Team</h2>
            <p className="text-xl max-w-3xl mx-auto leading-relaxed opacity-95 mb-12">
              A passionate group of social workers, healthcare professionals, and community organizers committed to making a difference in the lives of senior citizens.
            </p>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 hover:bg-white/20 transition-all">
                <img className="w-32 h-32 rounded-full mx-auto mb-6 object-cover" alt="Team member photo" src="https://horizons-cdn.hostinger.com/13540037-dda6-45ad-99b8-d5d31824aef4/prakash-pic-ruUI4.jpg" />
                <h3 className="text-2xl font-bold mb-2">Program Director</h3>
                <p className="text-lg opacity-90">Leading volunteer coordination and community outreach</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 hover:bg-white/20 transition-all">
                <img className="w-32 h-32 rounded-full mx-auto mb-6 object-cover" alt="Team member photo" src="https://images.unsplash.com/photo-1585842378054-ee2e52f94ba2" />
                <h3 className="text-2xl font-bold mb-2">Medical Advisor</h3>
                <p className="text-lg opacity-90">Ensuring health and safety in all our programs</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 hover:bg-white/20 transition-all">
                <img className="w-32 h-32 rounded-full mx-auto mb-6 object-cover" alt="Team member photo" src="https://images.unsplash.com/photo-1560220604-509907ca9266" />
                <h3 className="text-2xl font-bold mb-2">Volunteer Coordinator</h3>
                <p className="text-lg opacity-90">Training and supporting our amazing volunteers</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>;
};
export default About;