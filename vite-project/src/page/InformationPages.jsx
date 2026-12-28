import React from "react";
import { ArrowRight, Check } from "lucide-react";
import { Link } from "react-router-dom";
import About from "../component/About";
import Contactus from "../component/Contactus";
import Feature from "../component/Feature";
import Ourservices from "../component/Ourservices";
import OutsourceSection from "../component/OutsourceSection";
import QA from "../component/QA";
import Portfolio from "./Portfolio";

const PageHero = ({ eyebrow, title, highlight, description, actions = [] }) => (
  <section className="relative isolate overflow-hidden bg-slate-950 pb-16 pt-[132px] text-white md:pb-20 md:pt-[166px]">
    <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_75%_25%,rgba(8,145,178,0.28),transparent_38%),linear-gradient(115deg,#020617_0%,#0f172a_58%,#102b35_100%)]" />
    <div className="absolute inset-0 -z-10 opacity-[0.12] [background-image:linear-gradient(rgba(255,255,255,.2)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.2)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:linear-gradient(to_right,black,transparent_85%)]" />
    <div className="mx-auto grid max-w-[1600px] items-center gap-10 px-5 md:px-8 lg:grid-cols-[1.15fr_0.85fr] xl:px-12">
      <div className="max-w-3xl">
        <p className="mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-cyan-300">
          <span className="h-px w-9 bg-cyan-400" />
          {eyebrow}
        </p>
        <h1 className="text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl md:text-6xl">
          {title}
          <span className="mt-2 block bg-gradient-to-r from-cyan-300 to-emerald-300 bg-clip-text text-transparent">
            {highlight}
          </span>
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-7 text-slate-300 md:text-lg md:leading-8">
          {description}
        </p>
        {actions.length > 0 && (
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            {actions.map((action, index) => {
              const className = `inline-flex min-h-12 items-center justify-center gap-2 px-6 text-sm font-bold transition-colors ${
                index === 0
                  ? "bg-cyan-600 text-white hover:bg-cyan-500"
                  : "border border-white/30 text-white hover:border-white/70 hover:bg-white/5"
              }`;
              const content = (
                <>
                  {action.label}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </>
              );

              return action.external ? (
                <a key={action.label} href={action.to} className={className}>{content}</a>
              ) : (
                <Link key={action.label} to={action.to} className={className}>{content}</Link>
              );
            })}
          </div>
        )}
      </div>

      <div className="hidden lg:block">
        <div className="relative ml-auto max-w-md border border-white/15 bg-white/[0.04] p-6 backdrop-blur-sm">
          <div className="mb-8 flex items-center justify-between border-b border-white/15 pb-4">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-slate-300">Homebizz Engineering</span>
            <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_16px_rgba(52,211,153,0.9)]" />
          </div>
          <div className="grid grid-cols-3 gap-3">
            {["Design", "Engineering", "Delivery"].map((item, index) => (
              <div key={item} className="border-t border-cyan-400/70 pt-3">
                <span className="text-[10px] font-bold tracking-[0.14em] text-cyan-300">0{index + 1}</span>
                <p className="mt-2 text-sm font-semibold text-white">{item}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-sm leading-6 text-slate-400">
            One connected team, guiding your project from the first conversation through handover.
          </p>
        </div>
      </div>
    </div>
  </section>
);

const DetailCards = ({ title, items }) => (
  <section className="bg-slate-50 py-16 md:py-20">
    <div className="mx-auto max-w-[1600px] px-5 md:px-8 xl:px-12">
      <div className="mb-9 max-w-2xl">
        <p className="section-eyebrow mb-3">The Homebizz approach</p>
        <h2 className="section-heading">{title}</h2>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {items.map((item, index) => (
          <article key={item.title} className="border border-slate-200 bg-white p-6 md:p-7">
            <span className="text-xs font-bold tracking-[0.14em] text-cyan-800">0{index + 1}</span>
            <h3 className="mt-4 text-lg font-semibold text-slate-900">{item.title}</h3>
            <p className="mt-3 text-sm leading-7 text-slate-600">{item.description}</p>
          </article>
        ))}
      </div>
    </div>
  </section>
);

const AboutPage = () => (
  <main>
    <PageHero
      eyebrow="About Homebizz · Nepal"
      title="Good projects begin with"
      highlight="good engineering."
      description="We bring design, structural engineering, and construction together to help clients move from an idea to a considered, buildable plan."
      actions={[
        { label: "Explore services", to: "/services" },
        { label: "Talk to our team", to: "/contact" },
      ]}
    />
    <About />
    <DetailCards
      title="A clear path from idea to handover."
      items={[
        { title: "Start with the site", description: "We listen to your goals, understand the site, and consider practical requirements before shaping a direction." },
        { title: "Coordinate the decisions", description: "Architectural intent and structural requirements are considered together so the plan is grounded in engineering." },
        { title: "Stay connected through delivery", description: "We align scope, materials, responsibilities, and milestones, then remain engaged through construction or renovation." },
      ]}
    />
    <Feature />
  </main>
);

const ServicesPage = () => (
  <main>
    <PageHero
      eyebrow="What we do"
      title="Expertise for every stage"
      highlight="of your build."
      description="Explore Homebizz services, from architectural and structural planning to design and build, interiors, renovation, and repair."
      actions={[
        { label: "Discuss your project", to: "/contact" },
        { label: "See our work", to: "/projects" },
      ]}
    />
    <Ourservices />
    <DetailCards
      title="What to expect when we work together."
      items={[
        { title: "A plan shaped around you", description: "We begin with your requirements, priorities, and site conditions to understand the right scope of work." },
        { title: "Connected expertise", description: "Design, structural thinking, and construction planning are brought together to support informed project decisions." },
        { title: "Clear next steps", description: "We discuss responsibilities, materials, milestones, and the practical steps needed to move the work forward." },
      ]}
    />
  </main>
);

const ProjectsPage = () => (
  <main>
    <PageHero
      eyebrow="Selected work"
      title="Thoughtful design."
      highlight="Built to perform."
      description="Explore residential, commercial, hospitality, industrial, and restoration work featured in the Homebizz portfolio."
      actions={[{ label: "Start a project", to: "/contact" }]}
    />
    <Portfolio compact />
  </main>
);

const TeamPage = () => (
  <main>
    <PageHero
      eyebrow="The people behind the work"
      title="Engineering expertise,"
      highlight="working together."
      description="Meet the Homebizz professionals bringing civil engineering, structural knowledge, and project experience to every conversation."
      actions={[{ label: "Get in touch", to: "/contact" }]}
    />
    <OutsourceSection />
    <DetailCards
      title="A team built around collaboration."
      items={[
        { title: "Civil engineering", description: "Civil engineering experience supports practical planning and coordinated project delivery." },
        { title: "Structural engineering", description: "Structural expertise helps bring safety and long-term performance into project decisions." },
        { title: "Shared project focus", description: "Our team works across disciplines to understand the brief and keep the work moving toward handover." },
      ]}
    />
  </main>
);

const ContactPage = () => (
  <main>
    <PageHero
      eyebrow="Start a conversation"
      title="Tell us what you"
      highlight="are planning."
      description="Share your project location, goals, and questions. Our Kathmandu team can help you understand a suitable next step."
      actions={[
        { label: "Call +977 9709848068", to: "tel:+9779709848068", external: true },
        { label: "Email Homebizz", to: "mailto:homebizzeng@gmail.com", external: true },
      ]}
    />
    <Contactus />
  </main>
);

const FaqPage = () => (
  <main>
    <PageHero
      eyebrow="Homebizz support"
      title="Questions about your"
      highlight="next project?"
      description="Find practical answers about planning, estimates, project timelines, renovation, and getting started with Homebizz."
      actions={[
        { label: "Ask us directly", to: "/contact" },
        { label: "Explore services", to: "/services" },
      ]}
    />
    <QA />
    <section className="bg-white pb-16 md:pb-20">
      <div className="mx-auto flex max-w-5xl flex-col gap-5 border-t border-slate-200 px-5 pt-8 md:flex-row md:items-center md:justify-between md:px-8">
        <div>
          <p className="flex items-center gap-2 text-sm font-semibold text-slate-900">
            <Check className="h-4 w-4 text-cyan-700" aria-hidden="true" />
            Still have a question?
          </p>
          <p className="mt-1 text-sm text-slate-600">Tell us a little about your site and what you have in mind.</p>
        </div>
        <Link to="/contact" className="inline-flex min-h-11 items-center gap-2 self-start text-sm font-bold text-cyan-800 hover:text-cyan-950">
          Contact our team <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  </main>
);

export { AboutPage, ServicesPage, ProjectsPage, TeamPage, ContactPage, FaqPage };
