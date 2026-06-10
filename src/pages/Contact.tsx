import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Mail, Phone, MapPin, Send, MessageCircle, CheckCircle2 } from 'lucide-react';

export const Contact: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    role: 'Teacher',
    message: ''
  });

  useEffect(() => {
    // Reveal animation for Contact page contents
    const ctx = gsap.context(() => {
      gsap.fromTo('.reveal-contact-item',
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', stagger: 0.1 }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simulate API request and trigger GSAP checkmark reveal
    gsap.to(formRef.current, {
      opacity: 0,
      y: -20,
      duration: 0.4,
      onComplete: () => {
        setIsSubmitted(true);
        setTimeout(() => {
          gsap.fromTo('.success-check',
            { scale: 0.6, opacity: 0 },
            { scale: 1, opacity: 1, duration: 0.5, ease: 'back.out(2)' }
          );
        }, 100);
      }
    });
  };

  return (
    <div ref={containerRef} className="py-12 md:py-20 bg-[#fcfdfd]" id="contact-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="max-w-3xl text-left mb-16">
          <span className="text-xs uppercase tracking-widest font-bold px-3 py-1 bg-brand-orange/10 text-brand-orange rounded-full">
            Get In Touch
          </span>
          <h1 className="text-3xl sm:text-5xl font-display font-extrabold text-slate-900 mt-4 mb-6 leading-tight">
            Connect With Our STEM Coordinators
          </h1>
          <p className="text-slate-500 text-base leading-relaxed">
            Have questions about kit integration, curriculum alignment, or bulk pricing? Fill out the form or dial our helpline directly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Direct Details Column (5/12) */}
          <div className="reveal-contact-item lg:col-span-5 space-y-6">
            
            {/* Address Card */}
            <div className="bg-slate-50 p-8 rounded-3xl border border-slate-200/50 text-left flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-white border border-slate-200/80 text-brand-orange flex items-center justify-center shrink-0 shadow-sm">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-sm uppercase tracking-wider mb-2">Our Headquarters</h3>
                <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
                  Yntra Sparks Educational Solutions LLC<br />
                  102 Innovation Way, Tech Park<br />
                  Suite 400, Austin, TX 78701
                </p>
              </div>
            </div>

            {/* Email Card */}
            <div className="bg-slate-50 p-8 rounded-3xl border border-slate-200/50 text-left flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-white border border-slate-200/80 text-blue-600 flex items-center justify-center shrink-0 shadow-sm">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-sm uppercase tracking-wider mb-2">Direct Email</h3>
                <p className="text-slate-500 text-xs sm:text-sm mb-1">We typically respond within 12 business hours.</p>
                <a href="mailto:info@yntrasparks.com" className="text-brand-orange font-semibold text-sm hover:underline">
                  info@yntrasparks.com
                </a>
              </div>
            </div>

            {/* Helpline Card */}
            <div className="bg-slate-50 p-8 rounded-3xl border border-slate-200/50 text-left flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-white border border-slate-200/80 text-emerald-500 flex items-center justify-center shrink-0 shadow-sm">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-sm uppercase tracking-wider mb-2">Phone Helpline</h3>
                <p className="text-slate-500 text-xs sm:text-sm mb-1">Mon - Fri, 9:00 AM - 5:00 PM EST</p>
                <a href="tel:+18005557836" className="text-brand-orange font-semibold text-sm hover:underline">
                  +1 (800) 555-STEM
                </a>
              </div>
            </div>

          </div>

          {/* Contact Form Column (7/12) */}
          <div className="reveal-contact-item lg:col-span-7">
            <div className="bg-white rounded-[2rem] border border-slate-200/60 p-8 md:p-10 shadow-sm relative min-h-[500px]">
              
              {!isSubmitted ? (
                <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
                  
                  {/* Title */}
                  <div className="text-left mb-8">
                    <h2 className="text-xl font-display font-bold text-slate-900 mb-2 flex items-center gap-1.5">
                      <MessageCircle className="w-5 h-5 text-brand-orange" /> Ask a Question
                    </h2>
                    <p className="text-xs text-slate-400">Complete the details below and we will route you to a regional director.</p>
                  </div>

                  {/* Name field (Floating design) */}
                  <div className="relative">
                    <input
                      type="text"
                      name="name"
                      id="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder=" "
                      className="peer w-full bg-slate-50 border border-slate-200 rounded-xl px-4 pt-6 pb-2 text-sm focus:outline-none focus:border-brand-orange focus:bg-white transition-all shadow-inner"
                    />
                    <label 
                      htmlFor="name" 
                      className="absolute left-4 top-4 text-xs font-semibold text-slate-400 uppercase tracking-wider transition-all pointer-events-none origin-left 
                                 peer-focus:scale-75 peer-focus:-translate-y-2.5 peer-focus:text-brand-orange
                                 peer-[:not(:placeholder-shown)]:scale-75 peer-[:not(:placeholder-shown)]:-translate-y-2.5 peer-[:not(:placeholder-shown)]:text-brand-orange"
                    >
                      Full Name
                    </label>
                  </div>

                  {/* Email & Phone fields */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="relative">
                      <input
                        type="email"
                        name="email"
                        id="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder=" "
                        className="peer w-full bg-slate-50 border border-slate-200 rounded-xl px-4 pt-6 pb-2 text-sm focus:outline-none focus:border-brand-orange focus:bg-white transition-all shadow-inner"
                      />
                      <label 
                        htmlFor="email" 
                        className="absolute left-4 top-4 text-xs font-semibold text-slate-400 uppercase tracking-wider transition-all pointer-events-none origin-left 
                                   peer-focus:scale-75 peer-focus:-translate-y-2.5 peer-focus:text-brand-orange
                                   peer-[:not(:placeholder-shown)]:scale-75 peer-[:not(:placeholder-shown)]:-translate-y-2.5 peer-[:not(:placeholder-shown)]:text-brand-orange"
                      >
                        Email Address
                      </label>
                    </div>

                    <div className="relative">
                      <input
                        type="tel"
                        name="phone"
                        id="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder=" "
                        className="peer w-full bg-slate-50 border border-slate-200 rounded-xl px-4 pt-6 pb-2 text-sm focus:outline-none focus:border-brand-orange focus:bg-white transition-all shadow-inner"
                      />
                      <label 
                        htmlFor="phone" 
                        className="absolute left-4 top-4 text-xs font-semibold text-slate-400 uppercase tracking-wider transition-all pointer-events-none origin-left 
                                   peer-focus:scale-75 peer-focus:-translate-y-2.5 peer-focus:text-brand-orange
                                   peer-[:not(:placeholder-shown)]:scale-75 peer-[:not(:placeholder-shown)]:-translate-y-2.5 peer-[:not(:placeholder-shown)]:text-brand-orange"
                      >
                        Phone Number
                      </label>
                    </div>
                  </div>

                  {/* Select Role */}
                  <div className="relative text-left">
                    <label htmlFor="role" className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block mb-2">
                      I am writing as a:
                    </label>
                    <select
                      name="role"
                      id="role"
                      value={formData.role}
                      onChange={handleChange}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-orange focus:bg-white transition-all"
                    >
                      <option value="Teacher">School Teacher</option>
                      <option value="Principal">School Principal / Director</option>
                      <option value="Parent">Parent</option>
                      <option value="Distributor">Distributor / Retailer</option>
                      <option value="Other">Other Enquiry</option>
                    </select>
                  </div>

                  {/* Message field */}
                  <div className="relative">
                    <textarea
                      name="message"
                      id="message"
                      required
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder=" "
                      className="peer w-full bg-slate-50 border border-slate-200 rounded-xl px-4 pt-6 pb-2 text-sm focus:outline-none focus:border-brand-orange focus:bg-white transition-all shadow-inner"
                    />
                    <label 
                      htmlFor="message" 
                      className="absolute left-4 top-4 text-xs font-semibold text-slate-400 uppercase tracking-wider transition-all pointer-events-none origin-left 
                                 peer-focus:scale-75 peer-focus:-translate-y-2.5 peer-focus:text-brand-orange
                                 peer-[:not(:placeholder-shown)]:scale-75 peer-[:not(:placeholder-shown)]:-translate-y-2.5 peer-[:not(:placeholder-shown)]:text-brand-orange"
                    >
                      Brief Message
                    </label>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full bg-brand-orange hover:bg-brand-orange-hover text-white font-bold py-3.5 px-6 rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-brand-orange/15 transition-all cursor-pointer"
                  >
                    Send message
                    <Send className="w-4 h-4" />
                  </button>

                </form>
              ) : (
                /* Success State */
                <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                  <div className="success-check opacity-0 flex flex-col items-center">
                    <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-500 border border-emerald-100 flex items-center justify-center shadow-sm mb-6">
                      <CheckCircle2 className="w-10 h-10" />
                    </div>
                    <h2 className="font-display font-extrabold text-2xl text-slate-900 mb-2">Message Dispatched!</h2>
                    <p className="text-slate-500 text-sm max-w-sm leading-relaxed mb-6">
                      Thank you for reaching out, {formData.name}. Our STEM curriculum coordinators will contact you shortly at <b>{formData.email}</b>.
                    </p>
                    <button
                      onClick={() => {
                        setIsSubmitted(false);
                        setFormData({
                          name: '',
                          email: '',
                          phone: '',
                          role: 'Teacher',
                          message: ''
                        });
                      }}
                      className="text-brand-orange font-bold text-xs uppercase tracking-wider hover:underline"
                    >
                      Send Another Message
                    </button>
                  </div>
                </div>
              )}

            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
export default Contact;
