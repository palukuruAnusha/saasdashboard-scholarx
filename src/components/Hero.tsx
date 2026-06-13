import './Hero.scss';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="hero-section">
      <div className="container hero-container">
        <div className="hero-badge">
          <span>Explore GTM frameworks from operators like Elena Verna</span>
          <ArrowRight size={16} />
        </div>
        
        <h1 className="hero-title">
          The revenue platform<br />engineered for scale.
        </h1>
        
        <p className="hero-subtitle">
          AuraCRM is the AI platform that builds pipeline, accelerates every deal,<br />and compounds revenue around the clock.
        </p>
        
        <div className="hero-actions">
          <button className="btn-primary btn-lg">Start for free</button>
          <button className="btn-secondary btn-lg">Talk to sales</button>
        </div>
      </div>
    </section>
  );
}
