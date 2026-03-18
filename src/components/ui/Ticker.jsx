import { TICKER_ITEMS } from '../../constants/siteData';

const Ticker = () => {
    return (
        <div className="ticker-wrap">
            <div className="ticker-track">
                {TICKER_ITEMS.map((text, i) => (
                    <span key={i}>{text}</span>
                ))}
                {/* Duplicate for seamless loop */}
                {TICKER_ITEMS.map((text, i) => (
                    <span key={`dup-${i}`}>{text}</span>
                ))}
            </div>
        </div>
    );
};

export default Ticker;
