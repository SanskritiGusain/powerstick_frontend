import { useEffect, useState } from 'react';
import Footer from './components/layout/Footer';
import Navbar from './components/layout/Navbar';
import About from './components/sections/About';
import Contact from './components/sections/Contact';
import Features from './components/sections/Features';
import Hero from './components/sections/Hero';
import Process from './components/sections/Process';
import Products from './components/sections/Products';
import Ticker from './components/ui/Ticker';

// Constants
import { NAV_LINKS } from './constants/siteData';

function App() {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('home');
    const [formSent, setFormSent] = useState(false);
    const [theme, setTheme] = useState(localStorage.getItem('theme') || 'dark');

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
    }, [theme]);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 60);
            
            // Scroll spy
            let current = '';
            for (const section of NAV_LINKS) {
                const element = document.getElementById(section);
                if (element && window.scrollY >= element.offsetTop - 100) {
                    current = section;
                }
            }
            setActiveSection(current);
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        
        // Final Reveal logic
        const revealElements = document.querySelectorAll('.reveal');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
        
        revealElements.forEach(el => observer.observe(el));
        
        return () => {
            window.removeEventListener('scroll', handleScroll);
            observer.disconnect();
        };
    }, []);

    return (
        <div className="app-main">
            <Navbar 
                scrolled={scrolled} 
                menuOpen={menuOpen} 
                setMenuOpen={setMenuOpen} 
                activeSection={activeSection} 
                theme={theme} 
                setTheme={setTheme} 
            />

            <Hero />
            <Ticker />
            <About />
            <Products />
            <Features />
            <Process />
            <Contact formSent={formSent} setFormSent={setFormSent} />
            
            <Footer />

            {/* TOAST Notification */}
            <div className={`toast ${formSent ? 'show' : ''}`}>
                <svg viewBox="0 0 24 24" fill="none" stroke="#4ade80" strokeWidth="2"><path d="M9 12l2 2 4-4"/><circle cx="12" cy="12" r="10"/></svg>
                <span>Enquiry sent! We'll contact you soon.</span>
            </div>

            {/* SCROLL TO TOP */}
            <button 
                className={`scroll-top ${scrolled ? 'visible' : ''}`} 
                onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}
                aria-label="Scroll to top"
            >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M18 15l-6-6-6 6"/></svg>
            </button>
        </div>
    );
}

export default App;
