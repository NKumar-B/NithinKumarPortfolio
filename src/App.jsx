import { useState, lazy, Suspense } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import './index.css';
import Greeting from './components/Greeting';
import Background3D from './components/Background3D';
import CustomCursor from './components/CustomCursor';

// --- Theme Imports ---
import { ThemeProvider } from './components/ThemeContext';
import ThemeToggle from './components/ThemeToggle';
import LazyScrollSection from './components/LazyScrollSection';
import SmoothFadeIn from './components/SmoothFadeIn';

// Helper function to enforce a minimum loading display duration (700ms)
// This prevents quick layout flashes on fast networks and keeps transitions premium.
const lazyWithDelay = (importFunc) => {
  return lazy(() => 
    Promise.all([
      importFunc(),
      new Promise((resolve) => setTimeout(resolve, 750)) // 750ms minimum visibility
    ]).then(([module]) => module)
  );
};

// --- Lazy Loaded Components (Code Splitted with Minimum Delay) ---
const About = lazyWithDelay(() => import('./components/About'));
const Skills = lazyWithDelay(() => import('./components/Skills'));
const Certifications = lazyWithDelay(() => import('./components/Certifications'));
const Internships = lazyWithDelay(() => import('./components/Internships'));
const Projects = lazyWithDelay(() => import('./components/Projects'));
const Publications = lazyWithDelay(() => import('./components/Publications'));
const AchievementsHonors = lazyWithDelay(() => import('./components/AchievementsHonors'));
const Services = lazyWithDelay(() => import('./components/Services'));
const Resume = lazyWithDelay(() => import('./components/Resume'));
const Contact = lazyWithDelay(() => import('./components/Contact'));
const Footer = lazyWithDelay(() => import('./components/Footer'));
const Chatbox = lazyWithDelay(() => import('./components/Chatbot'));

// Premium pulsing loader with a spinning conic gradient
const SectionLoader = ({ height = '400px' }) => (
  <div style={{ 
    display: 'flex', 
    flexDirection: 'column',
    justifyContent: 'center', 
    alignItems: 'center', 
    height, 
    width: '100%',
    color: 'var(--text-secondary)',
    background: 'transparent'
  }}>
    <div style={{
      width: '46px',
      height: '46px',
      borderRadius: '50%',
      background: 'conic-gradient(from 0deg, transparent 40%, var(--accent-color) 100%)',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      animation: 'spin 1s linear infinite',
      marginBottom: '18px',
      padding: '3px',
      boxShadow: '0 0 20px rgba(37, 99, 235, 0.15)'
    }}>
      <div style={{
        width: '100%',
        height: '100%',
        borderRadius: '50%',
        background: 'var(--bg-primary)',
      }} />
    </div>
    <span style={{ 
      fontSize: '0.8rem', 
      fontWeight: '800',
      letterSpacing: '2px',
      textTransform: 'uppercase',
      color: 'var(--accent-color)',
      animation: 'pulseGlow 1.6s ease-in-out infinite'
    }}>
      Loading Section
    </span>
  </div>
);

function App() {
  // State to track if the greeting is still showing
  const [loading, setLoading] = useState(true);

  return (
    <ThemeProvider>
      <div className="App">
        {/* Inject CSS keyframe animations for Section Loader */}
        <style>{`
          @keyframes pulseGlow {
            0%, 100% { opacity: 0.35; transform: scale(0.97); }
            50% { opacity: 1; transform: scale(1.03); text-shadow: 0 0 10px var(--accent-color); }
          }
        `}</style>

        <Background3D />
        <CustomCursor />
        
        {/* 1. Show Greeting Overlay if loading is true */}
        {loading && (
          <Greeting onComplete={() => setLoading(false)} />
        )}

        {/* 2. Main Website Content (Fades in when greeting finishes) */}
        <div 
          style={{ 
            opacity: loading ? 0 : 1, 
            transition: 'opacity 1.5s ease-in-out',
            /* Optional: prevents scrolling while greeting is active */
            height: loading ? '100vh' : 'auto', 
            overflow: loading ? 'hidden' : 'visible'
          }}
        >
          <Navbar />
          
          {/* Hero is above the fold - loads synchronously */}
          <Hero />
          
          {/* Scroll-based Lazy Loaded Sections wrapped in Smooth Loading layout */}
          <LazyScrollSection minHeight="600px" id="about">
            <Suspense fallback={<SectionLoader height="600px" />}>
              <SmoothFadeIn>
                <About />
              </SmoothFadeIn>
            </Suspense>
          </LazyScrollSection>

          <LazyScrollSection minHeight="450px" id="skills">
            <Suspense fallback={<SectionLoader height="450px" />}>
              <SmoothFadeIn>
                <Skills />
              </SmoothFadeIn>
            </Suspense>
          </LazyScrollSection>

          <LazyScrollSection minHeight="500px" id="certifications">
            <Suspense fallback={<SectionLoader height="500px" />}>
              <SmoothFadeIn>
                <Certifications />
              </SmoothFadeIn>
            </Suspense>
          </LazyScrollSection>

          <LazyScrollSection minHeight="500px" id="internships">
            <Suspense fallback={<SectionLoader height="500px" />}>
              <SmoothFadeIn>
                <Internships />
              </SmoothFadeIn>
            </Suspense>
          </LazyScrollSection>

          <LazyScrollSection minHeight="600px" id="projects">
            <Suspense fallback={<SectionLoader height="600px" />}>
              <SmoothFadeIn>
                <Projects />
              </SmoothFadeIn>
            </Suspense>
          </LazyScrollSection>

          <LazyScrollSection minHeight="500px" id="publications">
            <Suspense fallback={<SectionLoader height="500px" />}>
              <SmoothFadeIn>
                <Publications />
              </SmoothFadeIn>
            </Suspense>
          </LazyScrollSection>

          <LazyScrollSection minHeight="500px" id="achievements">
            <Suspense fallback={<SectionLoader height="500px" />}>
              <SmoothFadeIn>
                <AchievementsHonors />
              </SmoothFadeIn>
            </Suspense>
          </LazyScrollSection>

          <LazyScrollSection minHeight="600px" id="services">
            <Suspense fallback={<SectionLoader height="600px" />}>
              <SmoothFadeIn>
                <Services />
              </SmoothFadeIn>
            </Suspense>
          </LazyScrollSection>

          <LazyScrollSection minHeight="750px" id="resume">
            <Suspense fallback={<SectionLoader height="750px" />}>
              <SmoothFadeIn>
                <Resume />
              </SmoothFadeIn>
            </Suspense>
          </LazyScrollSection>

          <LazyScrollSection minHeight="550px" id="contact">
            <Suspense fallback={<SectionLoader height="550px" />}>
              <SmoothFadeIn>
                <Contact />
              </SmoothFadeIn>
            </Suspense>
          </LazyScrollSection>

          <LazyScrollSection minHeight="150px">
            <Suspense fallback={null}>
              <SmoothFadeIn>
                <Footer />
              </SmoothFadeIn>
            </Suspense>
          </LazyScrollSection>
          
          {/* Global Floating Elements */}
          <ThemeToggle />
          
          {/* Dynamic Chatbox load so the heavy AI model dependencies are code-split */}
          <Suspense fallback={null}>
            <Chatbox />
          </Suspense>
        </div>

      </div>
    </ThemeProvider>
  );
}

export default App;