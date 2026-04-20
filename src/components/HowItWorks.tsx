const HowItWorks = () => {
  const steps = [
    {
      num: '1',
      title: 'Enter your route',
      description: 'Tell us where you want to go and when. It\'s as simple as any standard flight search.'
    },
    {
      num: '2',
      title: 'Compare reward flights',
      description: 'We instantly scan dozens of reward programs to find available seats and the points required.'
    },
    {
      num: '3',
      title: 'Book smarter and save',
      description: 'Follow our step-by-step guide to transfer your points and book the flight directly.'
    }
  ];

  return (
    <section className="section" id="how-it-works" data-header-theme="dark" style={{ backgroundColor: 'var(--color-background)' }}>
      <div className="container text-center">
        <h2 style={{ fontSize: 'clamp(2rem, 4vw, 2.5rem)', fontWeight: 700, marginBottom: '1rem' }}>How It Works</h2>
        <p className="text-muted" style={{ fontSize: '1.25rem', maxWidth: '600px', margin: '0 auto', marginBottom: '4rem' }}>
          Finding reward flights shouldn't be a part-time job.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, idx) => (
            <div key={idx} className="flex flex-col items-center gap-4">
              <div style={{ 
                width: '4rem', 
                height: '4rem', 
                backgroundColor: 'var(--color-primary)', 
                color: 'white', 
                borderRadius: 'var(--radius-full)', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                fontSize: '1.5rem',
                fontWeight: 700,
                boxShadow: 'var(--shadow-md)'
              }}>
                {step.num}
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 600 }}>{step.title}</h3>
              <p className="text-muted">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
