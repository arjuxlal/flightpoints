const CTA = () => {
  return (
    <section className="cta-section section" id="cta" data-header-theme="black">
      <div className="cta-overlay" />
      <div className="container cta-content text-center flex flex-col items-center gap-6">
        <h2 style={{ fontSize: 'clamp(2.5rem, 5vw, 3.5rem)', fontWeight: 800, color: 'white', lineHeight: 1.1 }}>
          Ready to travel <br />
          <span className="text-primary italic">smarter?</span>
        </h2>
        <p style={{ fontSize: '1.25rem', maxWidth: '600px', opacity: 1, color: 'rgba(255, 255, 255, 0.9)' }}>
          Join <strong>10,000+</strong> smart travelers who maximize their rewards and fly further for less.
        </p>
        <button className="btn-secondary" style={{ marginTop: '1.5rem', padding: '1rem 2.5rem', fontSize: '1.125rem', borderRadius: '50px' }}>
          Get Started
        </button>
      </div>
    </section>
  );
};

export default CTA;
