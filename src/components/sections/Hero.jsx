import Button from '../base/Button';
import Particles from '../ui/Particles';
import StatItem from '../ui/StatItem';

const Hero = () => {
    return (
        <section className="hero" id="home">
            <div className="hero-bg">
                <Particles />
                <img src="/hero.png" alt="PowerStick adhesive products" className="hero-img" />
                <div className="hero-overlay"></div>
            </div>
            <div className="hero-content">
                <div className="hero-badge">
                    <span className="badge-dot"></span>
                    Trusted Since 2020 · 500+ Products
                </div>
                <h1 className="hero-title">
                    Bond That <br/>
                    <span className="gradient-text">Never Breaks</span>
                </h1>
                <p className="hero-desc">
                    Premium industrial-grade adhesives engineered for professionals. From instant glue to industrial-strength solvent cement — we have the perfect bond for every application.
                </p>
                <div className="hero-actions">
                    <Button href="#products" variant="primary">
                        Explore Products
                        <svg className="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                    </Button>
                    <Button href="#contact" variant="ghost">Contact Us</Button>
                </div>
                <div className="hero-stats">
                    <StatItem target={500} label="Products" suffix="+" />
                    <div className="stat-divider"></div>
                    <StatItem target={10000} label="Happy Clients" suffix="+" />
                    <div className="stat-divider"></div>
                    <StatItem target={4} label="Years Trust" suffix="+" />
                </div>
            </div>
            <div className="hero-scroll-indicator">
                <div className="scroll-wheel"></div>
            </div>
        </section>
    );
};

export default Hero;
