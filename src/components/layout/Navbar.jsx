import { NAV_LINKS } from '../../constants/siteData';

const Navbar = ({ scrolled, menuOpen, setMenuOpen, activeSection, theme, setTheme }) => {
    return (
        <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
            <div className="nav-container">
                <a href="#home" className="nav-logo">
                    <div className="logo-icon">
                        <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                            <circle cx="16" cy="16" r="15" stroke="#FF6B00" strokeWidth="2"/>
                            <path d="M10 22 L16 8 L22 22" stroke="#FF6B00" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                            <path d="M12 18 L20 18" stroke="#FF6B00" strokeWidth="2" strokeLinecap="round"/>
                        </svg>
                    </div>
                    <span className="logo-text">Power<span>Stick</span></span>
                </a>
                <ul className={`nav-links ${menuOpen ? 'mobile-open' : ''}`}>
                    {NAV_LINKS.map(sec => (
                        <li key={sec}>
                            <a 
                                href={`#${sec}`} 
                                className={`nav-link ${activeSection === sec ? 'active' : ''}`}
                                onClick={() => setMenuOpen(false)}
                            >
                                {sec.charAt(0).toUpperCase() + sec.slice(1).replace('about', 'About Us').replace('features', 'Why Us')}
                            </a>
                        </li>
                    ))}
                </ul>
                <a href="#contact" className="nav-cta">Get a Quote</a>
                <button 
                    className="theme-toggle" 
                    onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                    aria-label="Toggle Theme"
                    style={{
                        background: 'none',
                        border: '1.5px solid var(--border-color)',
                        width: '40px',
                        height: '40px',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                        color: 'var(--orange)',
                        marginLeft: '12px'
                    }}
                >
                    {theme === 'dark' ? (
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>
                    ) : (
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
                    )}
                </button>
                <button className={`hamburger ${menuOpen ? 'open' : ''}`} onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle Menu">
                    <span></span><span></span><span></span>
                </button>
            </div>
        </nav>
    );
};

export default Navbar;
