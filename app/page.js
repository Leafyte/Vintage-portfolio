import Hero from '@/components/Hero';
import About from '@/components/About';
import Projects from '@/components/Projects';
import Research from '@/components/Research';
import Skills from '@/components/Skills';
import ExperienceEducation from '@/components/ExperienceEducation';
import InteractiveActivity from '@/components/InteractiveActivity';
import Blog from '@/components/Blog';
import Achievements from '@/components/Achievements';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function Page() {
  return (
    <>
      <Hero />
      <About />
      <Projects />
      <Research />
      <Skills />
      <ExperienceEducation />
      <InteractiveActivity />
      <Blog />
      <Achievements />
      <Contact />
      <Footer />
    </>
  );
}
