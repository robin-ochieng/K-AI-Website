import React, { useState, useEffect, useRef } from 'react';
import Navbar from './Navbar';
import Hero from './Hero';
import Footer from './Footer';
import ScheduleModal from './ScheduleModal';
import SkeletonSection from './SkeletonSection';
import useTypingEffect from '../hooks/useTypingEffect';
import useIntersectionSections from '../hooks/useIntersectionSections';
import useParallaxMouse from '../hooks/useParallaxMouse';
import useCanvasNetwork from '../hooks/useCanvasNetwork';
import LazyWhatWeDo from './LazyWhatWeDo';
import LazyGames from './LazyGames';
import LazyTraining from './LazyTraining';

// Section components are lazy-loaded via wrappers



const KenbrightWebsite = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const visibleSections = useIntersectionSections({ threshold: 0.1, rootMargin: '0px 0px -20% 0px' });
  const mousePosition = useParallaxMouse(20);
  const [isLoaded, setIsLoaded] = useState(false);
  const canvasRef = useRef(null);
  useCanvasNetwork(canvasRef);
  
  // Enhanced typing effect with multiple phrases
  const phrases = ['Intelligent Solutions', 'AI-Powered Automation', 'Enterprise Innovation'];
  const typedText = useTypingEffect(phrases, { typingSpeed: 150, deletingSpeed: 80, holdTime: 3000 });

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

  // Font is loaded via index.html and applied via Tailwind's font-sans class.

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

  <LazyWhatWeDo isVisible={visibleSections.has('what-we-do')} />

  <LazyGames isVisible={visibleSections.has('games')} />

  <LazyTraining isVisible={visibleSections.has('training')} />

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