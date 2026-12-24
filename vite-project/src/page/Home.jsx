import React from 'react';
import About from '../component/About';
import Ourservices from '../component/Ourservices';
import Projects from '../component/Projects';
import Contactus from '../component/Contactus';
import OutsourceSection from '../component/OutsourceSection';
import QA from '../component/QA';
import Workingmethod from '../component/Workingmethod';
import { motion } from 'framer-motion';
import { HashLink } from 'react-router-hash-link';
import heroBg from '../assets/hero-bg-new.png';

const Home = () => {
  return (
    <div className="overflow-x-hidden bg-white">
      <section id="home" className="relative isolate flex min-h-[640px] items-center overflow-hidden bg-slate-950 pt-[70px] text-white md:min-h-[720px] md:pt-[110px]">
        <img
          src={heroBg}
          alt="Steel-frame construction site at sunset"
          className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
          fetchPriority="high"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-slate-950/95 via-slate-950/80 to-slate-950/20" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-slate-950/55 via-transparent to-slate-950/10" />

        <div className="mx-auto w-full max-w-[1600px] px-5 py-20 md:px-8 xl:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="max-w-4xl"
          >
            <p className="mb-6 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.22em] text-cyan-300 md:text-sm">
              <span className="h-px w-9 bg-cyan-400" />
              Homebizz Engineering · Nepal
            </p>
            <h1 className="max-w-4xl text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl md:text-7xl">
              Built on expertise.
              <span className="mt-2 block text-cyan-300">Made for what&apos;s next.</span>
            </h1>
            <p className="mt-7 max-w-2xl text-base leading-7 text-white/80 md:text-lg md:leading-8">
              From architectural and structural design to construction and renovation, we bring every part of your project together.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <HashLink
                smooth
                to="/#projects"
                className="inline-flex min-h-12 items-center justify-center gap-3 bg-cyan-600 px-7 text-sm font-bold text-white transition-colors hover:bg-cyan-500"
              >
                Explore our work <span aria-hidden="true">→</span>
              </HashLink>
              <HashLink
                smooth
                to="/#contact"
                className="inline-flex min-h-12 items-center justify-center border border-white/60 px-7 text-sm font-bold text-white transition-colors hover:border-white hover:bg-white/10"
              >
                Talk to our team
              </HashLink>
            </div>
            <div className="mt-14 grid max-w-2xl grid-cols-1 gap-4 border-t border-white/25 pt-5 text-xs font-semibold uppercase tracking-[0.12em] text-white/75 sm:grid-cols-3 sm:gap-6">
              <span>Design &amp; build</span>
              <span>Structural engineering</span>
              <span>Construction &amp; renovation</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Main Content Sections */}
      <div className="relative z-20">
        <About />
        <Ourservices />
        <Workingmethod />
        <Projects />
        <OutsourceSection />
        <Contactus />
        <QA />
      </div>
    </div>
  );
};

export default Home;
