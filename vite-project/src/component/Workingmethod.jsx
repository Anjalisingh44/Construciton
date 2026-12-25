import React, { useRef } from 'react';
import appointmentImg from '../assets/invoice.png';
import confirmImg from '../assets/online.png';
import arriveImg from '../assets/real-time.png';
import solvedImg from '../assets/problem-solving.png';
import billingImg from '../assets/file.png';
import { ArrowRight } from 'lucide-react';
import { motion, useInView } from 'framer-motion';

const steps = [
  {
    title: 'Expert Consultation',
    description: 'Schedule a detailed session with our engineers for precision project planning.',
    image: appointmentImg,
  },
  {
    title: 'Project Confirmation',
    description: 'We finalize logistical milestones and verify project requirements.',
    image: confirmImg,
  },
  {
    title: 'Rapid Deployment',
    description: 'Our mobilization team arrives on-site with advanced equipment instantly.',
    image: arriveImg,
  },
  {
    title: 'Precision Execution',
    description: 'Expert execution with rigorous quality control at every construction stage.',
    image: solvedImg,
  },
  {
    title: 'Quality Audit',
    description: 'Final inspection and transparent billing with comprehensive project reporting.',
    image: billingImg,
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    }
  }
};

const childVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

const Workingmethod = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <section id="workingmethod" className="bg-slate-900 overflow-hidden">
      <div className="mx-auto max-w-[1600px] px-5 md:px-8 xl:px-12">
        <div className="text-center mb-16">
          <h4 className="text-cyan-500 font-bold uppercase tracking-[0.2em] mb-4 text-[10px]">Our Workflow</h4>
          <h2 className="text-3xl md:text-5xl font-semibold text-white mb-5">A clear process. <span className="text-cyan-300">A better build.</span></h2>
          <p className="text-slate-400 max-w-xl mx-auto text-sm md:text-base opacity-80 decoration-cyan-500/30">A systematic approach ensures every project is delivered with surgical precision and structural integrity.</p>
        </div>

        <motion.div
          ref={ref}
          className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-10"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {steps.map((step, index) => (
            <motion.div
              key={index}
              className="relative group h-full"
              variants={childVariants}
            >
              <div className="bg-slate-800/40 border border-slate-700/50 p-6 rounded-md text-left h-full transition-colors duration-300 hover:bg-slate-800 hover:border-cyan-700">
                <div className="mb-8 relative">
                  <div className="w-16 h-16 bg-white/5 rounded-md flex items-center justify-center transition-colors duration-300 group-hover:bg-white/10">
                    <img
                      src={step.image}
                      alt={step.title}
                      className="w-12 h-12 object-contain"
                    />
                  </div>
                  {/* Step Number Badge */}
                  <span className="absolute -top-2 -right-2 bg-slate-950 border border-slate-700 text-cyan-300 font-semibold text-xs w-7 h-7 flex items-center justify-center">
                    {index + 1}
                  </span>
                </div>
                <h3 className="text-base font-semibold text-white mb-3 tracking-tight">{step.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{step.description}</p>
              </div>

              {/* Connector line for desktop */}
              {index < steps.length - 1 && (
                <ArrowRight
                  aria-hidden="true"
                  className="absolute right-[-28px] top-[25%] z-10 hidden h-4 w-4 -translate-y-1/2 text-cyan-300 lg:block"
                />
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Workingmethod;
