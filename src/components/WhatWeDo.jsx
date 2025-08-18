import React, { useMemo } from 'react';
import { Brain, Target, BookOpen, Users, ArrowRight } from 'lucide-react';
import whatWeDoBackground from '../assets/whatWeDoBackground2.jpg';

// Local CountUp used only in this section to preserve behavior
const CountUp = ({ end, duration, delay = 0 }) => {
  const [count, setCount] = React.useState(0);
  const [shouldStart, setShouldStart] = React.useState(false);

  React.useEffect(() => {
    const timer = setTimeout(() => setShouldStart(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);

  React.useEffect(() => {
    if (!shouldStart) return;
    let start = 0;
    const increment = end / (duration * 60);
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 1000 / 60);
    return () => clearInterval(timer);
  }, [end, duration, shouldStart]);

  return <span>{count}</span>;
};

const services = [
  {
    icon: <Brain className="w-8 h-8" />,
    title: 'AI Solutions',
    description: 'Cutting-edge artificial intelligence solutions tailored for your business needs',
    gradient: 'from-blue-500 to-cyan-500',
  },
  {
    icon: <Target className="w-8 h-8" />,
    title: 'Digital Innovation',
    description: 'Transform your business with innovative digital strategies and technologies',
    gradient: 'from-cyan-500 to-teal-500',
  },
  {
    icon: <BookOpen className="w-8 h-8" />,
    title: 'Educational Tools',
    description: 'Interactive learning platforms and training modules for professional development',
    gradient: 'from-teal-500 to-green-500',
  },
  {
    icon: <Users className="w-8 h-8" />,
    title: 'Consulting Services',
    description: 'Expert guidance to navigate complex regulatory and technological landscapes',
    gradient: 'from-indigo-500 to-purple-500',
  },
];

// Props: isVisible: boolean
const WhatWeDo = React.memo(function WhatWeDo({ isVisible }) {
  const visibleClass = isVisible ? 'opacity-100' : 'opacity-0';

  const hoverEffects = useMemo(
    () => ['group-hover:rotate-[360deg]', 'group-hover:scale-125', 'group-hover:-translate-y-2', 'group-hover:rotate-12'],
    []
  );

  return (
    <section id="what-we-do" className="py-20 bg-slate-800/50 backdrop-blur-md relative">
      {/* Background Image */}
      <div
        className="absolute inset-0 opacity-80"
        style={{
          backgroundImage: `url(${whatWeDoBackground})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      />
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900/80 via-slate-900/90 to-slate-900/80" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400 mb-4">
            What We Do
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Delivering excellence through innovative technology and expert knowledge
          </p>
        </div>

        {/* Stats counter */}
        <div className={`grid grid-cols-2 md:grid-cols-4 gap-8 mb-16 ${visibleClass}`}>
          <div className="text-center p-6 bg-slate-900/50 backdrop-blur-sm rounded-lg border border-slate-700 transform transition-all duration-700 hover:scale-105">
            <div className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400 mb-2">
              {isVisible && <CountUp end={15} duration={2} delay={0} />}+
            </div>
            <p className="text-gray-400">Clients Served</p>
          </div>

          <div className="text-center p-6 bg-slate-900/50 backdrop-blur-sm rounded-lg border border-slate-700 transform transition-all duration-700 hover:scale-105">
            <div className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-teal-400 mb-2">
              {isVisible && <CountUp end={50} duration={2} delay={500} />}+
            </div>
            <p className="text-gray-400">AI Solutions</p>
          </div>

          <div className="text-center p-6 bg-slate-900/50 backdrop-blur-sm rounded-lg border border-slate-700 transform transition-all duration-700 hover:scale-105">
            <div className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-green-400 mb-2">
              {isVisible && <CountUp end={98} duration={2} delay={1000} />}%
            </div>
            <p className="text-gray-400">Success Rate</p>
          </div>

          <div className="text-center p-6 bg-slate-900/50 backdrop-blur-sm rounded-lg border border-slate-700 transform transition-all duration-700 hover:scale-105">
            <div className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400 mb-2">
              {isVisible && <CountUp end={24} duration={2} delay={1500} />}/7
            </div>
            <p className="text-gray-400">Support</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className={`group relative bg-slate-900/50 backdrop-blur-sm p-8 rounded-2xl border border-slate-700 hover:border-transparent transition-all duration-700 transform hover:-translate-y-3 hover:shadow-2xl overflow-hidden ${
                isVisible ? 'animate-slide-up opacity-100' : 'opacity-0 translate-y-10'
              }`}
              style={{ animationDelay: `${index * 150}ms` }}
            >
              {/* Animated background */}
              <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-20 transition-all duration-700`}></div>

              <div className="relative z-10">
                <div className="relative mb-6 inline-block">
                  <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} blur-xl opacity-50 group-hover:opacity-80 transition-opacity duration-700`}></div>

                  <div className={`relative w-20 h-20 p-[2px] bg-gradient-to-br ${service.gradient} rounded-2xl group-hover:rounded-3xl transition-all duration-700`}>
                    <div className="w-full h-full bg-slate-900 rounded-2xl group-hover:rounded-3xl flex items-center justify-center">
                      <div
                        className={`${
                          service.gradient.includes('blue')
                            ? 'text-blue-400'
                            : service.gradient.includes('cyan')
                            ? 'text-cyan-400'
                            : service.gradient.includes('teal')
                            ? 'text-teal-400'
                            : 'text-purple-400'
                        } transition-all duration-700 ${hoverEffects[index]}`}
                      >
                        {service.icon}
                      </div>
                    </div>
                  </div>

                  <div className={`absolute -top-1 -right-1 w-3 h-3 bg-gradient-to-br ${service.gradient} rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500`}></div>
                  <div className={`absolute -bottom-1 -left-1 w-2 h-2 bg-gradient-to-br ${service.gradient} rounded-full opacity-0 group-hover:opacity-100 transition-all duration-700`}></div>
                </div>

                <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
                <p className="text-gray-400 group-hover:text-gray-300 transition-colors duration-300">{service.description}</p>

                <div className="mt-4 opacity-0 group-hover:opacity-100 transition-all duration-500">
                  <span
                    className={`inline-flex items-center gap-2 text-sm font-medium ${
                      service.gradient.includes('blue')
                        ? 'text-blue-400'
                        : service.gradient.includes('cyan')
                        ? 'text-cyan-400'
                        : service.gradient.includes('teal')
                        ? 'text-teal-400'
                        : 'text-purple-400'
                    }`}
                  >
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </div>

              <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${service.gradient} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left`}></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
});

export default WhatWeDo;
