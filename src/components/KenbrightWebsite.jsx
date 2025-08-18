import React, { useState, useEffect, useRef, Suspense } from 'react';
import Navbar from './Navbar';
import Hero from './Hero';
import Footer from './Footer';
import ScheduleModal from './ScheduleModal';

// Lazy-load non-critical sections
const WhatWeDo = React.lazy(() => import('./WhatWeDo'));
const Games = React.lazy(() => import('./Games'));
const Training = React.lazy(() => import('./Training'));



const KenbrightWebsite = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [visibleSections, setVisibleSections] = useState(new Set());
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isLoaded, setIsLoaded] = useState(false);
  const canvasRef = useRef(null);
  
  // Enhanced typing effect with multiple phrases
  const phrases = ['Intelligent Solutions', 'AI-Powered Automation', 'Enterprise Innovation'];
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [typedText, setTypedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  // Schedule Demo Modal State
  const [isScheduleModalOpen, setIsScheduleModalOpen] = useState(false);
  const [currentFormStep, setCurrentFormStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    industry: '',
    date: '',
    time: '',
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone
  });
  const [isFormSubmitted, setIsFormSubmitted] = useState(false);  

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Add intersection observer for animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.target.id) {
            setVisibleSections((prev) => new Set(prev).add(entry.target.id));
          }
        });
      },
      { threshold: 0.1, root: null, rootMargin: '0px 0px -20% 0px' }
    );

    const observeExisting = () => {
      document.querySelectorAll('section[id]').forEach((section) => observer.observe(section));
      // Mark any section already in viewport as visible immediately
      document.querySelectorAll('section[id]').forEach((section) => {
        const rect = section.getBoundingClientRect();
        const inView = rect.top < window.innerHeight * 0.9 && rect.bottom > 0;
        if (inView && section.id) {
          setVisibleSections((prev) => new Set(prev).add(section.id));
        }
      });
    };

    // Observe any sections already in the DOM
    observeExisting();

    // Also observe sections that are added later (e.g., after lazy-loading)
    const mo = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        mutation.addedNodes.forEach((node) => {
          if (node.nodeType === 1) {
            const el = node;
            if (el.matches && el.matches('section[id]')) observer.observe(el);
            if (el.querySelectorAll) {
              el.querySelectorAll('section[id]').forEach((sec) => observer.observe(sec));
            }
          }
        });
      });
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mo.disconnect();
    };
  }, []);

  // Font is loaded via index.html and applied via Tailwind's font-sans class.

  // Advanced typing animation
  useEffect(() => {
    const currentPhrase = phrases[phraseIndex];
    const timeout = setTimeout(() => {
      if (!isDeleting && typedText !== currentPhrase) {
        setTypedText(currentPhrase.slice(0, typedText.length + 1));
      } else if (isDeleting && typedText.length > 1) { // Keep at least 1 character
        setTypedText(typedText.slice(0, -1));
      } else if (!isDeleting && typedText === currentPhrase) {
        setTimeout(() => setIsDeleting(true), 3000);
      } else if (isDeleting && typedText.length <= 1) { // Switch when almost empty
        setIsDeleting(false);
        setPhraseIndex((prev) => (prev + 1) % phrases.length);
        setTypedText(phrases[(phraseIndex + 1) % phrases.length].slice(0, 1)); // Start with first char
      }
    }, isDeleting ? 80 : 150);
    
    return () => clearTimeout(timeout);
  }, [typedText, isDeleting, phraseIndex, phrases]);

  // Neural network animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const particles = [];
    const particleCount = 50;
    
    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.vx = (Math.random() - 0.5) * 0.5;
        this.vy = (Math.random() - 0.5) * 0.5;
        this.radius = Math.random() * 2 + 1;
      }
      
      update() {
        this.x += this.vx;
        this.y += this.vy;
        
        if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
        if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
      }
      
      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(147, 197, 253, 0.5)';
        ctx.fill();
      }
    }
    
    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }
    
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      particles.forEach((particle, i) => {
        particle.update();
        particle.draw();
        
        particles.forEach((particle2, j) => {
          if (i !== j) {
            const dx = particle.x - particle2.x;
            const dy = particle.y - particle2.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance < 150) {
              ctx.beginPath();
              ctx.moveTo(particle.x, particle.y);
              ctx.lineTo(particle2.x, particle2.y);
              ctx.strokeStyle = `rgba(147, 197, 253, ${0.15 * (1 - distance / 150)})`;
              ctx.stroke();
            }
          }
        });
      });
      
      requestAnimationFrame(animate);
    };
    
    animate();
    
    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Mouse parallax
  useEffect(() => {
    const handleMouseMove = (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 20;
      const y = (e.clientY / window.innerHeight - 0.5) * 20;
      setMousePosition({ x, y });
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const navItems = ['Home', 'What We Do', 'Games', 'Training', 'Contact'];

  // Services moved into WhatWeDo component

  return (
    <div className="min-h-screen bg-slate-900">
      {/* Navigation */}
      <Navbar
        navItems={navItems}
        scrolled={scrolled}
        isMenuOpen={isMenuOpen}
        onToggleMenu={() => setIsMenuOpen(!isMenuOpen)}
        onOpenSchedule={() => setIsScheduleModalOpen(true)}
      />

  <Hero canvasRef={canvasRef} mousePosition={mousePosition} isLoaded={isLoaded} typedText={typedText} />

  <Suspense fallback={<section className="py-20" /> }>
    <WhatWeDo isVisible={visibleSections.has('what-we-do')} />
  </Suspense>

  <Suspense fallback={<section className="py-20" /> }>
    <Games isVisible={visibleSections.has('games')} />
  </Suspense>

  <Suspense fallback={<section className="py-20" /> }>
    <Training isVisible={visibleSections.has('training')} />
  </Suspense>

  <Footer />

      <ScheduleModal
        isOpen={isScheduleModalOpen}
        onClose={() => {
          setIsScheduleModalOpen(false);
          setCurrentFormStep(1);
          setIsFormSubmitted(false);
        }}
        currentStep={currentFormStep}
        setCurrentStep={setCurrentFormStep}
        formData={formData}
        setFormData={setFormData}
        isSubmitted={isFormSubmitted}
        setIsSubmitted={setIsFormSubmitted}
      />

    </div>
  );
};

export default KenbrightWebsite;