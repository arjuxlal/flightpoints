import Logo from './Logo';

const TwitterIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
);

const FacebookIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
);

const InstagramIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
);

const Footer = () => {
  return (
    <footer style={{ backgroundColor: 'var(--color-secondary)', color: 'white', padding: '4rem 0 2rem 0' }}>
      <div className="container">
        <div className="flex flex-col md:flex-row justify-between gap-8 md:gap-16" style={{ marginBottom: '3rem' }}>
          
          <div className="md:w-1/3 flex flex-col gap-4">
            <div className="flex items-center gap-2" style={{ fontSize: '1.5rem', fontWeight: 700 }}>
              <Logo className="text-primary" />
              FlightPoints
            </div>
            <p style={{ color: '#94A3B8', fontSize: '1rem' }}>
              Making flight rewards simple, transparent, and maximized for the modern traveler.
            </p>
          </div>
          
          <div className="flex flex-wrap gap-16">
            <div className="flex flex-col gap-4">
              <h4 style={{ color: 'white', fontWeight: 600 }}>Company</h4>
              <a href="#" style={{ color: '#94A3B8' }}>About</a>
              <a href="#" style={{ color: '#94A3B8' }}>Features</a>
              <a href="#" style={{ color: '#94A3B8' }}>Pricing</a>
            </div>
            <div className="flex flex-col gap-4">
              <h4 style={{ color: 'white', fontWeight: 600 }}>Support</h4>
              <a href="#" style={{ color: '#94A3B8' }}>Help Center</a>
              <a href="#" style={{ color: '#94A3B8' }}>Contact</a>
              <a href="#" style={{ color: '#94A3B8' }}>Privacy</a>
            </div>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center gap-4" style={{ borderTop: '1px solid #334155', paddingTop: '2rem', color: '#94A3B8', fontSize: '0.875rem' }}>
          <p>&copy; {new Date().getFullYear()} FlightPoints. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" style={{ color: '#94A3B8' }} aria-label="Twitter"><TwitterIcon size={20} /></a>
            <a href="#" style={{ color: '#94A3B8' }} aria-label="Facebook"><FacebookIcon size={20} /></a>
            <a href="#" style={{ color: '#94A3B8' }} aria-label="Instagram"><InstagramIcon size={20} /></a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
