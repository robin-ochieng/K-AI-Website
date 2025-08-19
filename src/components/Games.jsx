import React, { useEffect, useRef } from 'react';
import { Gamepad2, ArrowRight } from 'lucide-react';

// Local hook for Games Section Background Animation
const useGamesBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    class GlowingOrb {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.z = Math.random() * 1000;
        this.size = Math.random() * 3 + 1;
        this.baseSize = this.size;
        this.vx = (Math.random() - 0.5) * 0.3;
        this.vy = (Math.random() - 0.5) * 0.3;
        this.vz = (Math.random() - 0.5) * 0.5;
        this.pulseSpeed = Math.random() * 0.02 + 0.01;
        this.pulsePhase = Math.random() * Math.PI * 2;
        this.color = { r: 100 + Math.random() * 100, g: 150 + Math.random() * 105, b: 255 };
      }
      update() {
        this.x += this.vx;
        this.y += this.vy;
        this.z += this.vz;
        if (this.x < -50) this.x = canvas.width + 50;
        if (this.x > canvas.width + 50) this.x = -50;
        if (this.y < -50) this.y = canvas.height + 50;
        if (this.y > canvas.height + 50) this.y = -50;
        if (this.z < 0) this.z = 1000;
        if (this.z > 1000) this.z = 0;
        this.pulsePhase += this.pulseSpeed;
        const scale = 1 + Math.sin(this.pulsePhase) * 0.2;
        this.size = this.baseSize * scale * (1 - this.z / 1000);
      }
      draw() {
        const perspective = 1 - this.z / 1000;
        const opacity = perspective * 0.8;
        const gradient = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.size * 3);
        gradient.addColorStop(0, `rgba(${this.color.r}, ${this.color.g}, ${this.color.b}, ${opacity})`);
        gradient.addColorStop(0.5, `rgba(${this.color.r}, ${this.color.g}, ${this.color.b}, ${opacity * 0.5})`);
        gradient.addColorStop(1, 'rgba(100, 200, 255, 0)');
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size * 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = `rgba(255, 255, 255, ${opacity * 0.9})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size * 0.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    const orbs = [];
    for (let i = 0; i < 30; i++) orbs.push(new GlowingOrb());

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let animationId;
    let running = true;
    const animate = () => {
      if (!running || prefersReduced || document.hidden) {
        animationId = requestAnimationFrame(animate);
        return;
      }
      ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      orbs.sort((a, b) => b.z - a.z);
      orbs.forEach((orb, i) => {
        orbs.forEach((orb2, j) => {
          if (i !== j) {
            const dx = orb.x - orb2.x;
            const dy = orb.y - orb2.y;
            const dz = Math.abs(orb.z - orb2.z);
            const distance = Math.sqrt(dx * dx + dy * dy + dz * dz);
            if (distance < 200) {
              const opacity = (1 - distance / 200) * 0.3 * (1 - orb.z / 1000);
              ctx.strokeStyle = `rgba(100, 200, 255, ${opacity})`;
              ctx.lineWidth = 1;
              ctx.beginPath();
              ctx.moveTo(orb.x, orb.y);
              ctx.lineTo(orb2.x, orb2.y);
              ctx.stroke();
            }
          }
        });
      });
      orbs.forEach((orb) => { orb.update(); orb.draw(); });
      animationId = requestAnimationFrame(animate);
    };

    animate();
  const handleResize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
  const onVisibility = () => { running = !document.hidden; };
  window.addEventListener('resize', handleResize);
  document.addEventListener('visibilitychange', onVisibility);
  return () => { cancelAnimationFrame(animationId); window.removeEventListener('resize', handleResize); document.removeEventListener('visibilitychange', onVisibility); };
  }, []);

  return canvasRef;
};

// Props: isVisible: boolean
const Games = React.memo(function Games({ isVisible }) {
  const bgRef = useGamesBackground();
  return (
  <section id="games" className="py-24 md:py-28 bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 relative overflow-hidden">
      <div className="absolute inset-0 bg-black opacity-40"></div>
      <canvas ref={bgRef} className="absolute inset-0 opacity-60 w-full h-full" style={{ mixBlendMode: 'screen' }} />
      <div className="absolute -top-20 -right-20 w-96 h-96 bg-blue-500 opacity-10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-full h-96 bg-gradient-to-t from-cyan-500/10 to-transparent blur-3xl"></div>

  <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
  <div className="text-center mb-16 md:mb-20 lg:mb-24">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">Interactive Learning Games</h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">Engage with our innovative educational games designed to make learning enjoyable and effective</p>
        </div>

        <div className="max-w-2xl w-full mx-auto flex justify-center px-4 mt-16 md:mt-20 lg:mt-24 z-20">
          <div className={`relative w-full bg-slate-900/80 backdrop-blur-md rounded-2xl shadow-2xl p-8 md:p-10 transform transition-all duration-500 border border-slate-700 overflow-hidden ${isVisible ? 'opacity-100' : 'opacity-0 scale-90'}`}>
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-500 via-cyan-500 to-teal-500 opacity-0 group-hover:opacity-100 blur-sm transition-opacity duration-500 -z-10"></div>
            <div className="absolute top-0 left-0 w-20 h-20 pointer-events-none">
              <div className="absolute top-2 left-2 w-3 h-3 bg-blue-400 rounded-full animate-ping"></div>
              <div className="absolute top-4 left-4 w-2 h-2 bg-cyan-400 rounded-full animate-ping animation-delay-500"></div>
            </div>
            <div className="absolute bottom-0 right-0 w-20 h-20 pointer-events-none">
              <div className="absolute bottom-2 right-2 w-3 h-3 bg-teal-400 rounded-full animate-ping animation-delay-1000"></div>
            </div>

            <div className="relative z-10">
              <div className="flex items-center justify-between mb-6">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg blur-xl opacity-50 animate-pulse"></div>
                  <div className="relative p-3 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg transform transition-all duration-300 hover:rotate-12 hover:scale-110 animate-bounce-slow">
                    <Gamepad2 className="w-8 h-8 text-white animate-wiggle" />
                  </div>
                  <div className="absolute -top-1 -right-1 w-2 h-2 bg-blue-300 rounded-full animate-float-particle"></div>
                  <div className="absolute -bottom-1 -left-1 w-1.5 h-1.5 bg-cyan-300 rounded-full animate-float-particle animation-delay-500"></div>
                </div>

                <div className="relative">
                  <span className="relative bg-green-500/20 text-green-400 px-4 py-1 rounded-full text-sm font-semibold backdrop-blur-sm flex items-center gap-2 animate-pulse-glow">
                    <span className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full h-full bg-green-400 rounded-full blur-xl opacity-40 animate-pulse"></span>
                    <span className="relative">Available Now</span>
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                    </span>
                  </span>
                </div>
              </div>

              <h3 className="text-2xl font-bold text-white mb-3 transition-all duration-300 hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-blue-400 hover:to-cyan-400">IFRS 17 Interactive Game</h3>

              <div className="h-1 bg-slate-700 rounded-full mb-4 overflow-hidden">
                <div className="h-full bg-gradient-to-r from-blue-500 via-cyan-500 to-teal-500 rounded-full animate-progress-bar"></div>
              </div>

              <p className="text-gray-400 mb-6">Master complex IFRS 17 concepts through an engaging, gamified learning experience. Test your knowledge, earn points, and track your progress.</p>

              <div className="relative inline-block">
                <a href="https://ifrs-17-training-game.vercel.app" target="_blank" rel="noopener noreferrer" className="relative inline-flex items-center gap-2 bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 group hover:shadow-lg hover:shadow-blue-500/25 hover:scale-105 overflow-hidden">
                  <span className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></span>
                  <span className="relative">Play Now</span>
                  <ArrowRight className="relative w-5 h-5 group-hover:translate-x-1 transition-transform group-hover:animate-bounce-x" />
                </a>
                <div className="absolute -inset-4 pointer-events-none">
                  <div className="absolute top-1/2 left-0 w-1 h-1 bg-blue-400 rounded-full animate-orbit"></div>
                  <div className="absolute top-1/2 right-0 w-1 h-1 bg-cyan-400 rounded-full animate-orbit animation-delay-500"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
});

export default Games;
