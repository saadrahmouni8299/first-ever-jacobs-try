import { whyCards } from '../data';

const WhyUs = () => {
  return (
    <section className="why-section">
      <div className="why-bg"></div>
      <div className="why-inner">
        <div className="why-eyebrow">Why Choose Us</div>
        <h2 className="why-title">The <span>Pentrent</span> Difference</h2>
        <p className="why-sub">Everything you need. Nothing you don't.</p>
        <div className="why-cards">
          {whyCards.map((card, index) => (
            <div key={index} className="why-card">
              <div className="why-icon">{card.icon}</div>
              <div className="why-card-title">{card.title}</div>
              <div className="why-card-desc">{card.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyUs;