import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  Play, 
  ArrowRight, 
  Layers, 
  Sparkles, 
  BookOpen, 
  Cpu, 
  GraduationCap, 
  Heart, 
  CheckCircle,
  Quote,
  Clock,
  Compass,
  X
} from 'lucide-react';
import AnimatedCounter from '../components/AnimatedCounter';

gsap.registerPlugin(ScrollTrigger);

export const Home: React.FC = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const heroImageRef = useRef<HTMLImageElement>(null);
  const floatItemsRef = useRef<HTMLDivElement>(null);
  const whySectionRef = useRef<HTMLDivElement>(null);
  const videoSectionRef = useRef<HTMLDivElement>(null);
  const videoCardRef = useRef<HTMLDivElement>(null);
  const statsSectionRef = useRef<HTMLDivElement>(null);
  const testimonialsSectionRef = useRef<HTMLDivElement>(null);
  const testimonialsTrackRef = useRef<HTMLDivElement>(null);

  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);

  // Home Page GSAP Animations
  useEffect(() => {
    // 1. Hero Entrance Reveal
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();
      
      tl.fromTo('.hero-reveal', 
        { y: 30, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 1, ease: 'power4.out', stagger: 0.15 }
      );

      tl.fromTo(heroImageRef.current,
        { scale: 0.95, opacity: 0 },
        { scale: 1, opacity: 1, duration: 1.2, ease: 'power3.out' },
        '-=0.8'
      );

      // Hero mouse parallax for floating elements
      const handleMouseMove = (e: MouseEvent) => {
        const { clientX, clientY } = e;
        const xPos = (clientX - window.innerWidth / 2) / 30;
        const yPos = (clientY - window.innerHeight / 2) / 30;

        if (floatItemsRef.current) {
          gsap.to('.float-item', {
            x: xPos,
            y: yPos,
            duration: 1,
            ease: 'power2.out',
            stagger: 0.05
          });
        }
      };

      window.addEventListener('mousemove', handleMouseMove);

      // 2. Video Card Zoom on Scroll
      gsap.fromTo(videoCardRef.current,
        { scale: 0.9, opacity: 0.8 },
        {
          scale: 1,
          opacity: 1,
          scrollTrigger: {
            trigger: videoSectionRef.current,
            start: 'top 85%',
            end: 'bottom 60%',
            scrub: true,
          }
        }
      );

      // 3. Why Section - Stagger Reveal (using asymmetric grid elements)
      gsap.fromTo('.why-card',
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          stagger: 0.15,
          scrollTrigger: {
            trigger: whySectionRef.current,
            start: 'top 75%',
          }
        }
      );

      // 4. Testimonials track horizontal movement or cards reveal
      gsap.fromTo('.testimonial-card',
        { x: 50, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          stagger: 0.1,
          scrollTrigger: {
            trigger: testimonialsSectionRef.current,
            start: 'top 75%',
          }
        }
      );

    }, heroRef);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <div ref={heroRef} className="relative overflow-hidden bg-[#fcfdfd]">
      
      {/* Background radial soft light gradient */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-100/30 rounded-full blur-3xl -z-10 pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-[600px] h-[600px] bg-orange-100/20 rounded-full blur-3xl -z-10 pointer-events-none" />

      {/* HERO SECTION */}
      <section className="relative pt-10 pb-20 md:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Content Column */}
          <div className="lg:col-span-7 z-10 text-left">
            <span className="hero-reveal inline-flex items-center gap-1.5 text-xs uppercase tracking-widest font-bold px-3 py-1.5 bg-blue-50 text-blue-600 rounded-full mb-6 border border-blue-100/50">
              <Sparkles className="w-3.5 h-3.5 text-brand-orange animate-pulse" /> Hands-On STEM Learning Kits
            </span>
            
            <h1 className="hero-reveal font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.1] mb-6">
              Transforming STEM Learning <br />
              <span className="text-brand-blue">Into Real-World</span> <br />
              <span className="text-brand-orange relative inline-block">
                Innovation.
                <span className="absolute left-0 bottom-1 w-full h-[6px] bg-brand-orange/15 rounded-full" />
              </span>
            </h1>

            <p className="hero-reveal text-lg sm:text-xl font-medium text-slate-700 leading-relaxed mb-4 max-w-2xl">
              Students should not just read science; they should <span className="text-brand-orange font-bold">experience science</span>.
            </p>

            <p className="hero-reveal text-base text-slate-500 leading-relaxed mb-8 max-w-xl">
              Yntra Sparks makes science fun and real for children through hands-on experiments, interactive hardware, and curriculum-aligned kits that inspire curiosity and creativity.
            </p>

            <div className="hero-reveal flex flex-wrap gap-4 items-center mb-8">
              <Link 
                to="/products" 
                className="bg-brand-orange hover:bg-brand-orange-hover text-white text-base font-bold py-3.5 px-8 rounded-xl shadow-lg shadow-brand-orange/20 flex items-center gap-2"
              >
                Explore Our Kits
                <ArrowRight className="w-5 h-5" />
              </Link>
              <button 
                onClick={() => setIsVideoModalOpen(true)}
                className="bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 text-base font-bold py-3.5 px-8 rounded-xl flex items-center gap-2 shadow-sm cursor-pointer"
              >
                <div className="w-6 h-6 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center p-1.5">
                  <Play className="w-3.5 h-3.5 fill-blue-600 ml-0.5" />
                </div>
                Watch How It Works
              </button>
            </div>

            <div className="hero-reveal flex items-center gap-2.5 text-sm font-semibold text-slate-600 border-t border-slate-100 pt-6 max-w-md">
              <span className="w-8 h-8 rounded-full bg-red-50 text-red-500 flex items-center justify-center">
                <Heart className="w-4 h-4 fill-red-500 text-red-500" />
              </span>
              <span>Trusted by Teachers. Loved by Students.</span>
            </div>
          </div>

          {/* Hero Visual Column (Kids Playing + Floating elements) */}
          <div className="lg:col-span-5 relative flex justify-center items-center">
            
            {/* Main Mockup Container */}
            <div className="relative w-full max-w-[460px] aspect-square rounded-[3rem] bg-gradient-to-tr from-orange-50/50 to-blue-50/50 p-4 border border-white shadow-inner flex items-center justify-center">
              
              {/* Backglow panel */}
              <div className="absolute inset-8 bg-blue-50/60 rounded-[2.5rem] blur-2xl -z-10" />

              <img 
                ref={heroImageRef}
                src="/hero-kids.png" 
                alt="Students doing STEM and robotics experiments" 
                className="w-full h-full object-cover rounded-[2.5rem] shadow-xl border border-slate-100 relative z-10"
              />

              {/* FLOATING SVG ELEMENTS (Interactive layer) */}
              <div ref={floatItemsRef} className="absolute inset-0 z-20 pointer-events-none">
                
                {/* 1. Atom Floating (STEM Symbol) */}
                <div className="float-item absolute -top-4 -left-6 bg-white shadow-lg border border-slate-100 rounded-2xl p-3 animate-float-1">
                  <svg className="w-7 h-7 text-indigo-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="3" />
                    <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(30 12 12)" />
                    <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(-30 12 12)" />
                  </svg>
                </div>

                {/* 2. Light Bulb Idea Floating */}
                <div className="float-item absolute -right-6 top-8 bg-white shadow-lg border border-slate-100 rounded-2xl p-3.5 animate-float-2">
                  <svg className="w-8 h-8 text-amber-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .6 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" />
                    <path d="M9 18h6M10 22h4" />
                  </svg>
                </div>

                {/* 3. Paper Plane Floating (Mockup match) */}
                <div className="float-item absolute right-4 -bottom-6 bg-white shadow-lg border border-slate-100 rounded-2xl p-2.5 animate-float-3">
                  <svg className="w-6 h-6 text-emerald-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="m22 2-7 20-4-9-9-4Z" />
                    <path d="M22 2 11 13" />
                  </svg>
                </div>

                {/* 4. Circuit Board CPU Chip Icon */}
                <div className="float-item absolute -left-8 bottom-12 bg-white shadow-lg border border-slate-100 rounded-2xl p-3 animate-float-1">
                  <Cpu className="w-6 h-6 text-brand-orange" />
                </div>
                
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* VIDEO SHOWCASE SECTION */}
      <section ref={videoSectionRef} className="py-20 bg-slate-50 border-y border-slate-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-3xl mx-auto mb-12">
            <span className="text-xs uppercase tracking-widest font-bold px-3 py-1 bg-brand-orange/10 text-brand-orange rounded-full">
              Dynamic Overview
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-slate-900 mt-4 mb-6 leading-tight">
              Watch Sparking Curiosity in Classrooms
            </h2>
            <p className="text-slate-500 text-base leading-relaxed">
              Explore how schools are deploying Yntra Sparks kits to create interactive learning spaces. Watch our 2-minute overview video of kids building solar cells and programming motors.
            </p>
          </div>

          {/* Large Video Card */}
          <div 
            ref={videoCardRef}
            onClick={() => setIsVideoModalOpen(true)}
            className="relative max-w-4xl mx-auto aspect-video rounded-3xl overflow-hidden shadow-2xl border-4 border-white cursor-pointer group bg-slate-900"
          >
            {/* Thumbnail Image */}
            <img 
              src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80" 
              alt="Video thumbnail - kids building STEM projects" 
              className="w-full h-full object-cover opacity-80 group-hover:scale-102 transition-transform duration-700 ease-out"
            />
            
            {/* Overlay Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-brand-blue/80 via-transparent to-transparent" />

            {/* Play Button Indicator */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-20 h-20 bg-white/95 text-brand-orange hover:bg-brand-orange hover:text-white rounded-full flex items-center justify-center shadow-xl group-hover:scale-110 transition-all duration-300">
                <Play className="w-8 h-8 fill-current ml-1" />
              </div>
            </div>

            <div className="absolute bottom-6 left-8 text-left text-white">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-orange bg-white/10 px-2.5 py-1 rounded-md backdrop-blur-md">
                2:14 Minutes
              </span>
              <h4 className="text-lg font-bold mt-2">Yntra Sparks: Experiencing Science in Action</h4>
            </div>
          </div>
        </div>
      </section>

      {/* WHY YNTRA SPARKS (Asymmetric Premium Grid) */}
      <section ref={whySectionRef} className="py-20 md:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-xs uppercase tracking-widest font-bold px-3 py-1 bg-blue-50 text-blue-600 rounded-full">
            Our Philosophy
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-slate-900 mt-4 mb-6 leading-tight">
            Why Educators Choose Yntra Sparks
          </h2>
          <p className="text-slate-500 text-base leading-relaxed">
            We bridge the gap between dry textbook theory and dynamic physical experiments. Our solutions are built to make concepts instantly understandable.
          </p>
        </div>

        {/* Asymmetric visual grid - varying card layouts */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">
          
          {/* Card 1: Hands-on Learning (Large feature box, 7/12 cols) */}
          <div className="why-card md:col-span-7 bg-gradient-to-br from-blue-50/70 to-indigo-50/30 rounded-3xl p-8 md:p-10 border border-slate-100 flex flex-col justify-between relative overflow-hidden group shadow-sm">
            <div className="absolute top-0 right-0 w-48 h-48 bg-blue-100/40 rounded-full blur-2xl -z-10 pointer-events-none" />
            <div>
              <div className="w-12 h-12 rounded-2xl bg-white text-blue-600 flex items-center justify-center shadow-md mb-8">
                <Layers className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-display font-extrabold text-slate-900 mb-4">Hands-on Learning</h3>
              <p className="text-slate-500 leading-relaxed text-sm md:text-base max-w-md">
                Tactile manipulation triggers better memory consolidation. Every kit is designed with physical components (mirrors, wires, sensors) that kids touch, build, and debug, ensuring deep conceptual clarity.
              </p>
            </div>
            <div className="mt-8 flex items-center gap-2 text-sm font-bold text-blue-600 group-hover:gap-3 transition-all">
              <span>See how science comes alive</span>
              <ArrowRight className="w-4 h-4" />
            </div>
          </div>

          {/* Card 2: Future-Ready Skills (Horizontal/Vertical hybrid box, 5/12 cols) */}
          <div className="why-card md:col-span-5 bg-gradient-to-br from-orange-50/70 to-red-50/30 rounded-3xl p-8 border border-slate-100 flex flex-col justify-between shadow-sm">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-white text-brand-orange flex items-center justify-center shadow-md mb-8">
                <Cpu className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-display font-extrabold text-slate-900 mb-4">Future-Ready Skills</h3>
              <p className="text-slate-500 leading-relaxed text-sm">
                We equip students with high-value technical abilities like algorithmic thinking, signal wiring, and sensory logic calibration. Perfect setup for future engineers.
              </p>
            </div>
            <div className="mt-8 grid grid-cols-2 gap-4 border-t border-orange-100 pt-6">
              <div>
                <span className="block text-2xl font-extrabold text-brand-orange font-display">85%</span>
                <span className="text-[11px] font-semibold uppercase text-slate-400">Retention Boost</span>
              </div>
              <div>
                <span className="block text-2xl font-extrabold text-brand-orange font-display">STEM</span>
                <span className="text-[11px] font-semibold uppercase text-slate-400">Career Readiness</span>
              </div>
            </div>
          </div>

          {/* Card 3: Curriculum Alignment (Compact Box, 5/12 cols) */}
          <div className="why-card md:col-span-5 bg-slate-50 rounded-3xl p-8 border border-slate-100 flex flex-col justify-between shadow-sm relative overflow-hidden">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-white text-emerald-500 flex items-center justify-center shadow-md mb-8">
                <BookOpen className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-display font-bold text-slate-900 mb-3">Curriculum Alignment</h3>
              <p className="text-slate-500 leading-relaxed text-sm">
                Kits mapping to school standards (including light rays, solar currents, electromagnetism). Teachers can seamlessly insert them into lesson structures.
              </p>
            </div>
            <div className="mt-8 flex items-center gap-2 text-xs font-semibold text-slate-400">
              <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>Aligned with standard school science boards</span>
            </div>
          </div>

          {/* Card 4: Interactive Experiences (Medium feature box, 7/12 cols) */}
          <div className="why-card md:col-span-7 bg-white rounded-3xl p-8 md:p-10 border border-slate-200/60 shadow-sm flex flex-col justify-between group">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-blue-50 text-indigo-600 flex items-center justify-center shadow-sm mb-8 border border-blue-100">
                <GraduationCap className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-display font-extrabold text-slate-900 mb-4">Interactive STEM Experiences</h3>
              <p className="text-slate-500 leading-relaxed text-sm md:text-base">
                Learning doesn't end with assembly. Our interactive exercises, online coding templates, and experimental test sheets inspire students to extend kits to design their own physical inventions.
              </p>
            </div>
            <div className="mt-8 flex items-center gap-4 border-t border-slate-100 pt-6">
              <div className="flex -space-x-3">
                <img className="w-8 h-8 rounded-full border-2 border-white object-cover" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80" alt="Student" />
                <img className="w-8 h-8 rounded-full border-2 border-white object-cover" src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=100&q=80" alt="Student" />
                <img className="w-8 h-8 rounded-full border-2 border-white object-cover" src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80" alt="Student" />
              </div>
              <span className="text-xs font-semibold text-slate-500">Over 50k+ students coding and experimenting daily</span>
            </div>
          </div>

        </div>
      </section>

      {/* STATISTICS SECTION (Animated Counters) */}
      <section ref={statsSectionRef} className="py-16 bg-brand-blue text-white relative overflow-hidden">
        {/* Subtle wire background decoration */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-brand-orange/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 text-center">
            
            {/* Stat 1 */}
            <div className="flex flex-col items-center">
              <span className="text-3xl sm:text-5xl font-extrabold text-brand-orange font-display mb-2">
                <AnimatedCounter end={50000} suffix="+" />
              </span>
              <span className="text-xs sm:text-sm font-semibold text-slate-400 uppercase tracking-widest">
                Students Reached
              </span>
            </div>

            {/* Stat 2 */}
            <div className="flex flex-col items-center">
              <span className="text-3xl sm:text-5xl font-extrabold text-brand-orange font-display mb-2">
                <AnimatedCounter end={250} suffix="+" />
              </span>
              <span className="text-xs sm:text-sm font-semibold text-slate-400 uppercase tracking-widest">
                Schools Partnered
              </span>
            </div>

            {/* Stat 3 */}
            <div className="flex flex-col items-center">
              <span className="text-3xl sm:text-5xl font-extrabold text-brand-orange font-display mb-2">
                <AnimatedCounter end={1200} suffix="+" />
              </span>
              <span className="text-xs sm:text-sm font-semibold text-slate-400 uppercase tracking-widest">
                Workshops Held
              </span>
            </div>

            {/* Stat 4 */}
            <div className="flex flex-col items-center">
              <span className="text-3xl sm:text-5xl font-extrabold text-brand-orange font-display mb-2">
                <AnimatedCounter end={15000} suffix="+" />
              </span>
              <span className="text-xs sm:text-sm font-semibold text-slate-400 uppercase tracking-widest">
                STEM Kits Shipped
              </span>
            </div>

          </div>
        </div>
      </section>

      {/* TESTIMONIALS SECTION (Horizontal Scrolling Carousel) */}
      <section ref={testimonialsSectionRef} className="py-20 md:py-28 bg-[#f8fafc] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl text-left">
              <span className="text-xs uppercase tracking-widest font-bold px-3 py-1 bg-blue-50 text-blue-600 rounded-full">
                Real Feedback
              </span>
              <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-slate-900 mt-4 leading-tight">
                Trusted by the STEM Community
              </h2>
            </div>
            
            {/* Scroll indicators helper */}
            <div className="flex items-center gap-2 text-slate-400 text-sm font-semibold shrink-0">
              <Clock className="w-4 h-4 text-brand-orange" />
              <span>Swipe horizontally to view more testimonials</span>
            </div>
          </div>

          {/* Scrolling Track */}
          <div 
            ref={testimonialsTrackRef}
            className="testimonials-track mt-10"
          >
            
            {/* Card 1: Principal */}
            <div className="testimonial-card testimonial-card-snap bg-white border border-slate-200/50 p-8 rounded-3xl shadow-sm flex flex-col justify-between group hover:border-brand-orange/20 transition-all">
              <div>
                <div className="flex items-center gap-1 text-amber-500 mb-6">
                  <Quote className="w-8 h-8 text-brand-orange/15 fill-current" />
                </div>
                <p className="text-slate-600 text-sm md:text-base leading-relaxed mb-8 italic">
                  "Integrating Yntra Sparks into our curriculum transformed how science is perceived here. We saw a 38% increase in middle school science scores and students actively request robotics workshops."
                </p>
              </div>
              <div className="flex items-center gap-4 border-t border-slate-100 pt-6">
                <img 
                  src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=120&q=80" 
                  alt="Dr. Arthur Vance" 
                  className="w-12 h-12 rounded-full object-cover border-2 border-slate-50"
                />
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">Dr. Arthur Vance</h4>
                  <p className="text-xs text-brand-orange font-semibold">School Principal, Crestview Academy</p>
                </div>
              </div>
            </div>

            {/* Card 2: Teacher */}
            <div className="testimonial-card testimonial-card-snap bg-white border border-slate-200/50 p-8 rounded-3xl shadow-sm flex flex-col justify-between group hover:border-brand-orange/20 transition-all">
              <div>
                <div className="flex items-center gap-1 text-amber-500 mb-6">
                  <Quote className="w-8 h-8 text-brand-orange/15 fill-current" />
                </div>
                <p className="text-slate-600 text-sm md:text-base leading-relaxed mb-8 italic">
                  "The Multiple Reflection Kit maps perfectly to our optics chapters. My grade 7 students understood Snell's law in just one workshop instead of three whiteboard lectures. It's an indispensable classroom asset."
                </p>
              </div>
              <div className="flex items-center gap-4 border-t border-slate-100 pt-6">
                <img 
                  src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=120&q=80" 
                  alt="Mrs. Sarah Jenkins" 
                  className="w-12 h-12 rounded-full object-cover border-2 border-slate-50"
                />
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">Mrs. Sarah Jenkins</h4>
                  <p className="text-xs text-brand-orange font-semibold">Science Educator, Lincoln Middle School</p>
                </div>
              </div>
            </div>

            {/* Card 3: Student */}
            <div className="testimonial-card testimonial-card-snap bg-white border border-slate-200/50 p-8 rounded-3xl shadow-sm flex flex-col justify-between group hover:border-brand-orange/20 transition-all">
              <div>
                <div className="flex items-center gap-1 text-amber-500 mb-6">
                  <Quote className="w-8 h-8 text-brand-orange/15 fill-current" />
                </div>
                <p className="text-slate-600 text-sm md:text-base leading-relaxed mb-8 italic">
                  "I constructed the autonomous Line Follower Robot. Adjusting sensor triggers to keep the car on the track was so fun. It made coding microcontrollers feel like actual magic!"
                </p>
              </div>
              <div className="flex items-center gap-4 border-t border-slate-100 pt-6">
                <img 
                  src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=120&q=80" 
                  alt="Rahul M." 
                  className="w-12 h-12 rounded-full object-cover border-2 border-slate-50"
                />
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">Rahul M.</h4>
                  <p className="text-xs text-brand-orange font-semibold">Student, Grade 8</p>
                </div>
              </div>
            </div>

            {/* Card 4: Parent */}
            <div className="testimonial-card testimonial-card-snap bg-white border border-slate-200/50 p-8 rounded-3xl shadow-sm flex flex-col justify-between group hover:border-brand-orange/20 transition-all">
              <div>
                <div className="flex items-center gap-1 text-amber-500 mb-6">
                  <Quote className="w-8 h-8 text-brand-orange/15 fill-current" />
                </div>
                <p className="text-slate-600 text-sm md:text-base leading-relaxed mb-8 italic">
                  "My daughter was never keen on physics, but after constructing the Solar Energy kit, she won second place at the local Science Fair. These kits are educational, robust, and spark genuine interest."
                </p>
              </div>
              <div className="flex items-center gap-4 border-t border-slate-100 pt-6">
                <img 
                  src="https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=120&q=80" 
                  alt="Elisa H." 
                  className="w-12 h-12 rounded-full object-cover border-2 border-slate-50"
                />
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">Elisa H.</h4>
                  <p className="text-xs text-brand-orange font-semibold">Parent of Grade 6 Student</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
        <div className="bg-gradient-to-br from-blue-550 to-brand-blue rounded-[3rem] text-white p-10 md:p-16 relative overflow-hidden shadow-xl border border-slate-800">
          
          {/* Animated glow */}
          <div className="absolute -bottom-48 -right-48 w-[500px] h-[500px] bg-brand-orange/25 rounded-full blur-[100px] pointer-events-none" />
          
          <div className="max-w-3xl mx-auto relative z-10">
            <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest font-bold px-3 py-1 bg-white/10 text-brand-orange rounded-full mb-6">
              <Compass className="w-4 h-4 text-brand-orange animate-spin" /> Next Generation STEM
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold mb-6 leading-tight text-white">
              Ready to Spark Curiosity in Your Classroom?
            </h2>
            <p className="text-slate-300 text-base md:text-lg mb-8 leading-relaxed max-w-2xl mx-auto">
              Equip your school lab or home workspace with our premium STEM and robotics components. Get in touch to schedule a free virtual demo or receive our catalog.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link 
                to="/contact" 
                className="w-full sm:w-auto bg-brand-orange hover:bg-brand-orange-hover text-white text-base font-bold py-4 px-8 rounded-xl shadow-lg shadow-brand-orange/15 flex items-center justify-center gap-2"
              >
                Book a Free Demo
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link 
                to="/products" 
                className="w-full sm:w-auto bg-white/10 hover:bg-white/15 text-white border border-white/20 text-base font-bold py-4 px-8 rounded-xl flex items-center justify-center gap-2"
              >
                Browse Kits Catalog
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* VIDEO LIGHTBOX OVERLAY */}
      {isVideoModalOpen && (
        <div className="fixed inset-0 bg-brand-blue/90 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="relative w-full max-w-4xl bg-black rounded-2xl overflow-hidden shadow-2xl border border-white/10 aspect-video">
            <button 
              onClick={() => setIsVideoModalOpen(false)}
              className="absolute top-4 right-4 bg-white/15 hover:bg-white/25 text-white rounded-full p-2 z-10"
              aria-label="Close video"
            >
              <X className="w-5 h-5" />
            </button>
            <iframe 
              className="w-full h-full"
              src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1" 
              title="Yntra Sparks STEM Demo Video" 
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
              allowFullScreen
            />
          </div>
        </div>
      )}

    </div>
  );
};
export default Home;
