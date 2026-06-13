import Header from '../components/Header';
import Hero from '../components/Hero';
import WorkflowDiagram from '../components/WorkflowDiagram';
import FeaturesGrid from '../components/FeaturesGrid';
import Testimonials from '../components/Testimonials';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <div className="home-page">
      <Header />
      <main>
        <Hero />
        <WorkflowDiagram />
        <FeaturesGrid />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
}
