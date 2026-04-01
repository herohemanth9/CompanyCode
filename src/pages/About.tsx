import { motion } from 'framer-motion';
import { MapPin, Target, Eye, Heart, Users } from 'lucide-react';
import { Card } from '../components/Card';

export const About = () => {
  const offices = [
    { city: 'Hyderabad', country: 'India', type: 'Headquarters' },
    { city: 'Bengaluru', country: 'India', type: 'Development Center' },
    { city: 'Dubai', country: 'UAE', type: 'Middle East Hub' },
    { city: 'London', country: 'UK', type: 'European Office' },
  ];

  const team = [
    {
      name: 'Rajesh Kumar',
      role: 'Chief Executive Officer',
      bio: 'Visionary leader with 15+ years driving digital transformation across global enterprises.',
    },
    {
      name: 'Priya Sharma',
      role: 'Chief Technology Officer',
      bio: 'Technology innovator specializing in AI/ML and cloud architecture solutions.',
    },
    {
      name: 'Michael Chen',
      role: 'VP of Engineering',
      bio: 'Engineering excellence advocate with expertise in building high-performance teams.',
    },
    {
      name: 'Sarah Williams',
      role: 'Head of Design',
      bio: 'Award-winning designer creating intuitive experiences that users love.',
    },
  ];

  const values = [
    {
      icon: Target,
      title: 'Innovation First',
      description: 'We constantly push boundaries to deliver cutting-edge solutions that create competitive advantages.',
    },
    {
      icon: Users,
      title: 'Client Success',
      description: 'Our success is measured by the transformative impact we create for our clients.',
    },
    {
      icon: Heart,
      title: 'Quality Excellence',
      description: 'We maintain the highest standards in everything we do, from code to customer service.',
    },
    {
      icon: Eye,
      title: 'Transparency',
      description: 'We build trust through open communication and honest collaboration.',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              About Us
            </span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Building the future of technology, one innovation at a time
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <Card className="!bg-gradient-to-br from-blue-900/20 to-cyan-900/20">
            <h2 className="text-3xl font-bold text-white mb-4">Our Story</h2>
            <div className="text-gray-300 leading-relaxed space-y-4">
              <p>
                Founded in 2015, Code Techniques emerged from a simple yet powerful vision: to democratize
                access to world-class technology solutions. What started as a small team of passionate
                engineers in Hyderabad has grown into a global technology powerhouse serving clients across
                40+ countries.
              </p>
              <p>
                Over the past decade, we've delivered 280+ transformative projects, from AI-powered diagnostics
                platforms to core banking system overhauls. Our success is built on a foundation of technical
                excellence, unwavering client focus, and a culture of continuous innovation.
              </p>
              <p>
                Today, we're proud to be at the forefront of digital transformation, helping businesses of
                all sizes harness the power of emerging technologies to achieve their most ambitious goals.
              </p>
            </div>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2 className="text-3xl font-bold text-white text-center mb-12">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="text-center h-full">
                  <div className="bg-gradient-to-br from-blue-500/20 to-cyan-500/20 w-16 h-16 rounded-lg flex items-center justify-center mb-4 mx-auto">
                    <value.icon className="w-8 h-8 text-blue-400" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{value.title}</h3>
                  <p className="text-gray-400 text-sm">{value.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2 className="text-3xl font-bold text-white text-center mb-12">Global Presence</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {offices.map((office, index) => (
              <motion.div
                key={office.city}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="text-center">
                  <MapPin className="w-8 h-8 text-blue-400 mb-3 mx-auto" />
                  <h3 className="text-xl font-bold text-white mb-1">{office.city}</h3>
                  <p className="text-gray-400 text-sm mb-2">{office.country}</p>
                  <span className="inline-block px-3 py-1 bg-blue-500/20 text-blue-400 text-xs rounded-full">
                    {office.type}
                  </span>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold text-white text-center mb-12">Leadership Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="text-center h-full">
                  <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full mb-4 mx-auto flex items-center justify-center">
                    <span className="text-3xl font-bold text-white">
                      {member.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-1">{member.name}</h3>
                  <p className="text-blue-400 text-sm mb-3">{member.role}</p>
                  <p className="text-gray-400 text-sm">{member.bio}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};
