import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { X, Calendar, BookOpen, Layers, Award, Sparkles } from 'lucide-react';

export interface Product {
  id: string;
  name: string;
  category: 'stem' | 'robotics';
  description: string;
  longDescription: string;
  learningOutcome: string;
  objectives: string[];
  ageGroup: string;
  components: string[];
  image: string;
}

interface ProductModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({ product, isOpen, onClose }) => {
  const overlayRef = useRef<HTMLDivElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen && product) {
      document.body.style.overflow = 'hidden';
      // Animate modal open
      gsap.fromTo(overlayRef.current, 
        { opacity: 0 }, 
        { opacity: 1, duration: 0.3, ease: 'power2.out' }
      );
      gsap.fromTo(modalRef.current, 
        { scale: 0.95, y: 30, opacity: 0 }, 
        { scale: 1, y: 0, opacity: 1, duration: 0.4, ease: 'back.out(1.2)' }
      );
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen, product]);

  const handleClose = () => {
    // Animate modal close and then trigger callback
    gsap.to(modalRef.current, {
      scale: 0.95,
      y: 20,
      opacity: 0,
      duration: 0.3,
      ease: 'power2.in',
      onComplete: onClose
    });
    gsap.to(overlayRef.current, {
      opacity: 0,
      duration: 0.3,
      ease: 'power2.in'
    });
  };

  if (!isOpen || !product) return null;

  return (
    <div 
      ref={overlayRef}
      className="fixed inset-0 bg-brand-blue/50 backdrop-blur-md z-50 flex items-center justify-center p-4 md:p-6"
      onClick={handleClose}
    >
      <div 
        ref={modalRef}
        className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative border border-slate-100 flex flex-col md:flex-row overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button 
          onClick={handleClose}
          className="absolute top-4 right-4 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-full p-2 z-10 hover:rotate-90 transition-transform duration-300"
          aria-label="Close Modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Product Image Column */}
        <div className="md:w-5/12 bg-slate-50 p-6 md:p-8 flex flex-col justify-between items-center border-r border-slate-100">
          <div className="w-full flex justify-between items-center mb-6">
            <span className="text-xs uppercase tracking-widest font-semibold px-3 py-1 bg-brand-orange/10 text-brand-orange rounded-full">
              {product.category === 'stem' ? 'STEM Kit' : 'Robotics'}
            </span>
          </div>

          <div className="relative group my-auto flex items-center justify-center min-h-[220px] w-full bg-white rounded-2xl p-4 shadow-sm border border-slate-100">
            <img 
              src={product.image} 
              alt={product.name} 
              className="max-h-[200px] w-auto object-contain transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-brand-orange/5 to-transparent rounded-2xl pointer-events-none" />
          </div>

          <div className="w-full mt-6 text-center">
            <p className="text-xs text-slate-400">Model Spark-ID: YS-{product.id.toUpperCase()}</p>
          </div>
        </div>

        {/* Product Details Column */}
        <div className="md:w-7/12 p-6 md:p-8 flex flex-col justify-between">
          <div>
            <h2 className="text-2xl md:text-3xl font-display font-bold text-slate-900 leading-tight mb-2">
              {product.name}
            </h2>
            <p className="text-brand-orange font-semibold text-sm mb-6 flex items-center gap-1.5">
              <Award className="w-4 h-4" />
              Outcome: {product.learningOutcome}
            </p>

            {/* Grid details */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-blue-50/50 p-3 rounded-xl border border-blue-50">
                <span className="text-xs font-semibold text-slate-400 block mb-1 flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-blue-500" /> Target Age
                </span>
                <span className="text-sm font-bold text-slate-700">{product.ageGroup}</span>
              </div>
              <div className="bg-orange-50/50 p-3 rounded-xl border border-orange-50">
                <span className="text-xs font-semibold text-slate-400 block mb-1 flex items-center gap-1">
                  <Layers className="w-3.5 h-3.5 text-brand-orange" /> Difficulty
                </span>
                <span className="text-sm font-bold text-slate-700">
                  {product.category === 'stem' ? 'Beginner to Intermediate' : 'Intermediate to Advanced'}
                </span>
              </div>
            </div>

            {/* Description */}
            <div className="mb-6">
              <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-2">Overview</h4>
              <p className="text-sm text-slate-600 leading-relaxed">{product.longDescription}</p>
            </div>

            {/* Objectives */}
            <div className="mb-6">
              <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <BookOpen className="w-4 h-4 text-brand-orange" /> Learning Objectives
              </h4>
              <ul className="grid grid-cols-1 gap-1.5">
                {product.objectives.map((obj, i) => (
                  <li key={i} className="text-sm text-slate-600 flex items-start gap-2">
                    <span className="text-brand-orange font-bold mt-0.5">•</span>
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Components Included */}
            <div className="mb-8">
              <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-blue-500" /> Key Components Included
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {product.components.map((comp, i) => (
                  <span 
                    key={i} 
                    className="text-xs bg-slate-100 text-slate-600 px-2.5 py-1 rounded-md font-medium border border-slate-200/50"
                  >
                    {comp}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* CTA Footer */}
          <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-slate-100">
            <button 
              onClick={() => {
                onClose();
                // We'll navigate or scroll to contact
                window.location.hash = '#contact';
                const contactSec = document.getElementById('contact-section');
                if (contactSec) {
                  contactSec.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="flex-1 bg-brand-orange hover:bg-brand-orange-hover text-white py-3 px-6 rounded-xl text-center font-bold text-sm shadow-md shadow-brand-orange/20 cursor-pointer"
            >
              Request Quote & Details
            </button>
            <button 
              onClick={() => {
                onClose();
                window.location.hash = '#contact';
                const contactSec = document.getElementById('contact-section');
                if (contactSec) {
                  contactSec.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="bg-slate-100 hover:bg-slate-200 text-slate-700 py-3 px-6 rounded-xl font-semibold text-sm cursor-pointer"
            >
              Book Free Virtual Demo
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
export default ProductModal;
