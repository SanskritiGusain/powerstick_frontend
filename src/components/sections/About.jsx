import Button from '../base/Button';
import Tag from '../base/Tag';

const About = () => {
    return (
        <section className="about" id="about">
            <div className="container">
                <div className="about-grid">
                    <div className="about-visual reveal">
                        <div className="about-card-stack">
                            <div className="about-img-wrap">
                                <img src="/product1.png" alt="Instant Adhesive" className="about-img" />
                                <div className="about-img-glow"></div>
                            </div>
                            <div className="about-badge-floating">
                                <span className="badge-num">2020</span>
                                <span className="badge-sub">Est. Year</span>
                            </div>
                            <div className="about-badge-floating about-badge-2">
                                <svg viewBox="0 0 24 24" fill="#FF6B00" width="22" height="22"><path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z"/></svg>
                                <span>Top Rated</span>
                            </div>
                        </div>
                    </div>
                    <div className="about-text reveal">
                        <Tag>About Us</Tag>
                        <h2 className="section-title">Your Trusted Adhesive Partner Since 2020</h2>
                        <p className="section-desc">
                            We are <strong>Shree Ram Enterprise</strong> — a leading wholesale trader and retailer of premium adhesive solutions from Ahmedabad, Gujarat. We supply high-quality industrial and consumer adhesives across India.
                        </p>
                        <ul className="about-list">
                            {[
                                "Authorized wholesale trader of premium adhesive brands",
                                "Wide range: instant adhesive, gel glue, solvent cement & more",
                                "Serving industries: plumbing, construction, electronics",
                                "Bulk orders with competitive pricing & fast delivery"
                            ].map((item, i) => (
                                <li key={i}>
                                    <div className="list-icon"><svg viewBox="0 0 24 24" fill="none" stroke="#FF6B00" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg></div>
                                    {item}
                                </li>
                            ))}
                        </ul>
                        <Button href="#contact" variant="primary">Talk to an Expert</Button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
