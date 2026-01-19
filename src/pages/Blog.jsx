
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { BookOpen, Calendar, User, ArrowRight, FileText, Video, Headphones } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';

const Blog = () => {
  const { toast } = useToast();

  const blogPosts = [
    {
      title: 'Understanding Elder Care in Indian Families',
      excerpt: 'Exploring the evolving dynamics of senior care in modern India and how we can honor our traditional values while adapting to contemporary lifestyles.',
      author: 'Dr. Anjali Sharma',
      date: 'December 10, 2025',
      category: 'Elder Care',
      image: 'Indian multigenerational family sitting together, sharing stories, warm traditional home'
    },
    {
      title: 'The Psychology of Loneliness in Senior Citizens',
      excerpt: 'A deep dive into how social isolation affects mental health in elderly individuals and evidence-based strategies to combat loneliness.',
      author: 'Dr. Rajesh Kumar',
      date: 'December 5, 2025',
      category: 'Mental Health',
      image: 'Elderly person looking thoughtful by window, warm natural light'
    },
    {
      title: 'Building Meaningful Intergenerational Connections',
      excerpt: 'Practical tips for youth volunteers on creating authentic relationships with senior citizens that benefit both generations.',
      author: 'Priya Desai',
      date: 'November 28, 2025',
      category: 'Volunteering',
      image: 'Young Indian volunteer and elderly person engaged in conversation, smiling together'
    },
    {
      title: 'Nutrition and Health Tips for Seniors',
      excerpt: 'Essential dietary guidelines and health practices for maintaining wellness in later years, with focus on Indian dietary traditions.',
      author: 'Nutritionist Meera Patel',
      date: 'November 20, 2025',
      category: 'Health & Wellness',
      image: 'Healthy Indian vegetarian meal, colorful vegetables, traditional thali'
    },
    {
      title: 'Technology for Seniors: A Beginner\'s Guide',
      excerpt: 'Simple, step-by-step instructions to help seniors navigate smartphones, video calls, and essential apps to stay connected.',
      author: 'Tech Team',
      date: 'November 15, 2025',
      category: 'Technology',
      image: 'Elderly person using smartphone with help from young volunteer, learning together'
    },
    {
      title: 'Celebrating Indian Festivals with Seniors',
      excerpt: 'How community celebrations of traditional festivals bring joy, cultural continuity, and a sense of belonging to elderly citizens.',
      author: 'Cultural Programs Team',
      date: 'November 8, 2025',
      category: 'Culture',
      image: 'Senior citizens celebrating Indian festival together, colorful decorations, happy faces'
    }
  ];

  const resources = [
    {
      title: 'Guide to Starting Elder Companionship',
      type: 'PDF Guide',
      icon: FileText,
      description: 'Comprehensive manual for new volunteers on best practices in senior companionship.'
    },
    {
      title: 'Webinar: Understanding Dementia Care',
      type: 'Video Series',
      icon: Video,
      description: 'Expert-led sessions on caring for seniors with cognitive challenges.'
    },
    {
      title: 'Podcast: Voices of Wisdom',
      type: 'Audio',
      icon: Headphones,
      description: 'Inspiring conversations with senior citizens sharing life lessons and stories.'
    }
  ];

  const handleResourceClick = () => {
    toast({
      title: "🚧 Resources Coming Soon!",
      description: "We're preparing comprehensive guides and materials. Check back soon or contact us for current resources.",
      duration: 5000,
    });
  };

  return (
    <>
      <Helmet>
        <title>Blog & Resources - Lifefulness Foundation</title>
        <meta name="description" content="Read articles, guides, and resources on elder care, volunteering, mental health, and building intergenerational connections from Lifefulness Foundation." />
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
            <BookOpen className="w-16 h-16 mx-auto mb-6" />
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">Blog & Resources</h1>
            <p className="text-xl lg:text-2xl leading-relaxed opacity-95">
              Insights, stories, and practical guides on elder care, volunteering, and building compassionate communities.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Blog Posts */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-[#8B4513] mb-6">Latest Articles</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Expert insights and practical advice for volunteers, families, and senior citizens.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post, index) => (
              <motion.article
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-[#FFF8F0] rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all group"
              >
                <div className="relative overflow-hidden h-56">
                  <img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" alt={post.title} src="https://images.unsplash.com/photo-1595872018818-97555653a011" />
                  <div className="absolute top-4 left-4 bg-[#8B4513] text-white px-4 py-2 rounded-full text-sm font-semibold">
                    {post.category}
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-[#8B4513] mb-4 group-hover:text-[#D2691E] transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-base text-gray-700 leading-relaxed mb-6">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between text-sm text-gray-600 mb-6">
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4" />
                      <span>{post.author}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      <span>{post.date}</span>
                    </div>
                  </div>
                  <Button 
                    onClick={handleResourceClick}
                    className="w-full bg-[#8B4513] hover:bg-[#6B3410] text-white text-base py-6 group"
                  >
                    Read Article
                    <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Resources Section */}
      <section className="py-16 lg:py-24 bg-[#FFF8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-[#8B4513] mb-6">Downloadable Resources</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Free guides, videos, and audio content to support your journey in elder care and volunteering.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {resources.map((resource, index) => {
              const Icon = resource.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-white rounded-xl p-8 text-center shadow-lg hover:shadow-xl transition-all"
                >
                  <div className="bg-[#2E8B57] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-[#8B4513] mb-3">{resource.title}</h3>
                  <p className="text-sm font-semibold text-[#2E8B57] mb-4">{resource.type}</p>
                  <p className="text-base text-gray-700 leading-relaxed mb-6">{resource.description}</p>
                  <Button 
                    onClick={handleResourceClick}
                    variant="outline" 
                    className="w-full border-2 border-[#8B4513] text-[#8B4513] hover:bg-[#8B4513] hover:text-white text-base py-6"
                  >
                    Access Resource
                  </Button>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-[#2E8B57] to-[#3CB371] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">Subscribe to Our Newsletter</h2>
            <p className="text-xl leading-relaxed opacity-95 mb-8">
              Get the latest articles, resources, and updates from Lifefulness Foundation delivered to your inbox monthly.
            </p>
            <form className="flex flex-col sm:flex-row gap-4 max-w-2xl mx-auto" onSubmit={(e) => {
              e.preventDefault();
              toast({
                title: "🎉 Successfully Subscribed!",
                description: "Thank you for subscribing! You'll receive our monthly newsletter with inspiring stories and resources.",
                duration: 5000,
              });
              e.target.reset();
            }}>
              <input
                type="email"
                required
                placeholder="Enter your email address"
                className="flex-1 px-6 py-5 text-lg rounded-lg text-gray-800 focus:outline-none focus:ring-4 focus:ring-white/50"
              />
              <Button type="submit" className="bg-white text-[#2E8B57] hover:bg-gray-100 text-lg px-8 py-5 whitespace-nowrap">
                Subscribe Now
              </Button>
            </form>
            <p className="text-sm mt-4 opacity-90">We respect your privacy. Unsubscribe anytime.</p>
          </motion.div>
        </div>
      </section>

      {/* Featured Topics */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-[#8B4513] mb-6">Browse by Topic</h2>
          </motion.div>

          <div className="flex flex-wrap justify-center gap-4">
            {['Elder Care', 'Mental Health', 'Volunteering', 'Health & Wellness', 'Technology', 'Culture', 'Family Relationships', 'Success Stories'].map((topic, index) => (
              <motion.button
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                onClick={handleResourceClick}
                className="px-6 py-3 bg-[#FFF8F0] text-[#8B4513] rounded-full font-semibold text-base hover:bg-[#8B4513] hover:text-white transition-all"
              >
                {topic}
              </motion.button>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Blog;