import './FeaturesGrid.scss';
import { Database, Zap, Lock, Globe, LineChart, Users } from 'lucide-react';

const features = [
  {
    icon: <Database size={24} />,
    title: 'Custom Data Models',
    description: 'Build robust data architectures that map exactly to your unique business processes.'
  },
  {
    icon: <Zap size={24} />,
    title: 'Real-time Sync',
    description: 'Bi-directional syncing ensures your data is always up-to-date across all platforms.'
  },
  {
    icon: <Lock size={24} />,
    title: 'Enterprise Security',
    description: 'Bank-grade encryption, SSO, and granular role-based access control out of the box.'
  },
  {
    icon: <Globe size={24} />,
    title: 'Global Infrastructure',
    description: 'Low-latency edge networks deployed across 30+ regions for lightning-fast speeds.'
  },
  {
    icon: <LineChart size={24} />,
    title: 'Advanced Analytics',
    description: 'Build complex reports and visually stunning dashboards with a few clicks.'
  },
  {
    icon: <Users size={24} />,
    title: 'Multi-player Mode',
    description: 'Collaborate with your team in real-time, right inside the platform.'
  }
];

export default function FeaturesGrid() {
  return (
    <section className="features-section">
      <div className="container">
        <div className="features-header">
          <h2>Everything you need to scale</h2>
          <p>AuraCRM provides the building blocks for modern revenue teams.</p>
        </div>
        
        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <div className="feature-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
