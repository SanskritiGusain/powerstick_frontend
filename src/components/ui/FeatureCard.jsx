import { useRef } from 'react';

const FeatureCard = ({ feature }) => {
    const cardRef = useRef(null);

    const handleMouseMove = (e) => {
        const card = cardRef.current;
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const halfW = rect.width / 2;
        const halfH = rect.height / 2;
        const rotateX = ((y - halfH) / halfH) * -4;
        const rotateY = ((x - halfW) / halfW) * 4;
        card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
    };

    const handleMouseLeave = () => {
        cardRef.current.style.transform = '';
    };

    return (
        <div 
            ref={cardRef} 
            className="feature-card reveal"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
        >
            <div className="feature-icon">{feature.icon}</div>
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
        </div>
    );
};

export default FeatureCard;
