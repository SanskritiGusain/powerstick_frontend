import { FEATURES_DATA } from '../../constants/siteData';
import Tag from '../base/Tag';
import FeatureCard from '../ui/FeatureCard';

const Features = () => {
    return (
        <section className="features" id="features">
            <div className="features-bg"><div className="features-glow"></div></div>
            <div className="container">
                <div className="section-header reveal">
                    <Tag variant="light">Why Choose Us</Tag>
                    <h2 className="section-title light-title">The PowerStick Advantage</h2>
                    <p className="section-sub light-sub">What sets us apart from the competition</p>
                </div>
                <div className="features-grid">
                    {FEATURES_DATA.map((f, i) => (
                        <FeatureCard key={i} feature={f} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;
