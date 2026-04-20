import { Star } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      quote: "Saved me 25,000 points on one trip! I never knew partner airlines had such better availability.",
      name: "Sarah J.",
      role: "Frequent Traveler"
    },
    {
      quote: "The interface is incredible. What used to take me hours across multiple tabs now takes seconds.",
      name: "Michael T.",
      role: "Business Consultant"
    },
    {
      quote: "Finally, a tool that demystifies flight rewards. Finding business class seats is actually possible now.",
      name: "Elena R.",
      role: "Digital Nomad"
    }
  ];

  return (
    <section className="section" id="testimonials" data-header-theme="dark" style={{ backgroundColor: 'var(--color-surface)' }}>
      <div className="container">
        <h2 className="text-center" style={{ fontSize: 'clamp(2rem, 4vw, 2.5rem)', fontWeight: 700, marginBottom: '4rem' }}>
          What Our Users Say
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, idx) => (
            <div key={idx} className="card flex flex-col gap-4">
              <div className="flex gap-1 text-primary">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} size={20} fill="currentColor" />
                ))}
              </div>
              <p style={{ fontSize: '1.125rem', fontStyle: 'italic', flexGrow: 1 }}>"{testimonial.quote}"</p>
              <div>
                <p style={{ fontWeight: 600 }}>{testimonial.name}</p>
                <p className="text-muted" style={{ fontSize: '0.875rem' }}>{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
