import { useState } from 'react';
import Button from '../base/Button';
import Tag from '../base/Tag';

const Contact = ({ formSent, setFormSent }) => {
    const [loading, setLoading] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            setFormSent(true);
            e.target.reset();
            setTimeout(() => setFormSent(false), 3500);
        }, 1200);
    };

    return (
        <section className="contact" id="contact">
            <div className="container">
                <div className="contact-grid">
                    <div className="contact-info reveal">
                        <Tag>Get In Touch</Tag>
                        <h2 className="section-title">Request a Quote or<br/>Ask Our Experts</h2>
                        <p className="section-desc">We're here to help you find the perfect adhesive solution. Reach out for bulk pricing, product inquiries, or technical advice.</p>
                        <div className="contact-details">
                            <div className="contact-item">
                                <div className="contact-icon"><svg viewBox="0 0 24 24" fill="none" stroke="#FF6B00" strokeWidth="2"><path d="M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3.1 19.5 19.5 0 01-6-6 19.8 19.8 0 01-3-8.6A2 2 0 014.1 2h3a2 2 0 012 1.7c.1 1.2.4 2.3.9 3.4a2 2 0 01-.5 2.1l-1.3 1.3a16 16 0 006 6l1.3-1.3a2 2 0 012.1-.5c1.1.4 2.2.8 3.4.9A2 2 0 0122 16.9z"/></svg></div>
                                <div><span className="contact-label">Phone</span><a href="tel:+919876543210" className="contact-val">+91 98765 43210</a></div>
                            </div>
                            <div className="contact-item">
                                <div className="contact-icon"><svg viewBox="0 0 24 24" fill="none" stroke="#FF6B00" strokeWidth="2"><path d="M4 4h16a2 2 0 012 2v12a2 2 0 01-2 2H4a2 2 0 01-2-2V6a2 2 0 012-2z"/><polyline points="22,6 12,13 2,6"/></svg></div>
                                <div><span className="contact-label">Email</span><a href="mailto:info@powerstickadhesive.com" className="contact-val">info@powerstickadhesive.com</a></div>
                            </div>
                            <div className="contact-item">
                                <div className="contact-icon"><svg viewBox="0 0 24 24" fill="none" stroke="#FF6B00" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg></div>
                                <div><span className="contact-label">Address</span><span className="contact-val">Ahmedabad, Gujarat, India – 380001</span></div>
                            </div>
                        </div>
                    </div>
                    <div className="contact-form-wrap reveal">
                        <form className="contact-form" onSubmit={handleSubmit}>
                            <div className="form-row">
                                <div className="form-group">
                                    <label htmlFor="name">Full Name</label>
                                    <input type="text" id="name" placeholder="Your name" required />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="phone">Phone Number</label>
                                    <input type="tel" id="phone" placeholder="+91 00000 00000" required />
                                </div>
                            </div>
                            <div className="form-group">
                                <label htmlFor="email">Email Address</label>
                                <input type="email" id="email" placeholder="your@email.com" />
                            </div>
                            <div className="form-group">
                                <label htmlFor="product">Product Interest</label>
                                <select id="product">
                                    <option value="">Select a product category</option>
                                    <option>Instant Adhesive / Cyanoacrylate</option>
                                    <option>Gel Glue</option>
                                    <option>Industrial Adhesive</option>
                                    <option>PVC Solvent Cement</option>
                                    <option>CPVC Solvent Cement</option>
                                    <option>502 Super Glue</option>
                                    <option>Other / Bulk Order</option>
                                </select>
                            </div>
                            <div className="form-group">
                                <label htmlFor="message">Message / Requirements</label>
                                <textarea id="message" rows="4" placeholder="Tell us about your requirements, quantity needed..."></textarea>
                            </div>
                            <Button type="submit" variant="primary" fullWidth disabled={loading}>
                                {loading ? 'Sending...' : 'Send Enquiry'}
                                {!loading && <svg className="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/></svg>}
                            </Button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
