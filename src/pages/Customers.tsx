import Header from '../components/Header';
import Footer from '../components/Footer';

export default function Customers() {
  return (
    <div className="page-wrapper">
      <Header />
      <main className="page-content container" style={{ padding: '80px 16px', minHeight: '60vh' }}>
        <h1 style={{ fontSize: '3.5rem', marginBottom: '24px', textAlign: 'center' }}>Customer Stories</h1>
        <p style={{ fontSize: '1.25rem', color: 'var(--text-muted)', maxWidth: '700px', margin: '0 auto 64px auto', textAlign: 'center' }}>
          See how the fastest growing companies are scaling their revenue operations with AuraCRM.
        </p>
        
        <div style={{ display: 'grid', gap: '32px', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))' }}>
          
          <div style={{ padding: '40px', background: 'var(--bg-subtle)', borderRadius: '16px', border: '1px solid var(--border-light)' }}>
            <div style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '16px' }}>Vercel</div>
            <p style={{ color: 'var(--text-muted)', marginBottom: '24px', lineHeight: 1.6 }}>
              "AuraCRM allowed us to map our complex sales motions into an intuitive interface that our reps actually want to use. We saw a 3x increase in CRM adoption within the first month."
            </p>
            <a href="#" style={{ color: 'var(--primary-color)', fontWeight: 600 }}>Read case study &rarr;</a>
          </div>

          <div style={{ padding: '40px', background: 'var(--bg-subtle)', borderRadius: '16px', border: '1px solid var(--border-light)' }}>
            <div style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '16px' }}>Amplitude</div>
            <p style={{ color: 'var(--text-muted)', marginBottom: '24px', lineHeight: 1.6 }}>
              "The speed and flexibility of AuraCRM is unmatched. We moved from a legacy CRM and immediately noticed a difference in how quickly we could iterate on our go-to-market strategies."
            </p>
            <a href="#" style={{ color: 'var(--primary-color)', fontWeight: 600 }}>Read case study &rarr;</a>
          </div>

          <div style={{ padding: '40px', background: 'var(--bg-subtle)', borderRadius: '16px', border: '1px solid var(--border-light)' }}>
            <div style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '16px' }}>Stripe</div>
            <p style={{ color: 'var(--text-muted)', marginBottom: '24px', lineHeight: 1.6 }}>
              "With AuraCRM's API, we were able to build deeply integrated internal tools that sync perfectly with our billing infrastructure. It's the ultimate developer-friendly CRM."
            </p>
            <a href="#" style={{ color: 'var(--primary-color)', fontWeight: 600 }}>Read case study &rarr;</a>
          </div>

        </div>
      </main>
      <Footer />
    </div>
  );
}
