import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import Logo from './Logo';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [headerTheme, setHeaderTheme] = useState<'light' | 'dark' | 'black'>('light');

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '-10px 0px -95% 0px', // Trigger almost exactly at the top for maximum responsiveness
      threshold: [0, 0.1]
    };

    const handleIntersect = (entries: IntersectionObserverEntry[]) => {
      // Find the participating section that is closest to the top of the viewport
      const intersecting = entries
        .filter(entry => entry.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

      if (intersecting.length > 0) {
        const theme = intersecting[0].target.getAttribute('data-header-theme') as 'light' | 'dark' | 'black';
        if (theme) setHeaderTheme(theme);
      }
    };

    const observer = new IntersectionObserver(handleIntersect, observerOptions);
    const sections = document.querySelectorAll('section[data-header-theme]');
    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  const themeClass = headerTheme === 'light' ? 'header-theme-light' : (headerTheme === 'black' ? 'header-theme-black' : 'header-theme-dark');

  return (
    <header 
      className={`transparent-header ${themeClass}`} 
      style={{ 
        backgroundColor: isMobileMenuOpen ? 'rgba(15, 23, 42, 0.95)' : undefined, 
        position: 'fixed', 
        top: '1rem', 
        left: '1rem', 
        right: '1rem',
        maxWidth: '1200px',
        margin: '0 auto',
        zIndex: 100,
        borderRadius: isMobileMenuOpen ? '1.5rem' : '50px',
        transition: 'all 0.2s ease-in-out'
      }}
    >
      <div className="container" style={{ padding: '0.75rem 1.5rem' }}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2" style={{ fontSize: '1.5rem', fontWeight: 700 }}>
            <Logo className={headerTheme === 'dark' ? 'text-primary' : 'text-white'} />
            <span style={{ color: headerTheme === 'dark' ? 'var(--color-secondary)' : 'white' }}>FlightPoints</span>
          </div>

          <nav className="hidden md:flex items-center gap-8">
            <a href="#features" className="nav-link">Features</a>
            <a href="#how-it-works" className="nav-link">How It Works</a>
            <a href="#testimonials" className="nav-link">Testimonials</a>
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <a href="#" className="nav-link" style={{ 
              fontWeight: 500, 
              color: headerTheme === 'dark' ? 'var(--color-text-primary)' : 'white' 
            }}>Log In</a>
            <button className="btn-primary" style={{ padding: '0.5rem 1rem' }}>Sign Up</button>
          </div>

          <button
            className="md:hidden flex items-center justify-center"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
            style={{
              backgroundColor: headerTheme === 'dark' ? 'var(--color-primary)' : 'rgba(255, 255, 255, 0.2)',
              border: headerTheme === 'dark' ? 'none' : '1px solid rgba(255, 255, 255, 0.3)',
              color: 'white',
              width: '40px',
              height: '40px',
              borderRadius: 'var(--radius-full)',
              transition: 'all 0.3s ease'
            }}
          >
            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={`mobile-menu md:hidden ${isMobileMenuOpen ? 'open' : ''}`}>
          <div style={{ overflow: 'hidden' }}>
            <nav className="flex flex-col gap-4" style={{ padding: '1rem 0' }}>
              <a href="#features" className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>Features</a>
              <a href="#how-it-works" className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>How It Works</a>
              <a href="#testimonials" className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>Testimonials</a>
              <hr style={{ 
                borderTop: `1px solid ${headerTheme === 'light' ? 'rgba(255, 255, 255, 0.2)' : 'var(--color-border)'}`, 
                margin: '0.5rem 0' 
              }} />
              <a href="#" className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>Log In</a>
              <button className="btn-primary w-full" onClick={() => setIsMobileMenuOpen(false)}>Sign Up</button>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
