const Destinations = () => {
  const destinations = [
    {
      id: 'tokyo',
      city: 'Tokyo',
      price: '7000 miles pts',
      image: '/tokyo.png',
      className: 'destiny-card-tall'
    },
    {
      id: 'new-york',
      city: 'New York',
      price: '4800 miles pts',
      image: '/new-york.png',
      className: ''
    },
    {
      id: 'london',
      city: 'London',
      price: '5500 miles pts',
      image: '/london.png',
      className: ''
    },
    {
      id: 'dubai',
      city: 'Dubai',
      price: '7500 miles pts',
      image: '/dubai.png',
      className: 'destiny-card-tall'
    }
  ];

  return (
    <section id="destinations" data-header-theme="dark" className="section" style={{ backgroundColor: 'var(--color-surface)' }}>
      <div className="container">
        <div className="flex flex-col items-center text-center">
          <div className="destinations-tag">
            <span className="dot"></span>
            Destinations
          </div>

          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700, marginBottom: '1rem' }}>
            Where Will <br />
            <span className="text-primary">Your Points Take You?</span>
          </h2>

          <p className="text-muted" style={{ fontSize: '1.125rem', maxWidth: '600px', margin: '0 auto' }}>
            See where you can fly using points with Flightpoints and find award availability across global routes instantly.
          </p>
        </div>

        <div className="destinations-grid">
          {destinations.map((dest) => (
            <div key={dest.id} className={`destiny-card ${dest.className}`}>
              <img src={dest.image} alt={dest.city} loading="lazy" />
              <div className="destiny-overlay">
                <h3 className="destiny-title">{dest.city}</h3>
                <p className="destiny-price">{dest.price}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Destinations;
