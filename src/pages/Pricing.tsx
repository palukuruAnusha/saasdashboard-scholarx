import Header from '../components/Header';
import Footer from '../components/Footer';

export default function Pricing() {
  return (
    <div className="page-wrapper">
      <Header />
      <main className="page-content container" style={{ padding: '80px 16px', minHeight: '60vh', textAlign: 'center' }}>
        <h1 style={{ fontSize: '3.5rem', marginBottom: '24px' }}>Simple, transparent pricing</h1>
        <p style={{ fontSize: '1.25rem', color: 'var(--text-muted)', maxWidth: '700px', margin: '0 auto 64px auto' }}>
          Start for free and scale as your team grows. No hidden fees.
        </p>
        
        <div style={{ display: 'grid', gap: '32px', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', textAlign: 'left' }}>
          <div style={{ padding: '40px 32px', border: '1px solid var(--border-color)', borderRadius: '16px' }}>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '8px' }}>Starter</h3>
            <div style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '24px' }}>$0<span style={{ fontSize: '1rem', color: 'var(--text-muted)', fontWeight: 400 }}>/mo</span></div>
            <p style={{ color: 'var(--text-muted)', marginBottom: '32px' }}>Perfect for founders and small teams getting started.</p>
            <button className="btn-secondary" style={{ width: '100%', marginBottom: '32px' }}>Get Started</button>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '12px', color: 'var(--text-muted)' }}>
              <li>✓ Up to 3 users</li>
              <li>✓ Basic pipeline management</li>
              <li>✓ 1,000 records</li>
              <li>✓ Community support</li>
            </ul>
          </div>
          
          <div style={{ padding: '40px 32px', border: '2px solid var(--primary-color)', borderRadius: '16px', position: 'relative' }}>
            <div style={{ position: 'absolute', top: '-12px', left: '50%', transform: 'translateX(-50%)', background: 'var(--primary-color)', color: 'white', padding: '4px 12px', borderRadius: '999px', fontSize: '0.8rem', fontWeight: 700 }}>MOST POPULAR</div>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '8px' }}>Pro</h3>
            <div style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '24px' }}>$49<span style={{ fontSize: '1rem', color: 'var(--text-muted)', fontWeight: 400 }}>/user/mo</span></div>
            <p style={{ color: 'var(--text-muted)', marginBottom: '32px' }}>Everything you need to scale your revenue operations.</p>
            <button className="btn-primary" style={{ width: '100%', marginBottom: '32px' }}>Start 14-day trial</button>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '12px', color: 'var(--text-muted)' }}>
              <li>✓ Unlimited users</li>
              <li>✓ Advanced automation workflows</li>
              <li>✓ 100,000 records</li>
              <li>✓ Priority email support</li>
              <li>✓ Custom fields & objects</li>
            </ul>
          </div>
          
          <div style={{ padding: '40px 32px', border: '1px solid var(--border-color)', borderRadius: '16px' }}>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '8px' }}>Enterprise</h3>
            <div style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '24px' }}>Custom</div>
            <p style={{ color: 'var(--text-muted)', marginBottom: '32px' }}>For large organizations with complex compliance needs.</p>
            <button className="btn-secondary" style={{ width: '100%', marginBottom: '32px' }}>Contact Sales</button>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '12px', color: 'var(--text-muted)' }}>
              <li>✓ SAML SSO</li>
              <li>✓ Dedicated success manager</li>
              <li>✓ Unlimited records</li>
              <li>✓ 24/7 phone support</li>
              <li>✓ Custom SLAs</li>
            </ul>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
