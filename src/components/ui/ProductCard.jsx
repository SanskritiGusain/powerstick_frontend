import { useRef } from 'react';

const ProductCard = ({ product, index }) => {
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
        card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
    };

    const handleMouseLeave = () => {
        cardRef.current.style.transform = '';
    };

    return (
        <div 
            ref={cardRef} 
            className={`product-card ${index === 1 ? 'featured-card' : ''} reveal`} 
            data-index={index}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
        >
            <div className="product-img-wrap">
                <img src={product.img} alt={product.name} className="product-img" />
                {product.badge && <div className={`product-badge ${product.badgeClass || ''}`}>{product.badge}</div>}
            </div>
            <div className="product-info">
                <span className="product-category">{product.category}</span>
                <h3 className="product-name">{product.name}</h3>
                <p className="product-desc">{product.desc}</p>
                <a href="#contact" className="product-btn">Enquire Now →</a>
            </div>
        </div>
    );
};

export default ProductCard;
