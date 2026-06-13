import './Testimonials.scss';

const testimonials = [
  {
    quote: "AuraCRM has completely transformed how our go-to-market team operates. The AI-driven insights have accelerated our deal velocity by 40%.",
    author: "Elena Verna",
    role: "Head of Growth",
    company: "Amplitude"
  },
  {
    quote: "The ability to customize data models without engineering help is a game changer. We mapped our complex workflows in days, not months.",
    author: "Alex Davis",
    role: "VP of Sales",
    company: "Vercel"
  },
  {
    quote: "Finally, a CRM that feels like modern software. It's blazing fast, intuitive, and the multi-player collaboration features are best-in-class.",
    author: "Sarah Jenkins",
    role: "Revenue Operations",
    company: "Stripe"
  }
];

export default function Testimonials() {
  return (
    <section className="testimonials-section">
      <div className="container">
        <h2 className="section-title">Loved by operators everywhere</h2>
        
        <div className="testimonials-grid">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="testimonial-card">
              <div className="quote">"{testimonial.quote}"</div>
              <div className="author-info">
                <div className="avatar">{testimonial.author.charAt(0)}</div>
                <div className="details">
                  <div className="name">{testimonial.author}</div>
                  <div className="role">{testimonial.role}, {testimonial.company}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
