import { useEffect, useRef, useState } from 'react';

/**
 * Animated number counter component for stats.
 */
const StatItem = ({ target, label, suffix }) => {
    const [count, setCount] = useState(0);
    const [animated, setAnimated] = useState(false);
    const ref = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting && !animated) {
                setAnimated(true);
                let current = 0;
                const step = target / 50;
                const timer = setInterval(() => {
                    current += step;
                    if (current >= target) {
                        current = target;
                        clearInterval(timer);
                    }
                    setCount(Math.floor(current));
                }, 30);
            }
        }, { threshold: 0.5 });
        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, [animated, target]);

    return (
        <div className="stat-item" ref={ref}>
            <span className="stat-num">{count}{suffix && <sup>{suffix}</sup>}</span>
            <span className="stat-label">{label}</span>
        </div>
    );
};

export default StatItem;
