
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Heart, Users, Clock, MapPin, TrendingUp, Award } from 'lucide-react';

const Impact = () => {
  const stats = [
    {
      icon: Users,
      number: '2,500+',
      label: 'Senior Citizens Served',
      description: 'Lives touched with compassion and care',
      color: 'bg-[#8B4513]'
    },
    {
      icon: Heart,
      number: '500+',
      label: 'Active Volunteers',
      description: 'Dedicated youth making a difference',
      color: 'bg-[#2E8B57]'
    },
    {
      icon: Clock,
      number: '10,000+',
      label: 'Hours of Companionship',
      description: 'Meaningful conversations and connections',
      color: 'bg-[#4682B4]'
    },
    {
      icon: MapPin,
      number: '15',
      label: 'Cities Across India',
      description: 'Growing presence nationwide',
      color: 'bg-[#D2691E]'
    },
    {
      icon: TrendingUp,
      number: '95%',
      label: 'Reduced Loneliness',
      description: 'Seniors report feeling less isolated',
      color: 'bg-[#8B4513]'
    },
    {
      icon: Award,
      number: '40+',
      label: 'Monthly Events',
      description: 'Community circles and gatherings',
      color: 'bg-[#2E8B57]'
    }
  ];

  const stories = [
    {
      name: 'Mrs. Kamala Devi',
      age: '76 years',
      location: 'Mumbai, Maharashtra',
      image: 'Elderly Indian woman, warm smile, wearing traditional saree, sitting in comfortable home',
      story: 'After my husband passed away three years ago, I spent most days alone in my apartment. My children live abroad and can only visit once a year. I felt like my life had lost all purpose. Then Priya, my volunteer from Lifefulness, started visiting me every Tuesday. She listens to my stories, helps me with my phone, and we cook traditional recipes together. Last month, she organized a surprise birthday celebration with other seniors from the Community Circle. I haven\'t felt this happy in years. These young people have given me a reason to look forward to each new day.',
      impact: 'From isolation to community, from sadness to joy'
    },
    {
      name: 'Mr. Ashok Mehta',
      age: '81 years',
      location: 'Pune, Maharashtra',
      image: 'Elderly Indian man, dignified expression, wearing kurta, in traditional setting',
      story: 'I was a mathematics teacher for 40 years. After retirement, I missed the interaction with students and felt my knowledge was going to waste. When Lifefulness connected me with young volunteers, I started teaching them mathematics and sharing stories from my career. Now, I mentor three volunteers and help other seniors with their grandchildren\'s homework. The disability support team also helped me get a walking aid when my arthritis worsened. I feel valued and useful again. Age is just a number when you have purpose!',
      impact: 'From feeling forgotten to becoming a valued mentor'
    },
    {
      name: 'Mrs. Savitri Rao',
      age: '72 years',
      location: 'Bangalore, Karnataka',
      image: 'Elderly Indian woman, gentle smile, traditional jewelry, peaceful expression',
      story: 'Living with diabetes and limited mobility made me completely dependent on my son and daughter-in-law. I felt like a burden. The Lifefulness volunteers not only visit me regularly but also take me to the monthly Community Circles. There, I\'ve made wonderful friends who understand what I\'m going through. We do yoga together, celebrate festivals, and share our experiences. My health has improved because I\'m more active now. My family is also relieved to see me happy and engaged. This organization has given me my independence and dignity back.',
      impact: 'From feeling like a burden to living with dignity and independence'
    }
  ];

  const milestones = [
    {
      year: '2018',
      title: 'Foundation Established',
      description: 'Started with 10 volunteers in one Mumbai neighborhood'
    },
    {
      year: '2019',
      title: 'First 100 Seniors',
      description: 'Reached our first major milestone of serving 100 senior citizens'
    },
    {
      year: '2020',
      title: 'Pandemic Response',
      description: 'Launched emergency support and virtual companionship during COVID-19'
    },
    {
      year: '2021',
      title: 'Multi-City Expansion',
      description: 'Expanded operations to 5 major cities across India'
    },
    {
      year: '2022',
      title: 'Professional Training',
      description: 'Launched comprehensive volunteer training and certification program'
    },
    {
      year: '2023',
      title: 'Disability Support',
      description: 'Introduced specialized programs for seniors with disabilities'
    },
    {
      year: '2024',
      title: 'National Recognition',
      description: 'Received awards for social impact and community service'
    },
    {
      year: '2025',
      title: 'Growing Impact',
      description: 'Now serving 2,500+ seniors across 15 cities with 500+ volunteers'
    }
  ];

  return (
    <>
      <Helmet>
        <title>Our Impact - Lifefulness Foundation</title>
        <meta name="description" content="See the transformative impact of Lifefulness Foundation through statistics, success stories, and testimonials from senior citizens and volunteers across India." />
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
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">Our Impact</h1>
            <p className="text-xl lg:text-2xl leading-relaxed opacity-95">
              Transforming lives through compassion, one connection at a time. See the real difference we're making in communities across India.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Statistics */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-[#8B4513] mb-6">Impact by Numbers</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Measurable outcomes that demonstrate our commitment to serving senior citizens with excellence.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-[#FFF8F0] rounded-xl p-8 text-center hover:shadow-xl transition-shadow"
                >
                  <div className={`${stat.color} w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="text-4xl lg:text-5xl font-bold text-[#8B4513] mb-3">{stat.number}</div>
                  <div className="text-xl font-semibold text-gray-800 mb-2">{stat.label}</div>
                  <p className="text-base text-gray-600 leading-relaxed">{stat.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Transformation Stories */}
      <section className="py-16 lg:py-24 bg-[#FFF8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-[#8B4513] mb-6">Stories of Transformation</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Real stories from real people whose lives have been transformed through our programs.
            </p>
          </motion.div>

          <div className="space-y-16">
            {stories.map((story, index) => {
              const isEven = index % 2 === 0;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                  className="grid lg:grid-cols-2 gap-12 items-start bg-white rounded-2xl p-8 lg:p-12 shadow-lg"
                >
                  <div className={isEven ? 'lg:order-1' : 'lg:order-2'}>
                    <img className="rounded-xl shadow-xl w-full h-96 object-cover mb-6" alt={`${story.name} transformation story`} src="https://images.unsplash.com/photo-1626447857058-2ba6a8868cb5" />
                    <div className="bg-gradient-to-br from-[#2E8B57] to-[#3CB371] text-white rounded-lg p-6">
                      <h4 className="text-xl font-bold mb-2">Impact</h4>
                      <p className="text-lg leading-relaxed">{story.impact}</p>
                    </div>
                  </div>

                  <div className={isEven ? 'lg:order-2' : 'lg:order-1'}>
                    <div className="mb-6">
                      <h3 className="text-3xl font-bold text-[#8B4513] mb-2">{story.name}</h3>
                      <p className="text-lg text-gray-600">{story.age} • {story.location}</p>
                    </div>
                    <div className="prose prose-lg max-w-none">
                      <p className="text-lg text-gray-700 leading-relaxed italic">
                        "{story.story}"
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Milestones Timeline */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-[#4682B4] to-[#87CEEB] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">Our Journey of Impact</h2>
            <p className="text-xl leading-relaxed opacity-95 max-w-3xl mx-auto">
              From humble beginnings to a nationwide movement - see how we've grown to serve thousands of senior citizens.
            </p>
          </motion.div>

          <div className="max-w-5xl mx-auto">
            <div className="space-y-8">
              {milestones.map((milestone, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="flex gap-8 items-start"
                >
                  <div className="bg-white text-[#4682B4] rounded-full w-24 h-24 flex-shrink-0 flex items-center justify-center text-2xl font-bold shadow-lg">
                    {milestone.year}
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 flex-1">
                    <h3 className="text-2xl font-bold mb-3">{milestone.title}</h3>
                    <p className="text-lg leading-relaxed opacity-95">{milestone.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Future Goals */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-[#8B4513] mb-6">Looking Ahead</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed mb-12">
              Our vision for the next chapter of impact and growth.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="bg-[#FFF8F0] rounded-xl p-8 text-center"
            >
              <div className="text-4xl font-bold text-[#8B4513] mb-4">5,000+</div>
              <h3 className="text-2xl font-bold text-[#8B4513] mb-4">Seniors by 2026</h3>
              <p className="text-lg text-gray-700 leading-relaxed">Double our reach to serve more elders across India</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-[#FFF8F0] rounded-xl p-8 text-center"
            >
              <div className="text-4xl font-bold text-[#8B4513] mb-4">25 Cities</div>
              <h3 className="text-2xl font-bold text-[#8B4513] mb-4">National Expansion</h3>
              <p className="text-lg text-gray-700 leading-relaxed">Extend our programs to more cities nationwide</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="bg-[#FFF8F0] rounded-xl p-8 text-center"
            >
              <div className="text-4xl font-bold text-[#8B4513] mb-4">New Programs</div>
              <h3 className="text-2xl font-bold text-[#8B4513] mb-4">Enhanced Services</h3>
              <p className="text-lg text-gray-700 leading-relaxed">Launch healthcare partnerships and digital literacy programs</p>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Impact;