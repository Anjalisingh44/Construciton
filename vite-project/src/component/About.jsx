import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { HashLink } from 'react-router-hash-link';
import aboutImg from '../assets/homebizz1.jpeg';

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { triggerOnce: true, amount: 0.2 });

  return (
    <section id="about" className="relative overflow-hidden bg-[#f6f7f5] py-16 md:py-20" ref={ref}>
      <div className="relative z-10 mx-auto max-w-[1600px] px-5 md:px-8 xl:px-12">
        <div className="flex flex-col items-center gap-10 lg:flex-row lg:gap-20">
          <motion.div
            className="w-full lg:w-[48%]"
            initial={{ opacity: 0, x: -60 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="relative overflow-hidden bg-slate-200 shadow-xl">
              <img
                src={aboutImg}
                alt="Residential construction project by Homebizz"
                className="aspect-[4/3] w-full object-cover object-center"
              />
            </div>
          </motion.div>

          <motion.div
            className="w-full lg:w-[52%]"
            initial={{ opacity: 0, x: 60 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          >
            <div className="mb-6 space-y-4">
              <div className="flex items-center gap-3">
                <span className="h-px w-10 bg-cyan-600"></span>
                <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-700">About Homebizz</h4>
              </div>
              <h2 className="text-3xl font-semibold leading-tight tracking-tight text-slate-900 md:text-5xl">
                Good projects begin with
                <span className="block text-cyan-700">good engineering.</span>
              </h2>
            </div>

            <p className="mb-8 max-w-2xl text-base leading-7 text-slate-600">
              Homebizz brings design, engineering, and construction together under one roof. Our team plans carefully, communicates clearly, and builds with the safety and long-term performance of every project in mind.
            </p>

            <div className="mb-8 grid grid-cols-1 gap-0 border-y border-slate-200 md:grid-cols-2">
              {[
                { label: 'Engineering-led', desc: 'Thoughtful planning shaped around the site and the people who use it.' },
                { label: 'End-to-end delivery', desc: 'One coordinated team from the first conversation through construction.' }
              ].map((item, i) => (
                <div key={i} className={`py-5 ${i === 0 ? 'md:border-r md:border-slate-200 md:pr-6' : 'md:pl-6'}`}>
                  <span className="mb-2 block text-sm font-bold text-slate-900">{item.label}</span>
                  <p className="text-sm leading-6 text-slate-600">{item.desc}</p>
                </div>
              ))}
            </div>

            <HashLink smooth to="#ourservices">
              <span className="inline-flex min-h-12 items-center gap-3 bg-cyan-700 px-7 text-sm font-bold text-white transition-colors hover:bg-cyan-600">
                Discover our services <span aria-hidden="true">→</span>
              </span>
            </HashLink>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
