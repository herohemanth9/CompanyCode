import { Link } from 'react-router-dom';
import { Code2, Mail, MapPin, Phone, Linkedin, Twitter, Github } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-gray-900 border-t border-white/10 pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div>
            <Link to="/" className="flex items-center space-x-2 mb-4">
              <Code2 className="w-8 h-8 text-blue-500" />
              <span className="text-xl font-bold bg-gradient-to-r from-blue-500 to-cyan-500 bg-clip-text text-transparent">
                Code Techniques
              </span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
              Empowering businesses with cutting-edge technology solutions since 2015.
            </p>
            <div className="flex space-x-4 mt-4">
              <a href="#" className="text-gray-400 hover:text-blue-500 transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-500 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-500 transition-colors">
                <Github className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {['Services', 'Products', 'Projects', 'About', 'Careers', 'Contact'].map((item) => (
                <li key={item}>
                  <Link
                    to={`/${item.toLowerCase()}`}
                    className="text-gray-400 hover:text-blue-400 transition-colors duration-200 text-sm font-medium"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-6">Services</h3>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="hover:text-blue-400 transition-colors duration-200 cursor-pointer">Custom Software Development</li>
              <li className="hover:text-blue-400 transition-colors duration-200 cursor-pointer">Web & Mobile Apps</li>
              <li className="hover:text-blue-400 transition-colors duration-200 cursor-pointer">AI & ML Solutions</li>
              <li className="hover:text-blue-400 transition-colors duration-200 cursor-pointer">Cloud & DevOps</li>
              <li className="hover:text-blue-400 transition-colors duration-200 cursor-pointer">UI/UX Design</li>
              <li className="hover:text-blue-400 transition-colors duration-200 cursor-pointer">Cybersecurity</li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-6">Contact</h3>
            <ul className="space-y-4 text-sm text-gray-400">
              <li className="flex items-start space-x-3">
                <Mail className="w-5 h-5 mt-0.5 flex-shrink-0 text-blue-400" />
                <div>
                  <a href="mailto:hello@codetechniques.in" className="hover:text-blue-400 transition-colors duration-200 block">
                    hello@codetechniques.in
                  </a>
                  <a href="mailto:careers@codetechniques.in" className="hover:text-blue-400 transition-colors duration-200 block mt-1">
                    careers@codetechniques.in
                  </a>
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 mt-0.5 flex-shrink-0 text-blue-400" />
                <span>Hyderabad, Bangalore, Pune, Mumbai</span>
              </li>
              <li className="flex items-start space-x-3">
                <Phone className="w-5 h-5 mt-0.5 flex-shrink-0 text-blue-400" />
                <span>+91 9876543210</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-12 text-center text-sm text-gray-400">
          <p>&copy; {new Date().getFullYear()} Code Techniques. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
