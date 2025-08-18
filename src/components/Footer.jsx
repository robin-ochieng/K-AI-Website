import React from 'react';
import { Mail, Phone, MapPin, Linkedin, Twitter, Facebook } from 'lucide-react';

const Footer = React.memo(function Footer() {
  return (
    <footer id="contact" className="bg-slate-950 text-white py-16 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-2xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">Kenbright AI</h3>
            <p className="text-gray-400 mb-6">Empowering businesses with intelligent solutions and innovative technology for a smarter tomorrow.</p>
            <div className="flex gap-4">
              <a href="#" className="p-2 bg-slate-800/50 backdrop-blur-sm rounded-lg hover:bg-gradient-to-r hover:from-blue-500 hover:to-cyan-500 transition-all duration-300 border border-slate-700 hover:border-transparent transform hover:scale-110 hover:-translate-y-1 hover:shadow-lg hover:shadow-blue-500/25">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 bg-slate-800/50 backdrop-blur-sm rounded-lg hover:bg-gradient-to-r hover:from-blue-500 hover:to-cyan-500 transition-all duration-300 border border-slate-700 hover:border-transparent transform hover:scale-110 hover:-translate-y-1 hover:shadow-lg hover:shadow-blue-500/25">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 bg-slate-800/50 backdrop-blur-sm rounded-lg hover:bg-gradient-to-r hover:from-blue-500 hover:to-cyan-500 transition-all duration-300 border border-slate-700 hover:border-transparent transform hover:scale-110 hover:-translate-y-1 hover:shadow-lg hover:shadow-blue-500/25">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-gray-400 hover:text-blue-400 transition-all duration-200 hover:translate-x-1 inline-block">Privacy Policy</a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-blue-400 transition-all duration-200 hover:translate-x-1 inline-block">Terms & Conditions</a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-blue-400 transition-all duration-200 hover:translate-x-1 inline-block">Cookie Policy</a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-blue-400 transition-all duration-200 hover:translate-x-1 inline-block">Sitemap</a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Us</h4>
            <div className="space-y-3">
              <div className="flex items-center gap-3 p-2 rounded-lg bg-slate-800/30 backdrop-blur-sm">
                <Mail className="w-5 h-5 text-blue-400" />
                <span className="text-gray-400">info@kenbright.africa</span>
              </div>
              <div className="flex items-center gap-3 p-2 rounded-lg bg-slate-800/30 backdrop-blur-sm">
                <Phone className="w-5 h-5 text-cyan-400" />
                <span className="text-gray-400">+254 709 783 000</span>
              </div>
              <div className="flex items-center gap-3 p-2 rounded-lg bg-slate-800/30 backdrop-blur-sm">
                <MapPin className="w-5 h-5 text-teal-400" />
                <span className="text-gray-400">26th floor, Prism Towers, Nairobi</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-12 pt-8 text-center">
          <p className="text-gray-400">© 2024 Kenbright AI. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
});

export default Footer;
