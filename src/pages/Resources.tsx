import Header from '../components/Header';
import Footer from '../components/Footer';

export default function Resources() {
  return (
    <div className="page-wrapper">
      <Header />
      <main className="page-content container" style={{ padding: '80px 16px', minHeight: '60vh' }}>
        <h1 style={{ fontSize: '3.5rem', marginBottom: '24px', textAlign: 'center' }}>Resources & Guides</h1>
        <p style={{ fontSize: '1.25rem', color: 'var(--text-muted)', maxWidth: '700px', margin: '0 auto 64px auto', textAlign: 'center' }}>
          Everything you need to master AuraCRM and scale your revenue operations.
        </p>
        
        <div style={{ display: 'grid', gap: '32px', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' }}>
          
          <div style={{ padding: '32px', border: '1px solid var(--border-light)', borderRadius: '16px', background: 'white', boxShadow: 'var(--shadow-sm)' }}>
            <div style={{ padding: '4px 12px', background: 'var(--node-purple)', color: 'var(--node-purple-border)', borderRadius: '999px', display: 'inline-block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '16px' }}>Documentation</div>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '16px' }}>API Reference</h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: '24px', lineHeight: 1.6 }}>
              Comprehensive guides to our GraphQL API, webhooks, and custom object schemas.
            </p>
            <a href="#" style={{ color: 'var(--primary-color)', fontWeight: 600 }}>View Docs &rarr;</a>
          </div>

          <div style={{ padding: '32px', border: '1px solid var(--border-light)', borderRadius: '16px', background: 'white', boxShadow: 'var(--shadow-sm)' }}>
            <div style={{ padding: '4px 12px', background: 'var(--node-green)', color: 'var(--node-green-border)', borderRadius: '999px', display: 'inline-block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '16px' }}>Blog</div>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '16px' }}>The PLG Playbook</h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: '24px', lineHeight: 1.6 }}>
              Learn how product-led growth companies structure their GTM data models.
            </p>
            <a href="#" style={{ color: 'var(--primary-color)', fontWeight: 600 }}>Read Article &rarr;</a>
          </div>

          <div style={{ padding: '32px', border: '1px solid var(--border-light)', borderRadius: '16px', background: 'white', boxShadow: 'var(--shadow-sm)' }}>
            <div style={{ padding: '4px 12px', background: 'var(--node-blue)', color: 'var(--node-blue-border)', borderRadius: '999px', display: 'inline-block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '16px' }}>Community</div>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '16px' }}>Developer Forum</h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: '24px', lineHeight: 1.6 }}>
              Join thousands of developers building the next generation of revenue tools.
            </p>
            <a href="#" style={{ color: 'var(--primary-color)', fontWeight: 600 }}>Join Discord &rarr;</a>
          </div>

        </div>
      </main>
      <Footer />
    </div>
  );
}
