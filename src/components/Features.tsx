import { Compass, PiggyBank, Search, Zap } from 'lucide-react';

const Features = () => {
  const features = [
    {
      icon: <Compass size={32} className="text-primary" />,
      title: 'Compare Multiple Airlines',
      description: 'View reward options across airlines instantly. Know exactly how many points you need.'
    },
    {
      icon: <PiggyBank size={32} className="text-primary" />,
      title: 'Save Points',
      description: 'Find optimal routes that cost fewer miles, keeping your balance higher for longer.'
    },
    {
      icon: <Search size={32} className="text-primary" />,
      title: 'Smart Search',
      description: 'Discover hidden reward opportunities and partner airline redemptions easily.'
    },
    {
      icon: <Zap size={32} className="text-primary" />,
      title: 'Fast Results',
      description: 'Get results in seconds. No more waiting minutes for reward availability searches.'
    }
  ];

  return (
    <section className="section" id="features" data-header-theme="dark" style={{ backgroundColor: 'var(--color-surface)' }}>
      <div className="container">
        <div className="text-center" style={{ marginBottom: '4rem' }}>
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 2.5rem)', fontWeight: 700, marginBottom: '1rem' }}>Unlock the Value of Your Points</h2>
          <p className="text-muted" style={{ fontSize: '1.25rem', maxWidth: '600px', margin: '0 auto' }}>
            We've built the most comprehensive tool to help you maximize your travel rewards effortlessly.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, idx) => (
            <div key={idx} className="card flex flex-col gap-4 text-center items-center" style={{ padding: '2rem 1.5rem', transition: 'transform 0.2s, box-shadow 0.2s', cursor: 'default' }} onMouseOver={(e) => { e.currentTarget.style.transform = 'translateY(-5px)'; e.currentTarget.style.boxShadow = 'var(--shadow-lg)'; }} onMouseOut={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'var(--shadow-md)'; }}>
              {feature.title === 'Compare Multiple Airlines' ? (
                <div className="ticker-container" style={{ marginBottom: '1rem' }}>
                  <div className="ticker-wrapper">
                    {['Emirates', 'Qatar Airways', 'Delta', 'Singapore Airlines', 'Lufthansa', 'United', 'British Airways', 'Emirates', 'Qatar Airways', 'Delta', 'Singapore Airlines', 'Lufthansa', 'United', 'British Airways'].map((airline, i) => (
                      <span key={i} className="ticker-item">{airline}</span>
                    ))}
                  </div>
                </div>
              ) : feature.title === 'Save Points' ? (
                <div className="coin-drop-container" style={{ marginBottom: '1rem' }}>
                  <div className="coin coin-1"></div>
                  <div className="coin coin-2"></div>
                  <div className="coin coin-3"></div>
                  <PiggyBank size={32} className="piggy-icon" />
                </div>
              ) : feature.title === 'Smart Search' ? (
                <div className="searching-lens-container" style={{ marginBottom: '1rem' }}>
                  <div className="radar-pulse"></div>
                  <Search size={32} className="lens-icon" />
                </div>
              ) : feature.title === 'Fast Results' ? (
                <div className="fast-results-container" style={{ marginBottom: '1rem' }}>
                  <div className="particle p1"></div>
                  <div className="particle p2"></div>
                  <div className="particle p3"></div>
                  <Zap size={32} className="piggy-icon" />
                </div>
              ) : (
                <div style={{ backgroundColor: 'var(--color-primary-light)', padding: '1rem', borderRadius: 'var(--radius-full)', marginBottom: '1rem' }}>
                  {feature.icon}
                </div>
              )}
              <h3 style={{ fontSize: '1.25rem', fontWeight: 600 }}>{feature.title}</h3>
              <p className="text-muted">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
