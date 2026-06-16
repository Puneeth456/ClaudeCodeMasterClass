import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { AIExpertise } from './components/AIExpertise';
import { AutomationProjects } from './components/AutomationProjects';
import { AIAgents } from './components/AIAgents';
import { AITools } from './components/AITools';
import { BrandCamp } from './components/BrandCamp';
import { Contact } from './components/Contact';

function Footer() {
  return (
    <footer className="border-t border-slate-200 py-8 text-center text-slate-400 text-sm bg-white">
      <p>© {new Date().getFullYear()} Puneeth B S — QA Architect & AI Testing Expert</p>
      <p className="mt-1">Built with React + TypeScript · Deployed on Vercel</p>
    </footer>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <About />
      <AIExpertise />
      <AutomationProjects />
      <AIAgents />
      <AITools />
      <BrandCamp />
      <Contact />
      <Footer />
    </div>
  );
}
