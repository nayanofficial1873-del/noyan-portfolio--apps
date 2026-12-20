
'use client';

import { useEffect, useState } from 'react';
import Section from '@/components/Section';
import { getPortfolioItems } from '@/lib/public-data';
import type { Item } from '@/lib/data';
import {
  ArrowUpRight,
  Workflow,
  BrainCircuit,
  Code2,
  Mail,
  ChevronRight,
  Globe,
  ExternalLink
} from 'lucide-react';
import ContactForm from '@/components/ContactForm';

export default function Home() {
  const [items, setItems] = useState<Item[]>([]);

  useEffect(() => {
    let active = true;

    async function loadContent() {
      try {
        const content = await getPortfolioItems();
        if (active) setItems(content);
      } catch (error) {
        console.error('Failed to load portfolio content:', error);
      }
    }

    loadContent();

    return () => {
      active = false;
    };
  }, []);

  const one = (type: string) => items.filter(x => x.type === type);

  const profile = one('profile')[0]?.data ?? {
    name: 'Mohammad Noyan Chowdhury',
    role: 'AI Automation Specialist',
    tagline: 'Build smarter. Automate better.',
    intro: 'I design practical automation workflows, AI-powered agents, and connected business systems.',
    location: 'Bangladesh',
    availability: 'Available for selected projects',
    email: 'your.email@example.com'
  };

  const services = one('service');
  const projects = one('project');
  const skills = one('skill');
  const process = one('process');
  const certificates = one('certificate');
  const experience = one('experience');
  const education = one('education');

  return (
    <main>
      <header className="nav">
        <a className="brand" href="#home">NC<span>.</span></a>
        <nav>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#projects">Projects</a>
          <a href="#credentials">Credentials</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="nav-cta" href="#contact">
          Let’s talk <ArrowUpRight size={16}/>
        </a>
      </header>

      <section className="hero" id="home">
        <div className="container hero-grid">
          <div>
            <div className="status"><i/>{profile.availability}</div>
            <p className="eyebrow">AI AUTOMATION · AI AGENTS · INTEGRATIONS</p>
            <h1>
              {profile.tagline?.split('. ')[0] || 'Build smarter.'}
              <br/>
              <em>{profile.tagline?.split('. ')[1] || 'Automate better.'}</em>
            </h1>
            <p className="hero-copy">{profile.intro}</p>
            <div className="actions">
              <a className="button primary" href="#projects">
                Explore my work <ArrowUpRight size={17}/>
              </a>
              <a className="button secondary" href="#contact">Contact me</a>
            </div>
            <div className="hero-meta">
              <span>Based in {profile.location}</span>
              <span>{profile.role}</span>
            </div>
          </div>

          <div className="hero-art">
            <div className="orbit orbit-one"/>
            <div className="orbit orbit-two"/>
            <div className="core">
              <BrainCircuit size={54}/>
              <b>AI</b>
              <small>CONNECTED SYSTEMS</small>
            </div>
            <div className="float-card fc-one">
              <Workflow/><span>Workflow automation</span>
            </div>
            <div className="float-card fc-two">
              <Code2/><span>API integrations</span>
            </div>
            <div className="float-card fc-three">
              <span className="pulse"/>
              <span>Intelligent agents</span>
            </div>
          </div>
        </div>
      </section>

      <div className="ticker">
        <div>
          AI AGENTS <b>✳</b> N8N WORKFLOWS <b>✳</b> CRM AUTOMATION
          <b>✳</b> API INTEGRATIONS <b>✳</b> BUSINESS SYSTEMS
        </div>
      </div>

      <Section id="about" eyebrow="A LITTLE ABOUT ME" title="Automation with a clear purpose.">
        <div className="about-grid">
          <p className="lead">
            I help businesses connect their tools, simplify repetitive operations,
            and create dependable systems with automation and AI.
          </p>
          <div className="about-note">
            <p>{profile.intro}</p>
            <p className="muted">{profile.role} · {profile.location}</p>
            <a className="text-link" href="#contact">
              Let’s discuss a project <ChevronRight size={16}/>
            </a>
          </div>
        </div>
      </Section>

      {services.length > 0 && (
        <Section id="services" eyebrow="WHAT I DO" title="Services built around your workflow.">
          <div className="service-grid">
            {services.map((s, i) => (
              <article className="service-card" key={s.id}>
                <span className="card-index">{String(i + 1).padStart(2, '0')}</span>
                <div className="service-icon">
                  {i % 3 === 0 ? <BrainCircuit/> : i % 3 === 1 ? <Workflow/> : <Code2/>}
                </div>
                <h3>{s.title}</h3>
                <p>{s.data.description}</p>
                <a href="#contact" aria-label={'Discuss ' + s.title}>
                  <ArrowUpRight size={18}/>
                </a>
              </article>
            ))}
          </div>
        </Section>
      )}

      {projects.length > 0 && (
        <Section
          id="projects"
          eyebrow="SELECTED WORK"
          title="Systems designed to solve real problems."
        >
          <div className="project-grid">
            {projects.map(p => (
              <article className="project-card" key={p.id}>
                <div className="project-visual">
                  {p.data.images?.length > 0 ? (
                    <img
                      className="project-cover-image"
                      src={p.data.images[0]}
                      alt={p.title}
                    />
                  ) : (
                    <div className="visual-window">
                      <div className="window-dots">
                        <i/><i/><i/>
                      </div>
                      <div className="visual-lines">
                        <b/><b/><b/>
                      </div>
                      <div className="visual-node">
                        {p.data.category || 'PROJECT CASE STUDY'}
                      </div>
                    </div>
                  )}
                </div>

                <div className="project-body">
                  <div className="project-kicker">
                    {p.data.category || 'PROJECT'}
                    <span>CASE STUDY</span>
                  </div>

                  <h3>{p.title}</h3>
                  <p>{p.data.description}</p>

                  {p.data.tools?.length > 0 && (
                    <div className="tags">
                      {p.data.tools.map((t: string) => (
                        <span key={t}>{t}</span>
                      ))}
                    </div>
                  )}

                  {p.data.images?.length > 1 && (
                    <div className="project-images">
                      {p.data.images.slice(1).map((src: string) => (
                        <img key={src} src={src} alt={p.title}/>
                      ))}
                    </div>
                  )}

                  {p.data.url && (
                    <a
                      className="text-link"
                      href={p.data.url}
                      target="_blank"
                      rel="noreferrer"
                    >
                      View project <ExternalLink size={14}/>
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </Section>
      )}

      {skills.length > 0 && (
        <Section id="skills" eyebrow="MY TOOLKIT" title="The tools behind the systems.">
          <div className="tool-list">
            {skills.map(t => (
              <span key={t.id}>{t.title}<ArrowUpRight size={14}/></span>
            ))}
          </div>
        </Section>
      )}

      {process.length > 0 && (
        <Section id="process" eyebrow="HOW I WORK" title="From a messy process to a working system.">
          <div className="process-grid">
            {process.map(p => (
              <article key={p.id}>
                <span>{p.data.number}</span>
                <h3>{p.title}</h3>
                <p>{p.data.description}</p>
              </article>
            ))}
          </div>
        </Section>
      )}

      {(certificates.length + experience.length + education.length) > 0 && (
        <Section id="credentials" eyebrow="PROFESSIONAL JOURNEY" title="Experience, education & credentials.">
          <div className="credential-grid">
            {[...experience, ...education, ...certificates].map(c => (
              <article className="credential-card" key={c.id}>
                <span>{c.type.toUpperCase()}</span>
                <h3>{c.title}</h3>
                <p>{c.data.organization || c.data.institution || c.data.description}</p>
                {c.data.file_url && (
                  <a href={c.data.file_url} target="_blank" rel="noreferrer">
                    View document <ExternalLink size={14}/>
                  </a>
                )}
              </article>
            ))}
          </div>
        </Section>
      )}

      <Section id="contact" eyebrow="START A CONVERSATION" title="Have a workflow worth improving?">
        <div className="contact-panel">
          <div>
            <h3>Let’s make your operations work better.</h3>
            <p>Share a little about your process or the result you want to achieve.</p>
            <div className="contact-links">
              <a href={'mailto:' + profile.email}>
                <Mail/> Email me <ArrowUpRight/>
              </a>
              {profile.linkedin && (
                <a href={profile.linkedin} target="_blank" rel="noreferrer">
                  <Globe/> LinkedIn <ArrowUpRight/>
                </a>
              )}
              {profile.whatsapp && (
                <a href={profile.whatsapp} target="_blank" rel="noreferrer">
                  WhatsApp <ArrowUpRight/>
                </a>
              )}
            </div>
          </div>
          <ContactForm/>
        </div>
      </Section>

      <footer>
        <div className="container footer-inner">
          <a className="brand" href="#home">NC<span>.</span></a>
          <p>© {new Date().getFullYear()} {profile.name}. Built with purpose.</p>
          <a href="#home">Back to top ↑</a>
          <a href="/studio">Owner Studio</a>
        </div>
      </footer>
    </main>
  );
}
