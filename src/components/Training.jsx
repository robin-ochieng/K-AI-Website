import React from 'react';
import { ArrowRight, Award, Shield, Globe } from 'lucide-react';
import background from '../assets/whatWeDoBackground1.jpg';

// Props: isVisible: boolean
const Training = React.memo(function Training({ isVisible }) {
  const trainingModules = [
    {
      title: 'IFRS 17 Training Module - NBFIRA',
      description: 'Comprehensive IFRS 17 training designed for regulatory compliance and best practices',
      link: 'https://kenbright-ifrs-17-modules.share.connect.posit.cloud',
      icon: <Award className="w-6 h-6" />,
      color: 'from-blue-500 to-cyan-500',
    },
    {
      title: 'IFRS 17 Training Module - IRA',
      description: 'Advanced insurance regulation training with practical applications and case studies',
      link: 'https://ira-kenbright.shinyapps.io/IFRS17TrainingModules/',
      icon: <Shield className="w-6 h-6" />,
      color: 'from-cyan-500 to-teal-500',
    },
    {
      title: 'Retirement Tool',
      description:
        'Explore our suite of five intelligent financial calculators designed to support smarter planning across retirement, investments, estate, and personal financial goals.',
      link: 'https://kenbright-retirement-tool.share.connect.posit.cloud',
      icon: <Globe className="w-6 h-6" />,
      color: 'from-teal-500 to-green-500',
    },
  ];

  const cardAnimations = ['hover:rotate-y-5', 'hover:-rotate-y-5', 'hover:translate-z-10'];
  const iconAnimations = ['group-hover:rotate-[360deg]', 'group-hover:scale-110 group-hover:-rotate-12', 'group-hover:translate-y-[-4px]'];

  return (
    <section id="training" className="py-20 bg-slate-800/50 backdrop-blur-md relative">
      <div
        className="absolute inset-0 opacity-100"
        style={{ backgroundImage: `url(${background})`, backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat' }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900/80 via-slate-900/90 to-slate-900/80" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">Professional Training Modules</h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">Industry-leading courses designed by experts for enterprise professionals</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {trainingModules.map((module, index) => (
            <div
              key={index}
              className={`group relative bg-slate-900/50 backdrop-blur-sm rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-700 overflow-hidden border border-slate-700 transform hover:scale-105 ${
                isVisible ? 'animate-slide-up opacity-100' : 'opacity-0 translate-y-10'
              } ${cardAnimations[index]}`}
              style={{ animationDelay: `${index * 150}ms`, transformStyle: 'preserve-3d', perspective: '1000px' }}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${module.color} opacity-0 group-hover:opacity-10 transition-all duration-700 transform scale-150 group-hover:scale-100`}></div>

              <div className="absolute inset-0 overflow-hidden opacity-30">
                <div className={`absolute top-10 right-10 w-20 h-20 bg-gradient-to-br ${module.color} rounded-full blur-2xl animate-float-slow`}></div>
                <div className={`absolute bottom-10 left-10 w-16 h-16 bg-gradient-to-br ${module.color} rounded-full blur-2xl animate-float-slow animation-delay-1000`}></div>
              </div>

              <div className="relative z-10 p-8">
                <div className="flex items-center justify-between mb-6">
                  <div className="relative">
                    <div className={`absolute inset-0 bg-gradient-to-br ${module.color} rounded-lg blur-xl opacity-50 group-hover:opacity-80 transition-all duration-700 animate-pulse-slow`}></div>
                    <div className={`relative p-3 bg-gradient-to-br ${module.color} rounded-lg transition-all duration-700 ${iconAnimations[index]}`}>
                      <div className="text-white">{module.icon}</div>
                      <div className="absolute -top-1 -right-1 w-2 h-2 bg-white rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500 animate-ping"></div>
                    </div>
                  </div>

                  <span className="relative text-sm font-semibold text-gray-500 bg-slate-800/80 backdrop-blur-sm px-3 py-1 rounded-full overflow-hidden group-hover:text-gray-300 transition-colors duration-300">
                    <span className="relative z-10">Professional</span>
                    <span className={`absolute inset-0 bg-gradient-to-r ${module.color} opacity-0 group-hover:opacity-20 transition-opacity duration-500`}></span>
                  </span>
                </div>

                <h3 className="text-2xl font-bold text-white mb-3 transition-all duration-300 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-300">{module.title}</h3>
                <p className="text-gray-400 mb-6 transition-all duration-300 group-hover:text-gray-300">{module.description}</p>

                <a href={module.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-semibold transition-all duration-300 group/link hover:gap-4 relative">
                  <span className="relative text-blue-400 group-hover/link:text-cyan-400 transition-colors duration-300">
                    Access Module
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-400 to-cyan-400 group-hover/link:w-full transition-all duration-300"></span>
                  </span>
                  <ArrowRight className="w-5 h-5 text-blue-400 transition-all duration-300 group-hover/link:translate-x-2 group-hover/link:text-cyan-400" />
                </a>
              </div>

              <div className="relative h-2 bg-slate-800 overflow-hidden">
                <div className={`absolute inset-0 bg-gradient-to-r ${module.color} transform origin-left transition-all duration-700`}>
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1500"></div>
                </div>
                <div className={`h-full bg-gradient-to-r ${module.color} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left`}></div>
              </div>

              <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${module.color} opacity-5 transform translate-x-16 -translate-y-16 rotate-45 group-hover:translate-x-12 group-hover:-translate-y-12 group-hover:opacity-10 transition-all duration-700`}></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
});

export default Training;
