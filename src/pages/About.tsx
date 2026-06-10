import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Compass, Eye, Heart, Milestone } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface TeamMember {
  name: string;
  role: string;
  bio: string;
  image: string;
}

export const About: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);

  const teamMembers: TeamMember[] = [
    {
      name: 'Dr. Vivek Sharma',
      role: 'Founder & CEO',
      bio: 'Ph.D. in Mechanical Design & Education Specialist. Passionate about reforming elementary physics instruction.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80'
    },
    {
      name: 'Anjana Sen',
      role: 'Chief Product Architect',
      bio: 'Industrial designer formerly at leading consumer hardware firms. Expert in kid-safe structural product design.',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80'
    },
    {
      name: 'Vikram Mehra',
      role: 'Lead Robotics Educator',
      bio: 'Embedded software engineer. Designs our microcontroller courses, line follower arrays, and IoT cloud platforms.',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80'
    }
  ];

  const milestones = [
    {
      year: '2023',
      title: 'The Spark',
      desc: 'Yntra Sparks was founded in a small lab with one clear mission: make physics lessons tangible. We hand-assembled our first multiple-reflection kits for local workshops.'
    },
    {
      year: '2024',
      title: 'School Partnerships',
      desc: 'Expanded into 25 public school science labs. Shipped over 2,000 birchwood STEM optical units and ran teacher training programs.'
    },
    {
      year: '2025',
      title: 'The Robotics Evolution',
      desc: 'Launched our integrated microcontrollers and sensor kits (Arduino arrays, Obstacle avoiders). Empowered middle schools with coding tracks.'
    },
    {
      year: '2026',
      title: 'Global Footprint',
      desc: 'Today, Yntra Sparks reaches 50,000+ students across states, introducing edge computing, solar telemetry, and cloud IoT hubs directly into classrooms.'
    }
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Timeline items scroll triggers
      gsap.fromTo('.timeline-item',
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          stagger: 0.2,
          scrollTrigger: {
            trigger: timelineRef.current,
            start: 'top 80%',
          }
        }
      );

      // Core values cards reveals
      gsap.fromTo('.value-card',
        { scale: 0.9, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.6,
          ease: 'back.out(1.5)',
          stagger: 0.1,
          scrollTrigger: {
            trigger: '.values-section',
            start: 'top 85%',
          }
        }
      );

      // Team cards stagger reveals
      gsap.fromTo('.team-card',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          stagger: 0.15,
          scrollTrigger: {
            trigger: '.team-section',
            start: 'top 80%',
          }
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="py-12 md:py-20 bg-[#fcfdfd] overflow-hidden">
      
      {/* 1. HERO STORY SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="text-left">
            <span className="text-xs uppercase tracking-widest font-bold px-3 py-1 bg-brand-orange/10 text-brand-orange rounded-full">
              Our Journey
            </span>
            <h1 className="text-3xl sm:text-5xl font-display font-extrabold text-slate-900 mt-4 mb-6 leading-tight">
              Re-engineering How the Next Generation Learns
            </h1>
            <p className="text-slate-600 text-sm md:text-base leading-relaxed mb-6">
              Yntra Sparks was born out of a simple observation: students memorize formulas for reflections, currents, and circuits without ever seeing how they behave in real life. 
            </p>
            <p className="text-slate-500 text-sm leading-relaxed">
              We set out to create robust, school-aligned hardware kits combined with rich step-by-step experiment curriculum manuals. Today, our kits are an active staple in classrooms, fostering tactile discovery, design thinking, and computational engineering skills.
            </p>
          </div>
          <div className="relative">
            <div className="absolute inset-0 bg-blue-100/40 rounded-3xl blur-2xl -z-10" />
            <img 
              src="https://images.unsplash.com/photo-1507668077129-56e32842fceb?auto=format&fit=crop&w=800&q=80" 
              alt="Hands-on learning session" 
              className="w-full aspect-4/3 object-cover rounded-3xl shadow-xl border border-slate-100"
            />
          </div>
        </div>
      </section>

      {/* 2. MISSION & VISION & VALUES */}
      <section className="values-section bg-slate-50 border-y border-slate-200/50 py-20 mb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-900">Core Foundations</h2>
            <p className="text-slate-400 text-sm mt-2">The principles that guide Yntra Sparks everyday.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Mission Card */}
            <div className="value-card bg-white p-8 rounded-3xl border border-slate-200/60 shadow-sm flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-orange-50 text-brand-orange flex items-center justify-center mb-6">
                  <Compass className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-3">Our Mission</h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  To democratize premium, hands-on STEM education. We make physical hardware assembly and coding accessible, exciting, and integrated with core school studies.
                </p>
              </div>
            </div>

            {/* Vision Card */}
            <div className="value-card bg-white p-8 rounded-3xl border border-slate-200/60 shadow-sm flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mb-6">
                  <Eye className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-3">Our Vision</h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  To cultivate a generation of active builders, developers, and thinkers who can conceptualize physical algorithms and harness green energy to solve actual global challenges.
                </p>
              </div>
            </div>

            {/* Core Values Card */}
            <div className="value-card bg-white p-8 rounded-3xl border border-slate-200/60 shadow-sm flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-650 flex items-center justify-center mb-6">
                  <Heart className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-3">Student Engagement</h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  We design every gear ratio, mirror slide, and resistor circuit board to prioritize user intuition, encouraging children to repeat, debug, and learn through feedback.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. VERTICAL TIMELINE SECTION */}
      <section ref={timelineRef} className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="text-center mb-16">
          <span className="text-xs uppercase tracking-widest font-bold px-3 py-1 bg-blue-50 text-blue-600 rounded-full flex items-center gap-1.5 w-max mx-auto">
            <Milestone className="w-4 h-4 text-brand-orange" /> Milestones
          </span>
          <h2 className="text-2xl sm:text-4xl font-display font-extrabold text-slate-900 mt-4">Growth Timeline</h2>
        </div>

        <div className="relative border-l-2 border-slate-200 ml-4 md:ml-32 py-4">
          {milestones.map((milestone, idx) => (
            <div key={idx} className="timeline-item relative pl-8 md:pl-10 pb-12 last:pb-0">
              
              {/* Year indicator box for large screens */}
              <div className="absolute -left-[5.5rem] md:-left-[10.5rem] top-0 hidden md:block w-24 text-right">
                <span className="font-display font-extrabold text-2xl text-brand-orange">{milestone.year}</span>
              </div>

              {/* Dotted node marker */}
              <div className="absolute -left-1.5 top-2.5 w-3.5 h-3.5 rounded-full bg-brand-orange border-4 border-white shadow-sm ring-2 ring-brand-orange/20" />

              {/* Milestone Box */}
              <div className="bg-white border border-slate-200/60 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow text-left">
                {/* Year indicator inside for mobile view */}
                <span className="md:hidden text-brand-orange font-bold text-sm block mb-1">{milestone.year}</span>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{milestone.title}</h3>
                <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">{milestone.desc}</p>
              </div>

            </div>
          ))}
        </div>
      </section>

      {/* 4. TEAM MEMBERS */}
      <section className="team-section py-20 bg-slate-50 border-t border-slate-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="max-w-3xl mx-auto text-center mb-16">
            <span className="text-xs uppercase tracking-widest font-bold px-3 py-1 bg-brand-orange/10 text-brand-orange rounded-full">
              Educators & Designers
            </span>
            <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-slate-900 mt-4">
              Meet the Spark Team
            </h2>
            <p className="text-slate-400 text-sm mt-2">
              The engineers, designers, and educators who bring Yntra Sparks to life.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {teamMembers.map((member, idx) => (
              <div 
                key={idx} 
                className="team-card bg-white rounded-3xl border border-slate-200/50 overflow-hidden shadow-sm group hover:shadow-lg transition-shadow"
              >
                <div className="aspect-square bg-slate-100 overflow-hidden relative">
                  <img 
                    src={member.image} 
                    alt={member.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                </div>
                <div className="p-6 text-left">
                  <h3 className="font-display font-bold text-slate-900 text-lg">{member.name}</h3>
                  <span className="text-xs font-semibold text-brand-orange uppercase tracking-wider block mb-3">{member.role}</span>
                  <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

    </div>
  );
};
export default About;
