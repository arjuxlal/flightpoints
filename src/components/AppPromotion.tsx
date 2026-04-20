import { Calendar, Filter, Infinity, Layers, Apple, Play } from 'lucide-react';

const AppPromotion = () => {
  const features = [
    {
      icon: <Calendar size={24} className="text-primary" />,
      title: 'Full Year Availability',
      description: 'Plan flights up to 12 months in advance with live data.'
    },
    {
      icon: <Filter size={24} className="text-primary" />,
      title: 'Advanced Filters',
      description: 'Find the best reward seats instantly with smart AI filtering.'
    },
    {
      icon: <Infinity size={24} className="text-primary" />,
      title: 'Unlimited Search',
      description: 'Explore every partner program without limits or hidden fees.'
    },
    {
      icon: <Layers size={24} className="text-primary" />,
      title: 'Cross-Device Sync',
      description: 'Your searches and alerts perfectly synced across all devices.'
    }
  ];

  return (
    <section id="app-promo" data-header-theme="dark" className="section app-promotion">
      <div className="container">
        <div className="promo-grid">
          {/* Left Side: Mockup */}
          <div className="app-mockup-container">
            <img src="/app-mockup.png" alt="Flightpoints Mobile App" loading="lazy" />
          </div>

          {/* Right Side: Content */}
          <div className="flex flex-col gap-6">
            <div className="promo-tag">
              <div className="promo-avatars">
                <img src="https://i.pravatar.cc/100?u=1" alt="User" />
                <img src="https://i.pravatar.cc/100?u=2" alt="User" />
                <img src="https://i.pravatar.cc/100?u=3" alt="User" />
              </div>
              <span>Trusted by <strong>10,000+</strong> travellers</span>
            </div>

            <h2 style={{ fontSize: 'clamp(2.5rem, 5vw, 3.5rem)', fontWeight: 800, lineHeight: 1.1 }}>
              Flightpoints works <br />
              <span className="text-primary">best on your phone</span>
            </h2>

            <div className="promo-feature-grid">
              {features.map((feature, idx) => (
                <div key={idx} className="promo-feature-card">
                  <div style={{ marginBottom: '1rem' }}>{feature.icon}</div>
                  <h3 style={{ fontSize: '1.125rem', fontWeight: 600, marginBottom: '0.5rem' }}>{feature.title}</h3>
                  <p className="text-muted" style={{ fontSize: '0.875rem' }}>{feature.description}</p>
                </div>
              ))}
            </div>

            <div className="store-buttons">
              <a href="#" className="store-btn">
                <Apple size={28} />
                <div className="store-btn-text">
                  <span>Download on the</span>
                  <strong>App Store</strong>
                </div>
              </a>
              <a href="#" className="store-btn">
                <Play size={28} />
                <div className="store-btn-text">
                  <span>Get it on</span>
                  <strong>Google Play</strong>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AppPromotion;
