import Header from '../components/Header';
import Footer from '../components/Footer';

export default function Platform() {
  return (
    <div className="page-wrapper">
      <Header />
      <main className="page-content container" style={{ padding: '80px 16px', minHeight: '60vh' }}>
        <h1 style={{ fontSize: '3.5rem', marginBottom: '24px' }}>The AuraCRM Platform</h1>
        <p style={{ fontSize: '1.25rem', color: 'var(--text-muted)', maxWidth: '700px', lineHeight: 1.6 }}>
          Under the hood, AuraCRM is powered by a high-performance graph database designed specifically for revenue data. Our platform allows you to construct any business model without writing a single line of code.
        </p>
        
        <div style={{ marginTop: '64px', display: 'grid', gap: '32px', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' }}>
          <div style={{ padding: '32px', border: '1px solid var(--border-color)', borderRadius: '12px' }}>
            <h3 style={{ marginBottom: '16px' }}>Extensible Objects</h3>
            <p style={{ color: 'var(--text-muted)' }}>Create custom objects to represent anything from standard Deals and Contacts, to custom entities like Hardware Deployments or API Keys.</p>
          </div>
          <div style={{ padding: '32px', border: '1px solid var(--border-color)', borderRadius: '12px' }}>
            <h3 style={{ marginBottom: '16px' }}>Workflow Automation</h3>
            <p style={{ color: 'var(--text-muted)' }}>Build complex logic trees that trigger on data changes, webhooks, or schedules. Automate the busywork and let your team focus on selling.</p>
          </div>
          <div style={{ padding: '32px', border: '1px solid var(--border-color)', borderRadius: '12px' }}>
            <h3 style={{ marginBottom: '16px' }}>API First</h3>
            <p style={{ color: 'var(--text-muted)' }}>Everything you can do in the UI, you can do via our GraphQL API. Seamlessly integrate AuraCRM into your existing internal tools.</p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
