import React from 'react';
import { Zap, Brain, Network, Shield, ArrowRight } from 'lucide-react';

// Props:
// - canvasRef: React.RefObject<HTMLCanvasElement>
// - mousePosition: { x: number; y: number }
// - isLoaded: boolean
// - typedText: string
const Hero = React.memo(function Hero({ canvasRef, mousePosition, isLoaded, typedText }) {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">
      {/* Sophisticated gradient background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
      </div>

      {/* Neural network canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 opacity-30" />

      {/* Animated gradient orbs */}
      <div className="absolute inset-0">
        <div
          className="absolute top-1/4 right-1/4 w-96 h-96 bg-blue-500 rounded-full filter blur-[128px] opacity-20 animate-pulse"
          style={{ transform: `translate(${mousePosition.x}px, ${mousePosition.y}px)` }}
        />
        <div
          className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-purple-500 rounded-full filter blur-[128px] opacity-20 animate-pulse"
          style={{ animationDelay: '1s', transform: `translate(${-mousePosition.x}px, ${-mousePosition.y}px)` }}
        />
      </div>

      {/* Geometric patterns */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-32 h-32 border border-white/20 rotate-45 animate-spin-slow"></div>
        <div
          className="absolute bottom-20 right-20 w-24 h-24 border border-white/20 rotate-12 animate-spin-slow"
          style={{ animationDirection: 'reverse' }}
        ></div>
      </div>

      {/* Main content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-12">
        {/* Premium badge */}
        <div
          className={`inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20 mb-8 transition-all duration-1000 ${
            isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
          }`}
        >
          <Zap className="w-4 h-4 text-blue-400" />
          <span className="text-sm font-medium text-white/90">Enterprise AI Platform</span>
        </div>
        {/* Main heading */}
        <h1
          className={`text-3xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6 transition-all duration-1000 delay-200 ${
            isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <span className="block text-white/90 mb-2">Empowering Tomorrow with</span>
          <span className="block relative h-[1.2em] md:h-[1.2em] lg:h-[1.2em]">
            <span className="absolute inset-0 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-400 to-teal-400 animate-gradient-x whitespace-nowrap">
              {typedText}
            </span>
            <span className="absolute -right-4 top-0 text-blue-400 animate-pulse">|</span>
          </span>
        </h1>

        {/* Enhanced subtext */}
        <p
          className={`text-lg md:text-xl text-gray-300 max-w-[70ch] mx-auto mb-12 leading-snug transition-all duration-1000 delay-300 ${
            isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          } motion-safe:animate-fade-in-up`}
        >
          Transform your enterprise with{' '}
          <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-500 hover:from-blue-300 hover:to-blue-400 transition-all duration-300">
            AI-powered automation
          </span>
          ,{' '}
          <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-cyan-500 hover:from-cyan-300 hover:to-cyan-400 transition-all duration-300">
            intelligent agents
          </span>
          , and{' '}
          <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-teal-500 hover:from-teal-300 hover:to-teal-400 transition-all duration-300">
            next-generation solutions
          </span>{' '}
          designed for the finance and insurance sectors.
        </p>

        {/* Trust indicators */}
        <div
          className={`flex flex-wrap justify-center gap-4 md:gap-6 mb-12 transition-all duration-1000 delay-400 ${
            isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <div className="group relative">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-400/20 to-blue-600/20 rounded-xl blur-xl group-hover:blur-2xl transition-all duration-300 opacity-0 group-hover:opacity-100"></div>
            <div className="relative bg-white/5 backdrop-blur-md border-2 border-white/10 rounded-xl px-4 py-3 hover:bg-white/10 hover:border-white/20 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-blue-500/10 transition-all duration-300">
              <div className="flex items-center gap-2.5">
                <div className="p-1.5 bg-gradient-to-br from-blue-400/20 to-blue-600/20 rounded-lg">
                  <Brain className="w-5 h-5 text-blue-400" />
                </div>
                <span className="text-sm font-medium text-gray-200">Advanced AI Agents</span>
              </div>
            </div>
          </div>

          <div className="group relative">
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/20 to-cyan-600/20 rounded-xl blur-xl group-hover:blur-2xl transition-all duration-300 opacity-0 group-hover:opacity-100"></div>
            <div className="relative bg-white/5 backdrop-blur-md border-2 border-white/10 rounded-xl px-4 py-3 hover:bg-white/10 hover:border-white/20 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-cyan-500/10 transition-all duration-300">
              <div className="flex items-center gap-2.5">
                <div className="p-1.5 bg-gradient-to-br from-cyan-400/20 to-cyan-600/20 rounded-lg">
                  <Network className="w-5 h-5 text-cyan-400" />
                </div>
                <span className="text-sm font-medium text-gray-200">Enterprise Integration</span>
              </div>
            </div>
          </div>

          <div className="group relative">
            <div className="absolute inset-0 bg-gradient-to-r from-teal-400/20 to-teal-600/20 rounded-xl blur-xl group-hover:blur-2xl transition-all duration-300 opacity-0 group-hover:opacity-100"></div>
            <div className="relative bg-white/5 backdrop-blur-md border-2 border-white/10 rounded-xl px-4 py-3 hover:bg-white/10 hover:border-white/20 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-teal-500/10 transition-all duration-300">
              <div className="flex items-center gap-2.5">
                <div className="p-1.5 bg-gradient-to-br from-teal-400/20 to-teal-600/20 rounded-lg">
                  <Shield className="w-5 h-5 text-teal-400" />
                </div>
                <span className="text-sm font-medium text-gray-200">IFRS 17 Certified</span>
              </div>
            </div>
          </div>
        </div>

        {/* CTAs */}
        <div
          className={`flex flex-col sm:flex-row gap-6 justify-center transition-all duration-1000 delay-500 ${
            isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <a href="#what-we-do" className="group relative px-8 py-4 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg font-semibold text-white overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/25">
            <span className="relative z-10 flex items-center justify-center gap-2">
              Explore Services
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-teal-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </a>

          <a href="#contact" className="group px-8 py-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-lg font-semibold text-white hover:bg-white/20 transition-all duration-300 hover:scale-105 hover:border-white/40">
            Get in Touch
          </a>
        </div>
      </div>
    </section>
  );
});

export default Hero;
