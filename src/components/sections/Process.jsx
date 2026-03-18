import { PROCESS_STEPS } from '../../constants/siteData';
import Tag from '../base/Tag';

const Process = () => {
    return (
        <section className="process">
            <div className="container">
                <div className="section-header reveal">
                    <Tag>How It Works</Tag>
                    <h2 className="section-title">Order in 3 Simple Steps</h2>
                </div>
                <div className="process-steps">
                    {PROCESS_STEPS.map((step, i) => (
                        <div key={i} style={{display: 'contents'}}>
                            <div className="step reveal">
                                <div className="step-num">{step.num}</div>
                                <div className="step-content">
                                    <h3>{step.title}</h3>
                                    <p>{step.desc}</p>
                                </div>
                            </div>
                            {i < PROCESS_STEPS.length - 1 && <div className="step-arrow">→</div>}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Process;
