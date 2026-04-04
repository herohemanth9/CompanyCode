import { motion } from 'framer-motion';
import { MapPin, Target, Eye, Heart, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Card } from '../components/Card';
import { Button } from '../components/Button';

export const About = () => {
  const offices = [
    { city: 'Hyderabad', country: 'India', type: 'Headquarters', description: 'Main office and R&D center', hiring: true },
    { city: 'Bangalore', country: 'India', type: 'Tech Hub', description: 'Innovation and development center', hiring: true },
    { city: 'Pune', country: 'India', type: 'Operations', description: 'Project management and delivery', hiring: true },
    { city: 'Mumbai', country: 'India', type: 'Business Development', description: 'Sales and partnerships', hiring: false },
  ];

  const team = [
    {
      name: 'Hemanth Reddy',
      role: 'Full Stack Developer',
      bio: 'Expert in React, Node.js, and cloud technologies. Passionate about building scalable systems.',
      skills: ['React', 'Node.js', 'AWS', 'MongoDB'],
    },
    {
      name: 'Raviteja',
      role: 'Backend Engineer',
      bio: 'Specialized in microservices architecture and database optimization. 5+ years experience.',
      skills: ['Python', 'Java', 'PostgreSQL', 'Kubernetes'],
    },
    {
      name: 'Santhosh',
      role: 'Frontend Developer',
      bio: 'Creating beautiful, responsive user interfaces. Expert in modern frontend frameworks.',
      skills: ['React', 'TypeScript', 'Tailwind', 'Next.js'],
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
            <h2 className="text-3xl font-bold text-white mb-4">Our Story & Mission</h2>
            <div className="text-gray-300 leading-relaxed space-y-4">
              <p>
                Founded in 2015, Code Techniques emerged from a simple yet powerful vision: to build scalable,
                intelligent systems that solve real-world problems. What started as a small team of passionate
                engineers in Hyderabad has grown into a trusted technology partner serving clients across
                40+ countries.
              </p>
              <p>
                Over the past decade, we've delivered 280+ transformative projects, from AI-powered job matching
                platforms to real-time financial dashboards handling millions of transactions. Our success is
                built on a foundation of technical excellence, innovative solutions, and a commitment to
                delivering measurable business impact.
              </p>
              <p className="text-blue-300 font-semibold text-lg">
                Our mission is clear: To build scalable, intelligent systems that solve real-world problems.
              </p>
              <p>
                We believe in the power of technology to transform businesses and improve lives, and we're
                dedicated to making that transformation accessible to organizations of all sizes.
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
          <h2 className="text-3xl font-bold text-white text-center mb-12">Our Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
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
                  <p className="text-gray-400 text-sm mb-4">{member.bio}</p>
                  <div className="flex flex-wrap gap-2 justify-center">
                    {member.skills.map((skill, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-1 bg-blue-500/10 text-blue-300 text-xs rounded"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
          <div className="text-center">
            <Link to="/careers">
              <Button variant="primary">Join Our Team</Button>
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold text-white text-center mb-12">Our Locations</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {offices.map((office, index) => (
              <motion.div
                key={office.city}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="text-center h-full">
                  <MapPin className="w-8 h-8 text-blue-400 mb-3 mx-auto" />
                  <h3 className="text-xl font-bold text-white mb-1">{office.city}</h3>
                  <p className="text-gray-400 text-sm mb-2">{office.country}</p>
                  <span className="inline-block px-3 py-1 bg-blue-500/20 text-blue-400 text-xs rounded-full mb-2">
                    {office.type}
                  </span>
                  <p className="text-gray-300 text-sm mt-2">{office.description}</p>
                  {office.hiring && (
                    <span className="inline-block px-3 py-1 bg-green-500/20 text-green-400 text-xs rounded-full mt-2">
                      We're Hiring
                    </span>
                  )}
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};
