import { useState } from 'react';
import { Search, MapPin, Calendar, Users, ArrowUpDown, ArrowLeftRight } from 'lucide-react';

const Hero = () => {
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');

  const handleSwap = () => {
    setFrom(to);
    setTo(from);
  };

  return (
    <section id="hero" data-header-theme="light" className="hero-section section" style={{ paddingBottom: 'var(--spacing-16)', paddingTop: '8rem' }}>
      <div className="hero-overlay"></div>
      <div className="container hero-content">
        <div className="flex flex-col items-center text-center gap-8 md:flex-row md:text-left md:justify-between">
          <div className="md:w-1/2 flex flex-col gap-6" style={{ width: '100%' }}>
            <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: 800, letterSpacing: '-0.025em', color: 'white' }}>
              Find the Best <span style={{ color: 'var(--color-primary-light)' }}>Flight Reward Deals</span> in Seconds
            </h1>
            <p style={{ fontSize: '1.25rem', color: 'rgba(255, 255, 255, 0.9)' }}>
              Compare airline points, discover hidden deals, and save thousands of miles on your next dream vacation.
            </p>
            <div className="flex gap-4" style={{ flexWrap: 'wrap', justifyContent: 'inherit' }}>
              <button className="btn-primary">
                <Search size={20} /> Search Flights
              </button>
              <button className="btn-secondary" style={{ backgroundColor: 'rgba(255, 255, 255, 0.1)', color: 'white', borderColor: 'rgba(255, 255, 255, 0.3)' }}>
                Learn More
              </button>
            </div>
            <div style={{ marginTop: '1rem', fontSize: '0.875rem', color: 'rgba(255, 255, 255, 0.8)' }}>
              <span style={{ fontWeight: 600 }}>⭐ Trusted by thousands of travelers</span>
            </div>
          </div>
          
          <div className="md:w-1/2 w-full" style={{ padding: '1rem', width: '100%' }}>
            {/* Mock Flight Search UI */}
            <div className="card glass-card flex flex-col gap-4" style={{ padding: '2rem', textAlign: 'left', color: 'rgba(255, 255, 255, 0.9)', borderColor: 'rgba(255, 255, 255, 0.2)' }}>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 600, color: 'white' }}>Search Reward Flights</h3>
              
              <div style={{ position: 'relative' }}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center gap-2" style={{ backgroundColor: 'rgba(255, 255, 255, 0.15)', border: '1px solid rgba(255, 255, 255, 0.2)', borderRadius: 'var(--radius-md)', padding: '0.75rem' }}>
                    <MapPin size={18} className="text-muted" style={{ color: 'rgba(255, 255, 255, 0.6)' }} />
                    <input 
                      type="text" 
                      placeholder="From (e.g. JFK)" 
                      value={from}
                      onChange={(e) => setFrom(e.target.value)}
                      style={{ background: 'none', border: 'none', outline: 'none', width: '100%', fontSize: '0.875rem', color: 'white' }} 
                    />
                  </div>
                  <div className="flex items-center gap-2" style={{ backgroundColor: 'rgba(255, 255, 255, 0.15)', border: '1px solid rgba(255, 255, 255, 0.2)', borderRadius: 'var(--radius-md)', padding: '0.75rem' }}>
                    <MapPin size={18} className="text-muted" style={{ color: 'rgba(255, 255, 255, 0.6)' }} />
                    <input 
                      type="text" 
                      placeholder="To (e.g. LHR)" 
                      value={to}
                      onChange={(e) => setTo(e.target.value)}
                      style={{ background: 'none', border: 'none', outline: 'none', width: '100%', fontSize: '0.875rem', color: 'white' }} 
                    />
                  </div>
                  <div className="flex items-center gap-2" style={{ backgroundColor: 'rgba(255, 255, 255, 0.15)', border: '1px solid rgba(255, 255, 255, 0.2)', borderRadius: 'var(--radius-md)', padding: '0.75rem' }}>
                    <Calendar size={18} className="text-muted" style={{ color: 'rgba(255, 255, 255, 0.6)' }} />
                    <input type="text" placeholder="Departing" style={{ background: 'none', border: 'none', outline: 'none', width: '100%', fontSize: '0.875rem', color: 'white' }} />
                  </div>
                  <div className="flex items-center gap-2" style={{ backgroundColor: 'rgba(255, 255, 255, 0.15)', border: '1px solid rgba(255, 255, 255, 0.2)', borderRadius: 'var(--radius-md)', padding: '0.75rem' }}>
                    <Users size={18} className="text-muted" style={{ color: 'rgba(255, 255, 255, 0.6)' }} />
                    <input type="text" placeholder="1 Passenger" style={{ background: 'none', border: 'none', outline: 'none', width: '100%', fontSize: '0.875rem', color: 'white' }} />
                  </div>
                </div>
                
                <button 
                  onClick={handleSwap}
                  className="swap-btn"
                  title="Swap Origin and Destination"
                  style={{ border: 'none' }}
                >
                  <ArrowLeftRight className="hidden md:block" size={18} />
                  <ArrowUpDown className="md:hidden" size={18} />
                </button>
              </div>

              <button className="btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
                Find Deals
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
