import { PRODUCTS_DATA } from '../../constants/siteData';
import Button from '../base/Button';
import Tag from '../base/Tag';
import ProductCard from '../ui/ProductCard';

const Products = () => {
    return (
        <section className="products" id="products">
            <div className="container">
                <div className="section-header reveal">
                    <Tag>Our Products</Tag>
                    <h2 className="section-title">Industrial-Grade Adhesive Solutions</h2>
                    <p className="section-sub">Every product engineered for maximum performance, reliability, and ease of use.</p>
                </div>
                <div className="products-grid">
                    {PRODUCTS_DATA.map((p, i) => (
                        <ProductCard key={i} product={p} index={i} />
                    ))}
                </div>
                <div className="products-cta reveal">
                    <p>Looking for a specific product or bulk pricing?</p>
                    <Button href="#contact" variant="primary">View All Products & Request Quote</Button>
                </div>
            </div>
        </section>
    );
};

export default Products;
