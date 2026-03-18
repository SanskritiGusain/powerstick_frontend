import { NAV_LINKS } from '../../constants/siteData';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-top">
                <div className="container footer-grid">
                    <div className="footer-brand">
                        <a href="#home" className="nav-logo footer-logo">
                            <div className="logo-icon">
                                <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                                    <circle cx="16" cy="16" r="15" stroke="#FF6B00" strokeWidth="2"/>
                                    <path d="M10 22 L16 8 L22 22" stroke="#FF6B00" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                                    <path d="M12 18 L20 18" stroke="#FF6B00" strokeWidth="2" strokeLinecap="round"/>
                                </svg>
                            </div>
                            <span className="logo-text">Power<span>Stick</span></span>
                        </a>
                        <p className="footer-desc">Shree Ram Enterprise — Your trusted wholesale partner for premium adhesive solutions. Serving Pan-India since 2020.</p>
                    </div>
                    <div className="footer-links-col">
                        <h4>Quick Links</h4>
                        <ul>
                            {NAV_LINKS.map(sec => (
                                <li key={sec}><a href={`#${sec}`}>{sec.charAt(0).toUpperCase() + sec.slice(1).replace('about', 'About Us')}</a></li>
                            ))}
                        </ul>
                    </div>
                    <div className="footer-links-col">
                        <h4>Products</h4>
                        <ul>
                            <li>Instant Adhesive</li>
                            <li>Gel Glue</li>
                            <li>Solvent Cement</li>
                            <li>Industrial Glue</li>
                        </ul>
                    </div>
                    <div className="footer-links-col">
                        <h4>Contact</h4>
                        <ul className="footer-contact">
                            <li>📍 Ahmedabad, Gujarat</li>
                            <li>📞 +91 98765 43210</li>
                            <li>✉️ info@powerstick.com</li>
                        </ul>
                    </div>
                </div>
            </div>
            <div className="footer-bottom">
                <div className="container" style={{display: 'flex', justifyContent: 'space-between', width: '100%'}}>
                    <p>© 2024 PowerStick Adhesive · Shree Ram Enterprise.</p>
                    <p className="footer-legal">GST Registered · MSME Certified</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
