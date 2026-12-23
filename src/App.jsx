import { useState } from 'react';
import data from './data/portfolio.json';
import Bubbles from './components/Bubbles.jsx';
import CaseStudyDialog from './components/CaseStudyDialog.jsx';
import WhatsAppButton from './components/WhatsAppButton.jsx';
import Header from './sections/Header.jsx';
import Hero from './sections/Hero.jsx';
import Stats from './sections/Stats.jsx';
import About from './sections/About.jsx';
import Skills from './sections/Skills.jsx';
import Experience from './sections/Experience.jsx';
import Projects from './sections/Projects.jsx';
import Education from './sections/Education.jsx';
import Contact from './sections/Contact.jsx';
import Footer from './sections/Footer.jsx';

export default function App() {
  const [activeProject, setActiveProject] = useState(null);
  const { profile, nav, hero, stats, about, skills, experience, projects, education, contact, footer } = data;

  return (
    <>
      <Bubbles />
      <Header initials={profile.initials} links={nav} />
      <main>
        <Hero profile={profile} hero={hero} />
        <Stats items={stats} />
        <About {...about} />
        <Skills {...skills} />
        <Experience {...experience} />
        <Projects {...projects} onSelect={setActiveProject} />
        <Education {...education} />
        <Contact contact={contact} profile={profile} />
      </main>
      <Footer name={profile.name} backToTop={footer.backToTop} />
      <WhatsAppButton href={profile.whatsapp} label={contact.whatsappLabel} />
      <CaseStudyDialog
        project={activeProject}
        sections={projects.caseSections}
        onClose={() => setActiveProject(null)}
      />
    </>
  );
}
