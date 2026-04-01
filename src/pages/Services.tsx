import { motion } from 'framer-motion';
import { Code, Smartphone, Brain, Cloud, Palette, Shield, ArrowRight } from 'lucide-react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Link } from 'react-router-dom';

export const Services = () => {
  const services = [
    {
      icon: Code,
      title: 'Custom Software Development',
      description: 'Tailored software solutions designed to meet your unique business requirements, built with scalability and performance in mind.',
      features: ['Enterprise Applications', 'API Development', 'System Integration', 'Legacy Modernization'],
    },
    {
      icon: Smartphone,
      title: 'Web & Mobile Apps',
      description: 'Beautiful, responsive applications that deliver exceptional user experiences across all devices and platforms.',
      features: ['Progressive Web Apps', 'Native Mobile Apps', 'Cross-platform Solutions', 'E-commerce Platforms'],
    },
    {
      icon: Brain,
      title: 'AI & ML Solutions',
      description: 'Harness the power of artificial intelligence and machine learning to automate processes and gain valuable insights.',
      features: ['Predictive Analytics', 'Natural Language Processing', 'Computer Vision', 'Recommendation Systems'],
    },
    {
      icon: Cloud,
      title: 'Cloud & DevOps',
      description: 'Streamline your operations with cloud infrastructure and modern DevOps practices for faster, more reliable deployments.',
      features: ['Cloud Migration', 'Infrastructure as Code', 'CI/CD Pipelines', 'Container Orchestration'],
    },
    {
      icon: Palette,
      title: 'UI/UX Design',
      description: 'Create intuitive, engaging user interfaces that delight users and drive conversions through data-driven design.',
      features: ['User Research', 'Wireframing & Prototyping', 'Visual Design', 'Usability Testing'],
    },
    {
      icon: Shield,
      title: 'Cybersecurity',
      description: 'Protect your digital assets with comprehensive security solutions and best practices implementation.',
      features: ['Security Audits', 'Penetration Testing', 'Compliance Management', 'Incident Response'],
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
              Our Services
            </span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Comprehensive technology solutions to transform your business and drive innovation
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="h-full flex flex-col">
                <div className="bg-gradient-to-br from-blue-500/20 to-cyan-500/20 w-16 h-16 rounded-lg flex items-center justify-center mb-4">
                  <service.icon className="w-8 h-8 text-blue-400" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">{service.title}</h3>
                <p className="text-gray-400 mb-6 flex-grow">{service.description}</p>
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature) => (
                    <li key={feature} className="text-gray-300 text-sm flex items-center">
                      <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2"></span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link to="/contact">
                  <Button variant="outline" className="w-full">
                    Learn More
                    <ArrowRight className="inline ml-2 w-4 h-4" />
                  </Button>
                </Link>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-20 text-center bg-gradient-to-r from-blue-900/20 to-cyan-900/20 border border-white/10 rounded-2xl p-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Need a Custom Solution?
          </h2>
          <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
            We specialize in creating tailored solutions that perfectly fit your business needs
          </p>
          <Link to="/contact">
            <Button variant="primary" className="!px-8 !py-4">
              Discuss Your Project
            </Button>
          </Link>
        </motion.div>
      </div>
    </div>
  );
};
