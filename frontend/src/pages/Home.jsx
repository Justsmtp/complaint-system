import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useState, useEffect } from 'react';

const Home = () => {
  const { user } = useAuth();
  const [currentSlide, setCurrentSlide] = useState(0);

  const cityImages = [
    { src: '/abuja1.jpg', city: 'Abuja', caption: 'Building a Better Capital' },
    { src: '/lagos1.jpg', city: 'Lagos', caption: 'Excellence in the Megacity' },
    { src: '/abuja2.jpg', city: 'Abuja', caption: 'Progress Through Unity' },
    { src: '/lagos2.jpg', city: 'Lagos', caption: 'Innovation & Growth' },
    { src: '/rivers.jpg', city: 'Port Harcourt', caption: 'The Garden City Vision' },
    { src: '/kaduna1.webp', city: 'Kaduna', caption: 'Heritage Meets Progress' },
    { src: '/kano.webp', city: 'Kano', caption: 'Ancient City, Modern Solutions' },
    { src: '/flag.webp', city: 'Nigeria', caption: 'Unity and Progress' },
    { src: '/flag2.jpg', city: 'Nigeria', caption: 'Pride of Africa' },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % cityImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [cityImages.length]);

  return (
    <div className="home">
      <section className="hero-modern">
        <div className="hero-slideshow">
          {cityImages.map((image, index) => (
            <div
              key={index}
              className={`slide ${index === currentSlide ? 'active' : ''}`}
              style={{ backgroundImage: `url(${image.src})` }}
            >
              <div className="slide-overlay-light"></div>
            </div>
          ))}
        </div>
        
        <div className="hero-content-modern">
          <div className="hero-badge">🇳🇬 Empowering Nigerian Communities</div>
          <h1 className="hero-title-modern">
            Transform Your <span className="gradient-text">Community</span>
          </h1>
          <p className="hero-subtitle-modern">
            Report issues, track progress, and witness real change across Nigeria's cities.
            From Lagos to Kano, your voice drives progress.
          </p>
          
          <div className="hero-stats">
            <div className="stat-item">
              <div className="stat-number">7</div>
              <div className="stat-label">Major Cities</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">24/7</div>
              <div className="stat-label">Support</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">Fast</div>
              <div className="stat-label">Response</div>
            </div>
          </div>

          {!user && (
            <div className="hero-buttons-modern">
              <Link to="/register" className="btn-modern btn-primary-modern">
                Get Started Free
                <span className="btn-arrow">→</span>
              </Link>
              <Link to="/login" className="btn-modern btn-secondary-modern">
                Login
              </Link>
            </div>
          )}
          {user && (
            <Link to="/submit-complaint" className="btn-modern btn-primary-modern">
              Submit a Complaint
              <span className="btn-arrow">→</span>
            </Link>
          )}

          <div className="slide-indicators">
            {cityImages.map((_, index) => (
              <button
                key={index}
                className={`indicator ${index === currentSlide ? 'active' : ''}`}
                onClick={() => setCurrentSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="cities-showcase">
        <div className="section-header">
          <h2>Serving Nigeria's Major Cities</h2>
          <p>Making every city better, one report at a time</p>
        </div>
        <div className="cities-grid">
          <div className="city-card" style={{ backgroundImage: 'url(/abuja1.jpg)' }}>
            <div className="city-overlay"></div>
            <div className="city-content">
              <h3>Abuja</h3>
              <p>Federal Capital Territory</p>
            </div>
          </div>
          <div className="city-card" style={{ backgroundImage: 'url(/lagos1.jpg)' }}>
            <div className="city-overlay"></div>
            <div className="city-content">
              <h3>Lagos</h3>
              <p>Center of Excellence</p>
            </div>
          </div>
          <div className="city-card" style={{ backgroundImage: 'url(/rivers.jpg)' }}>
            <div className="city-overlay"></div>
            <div className="city-content">
              <h3>Port Harcourt</h3>
              <p>The Garden City</p>
            </div>
          </div>
          <div className="city-card" style={{ backgroundImage: 'url(/kano.webp)' }}>
            <div className="city-overlay"></div>
            <div className="city-content">
              <h3>Kano</h3>
              <p>Commercial Hub</p>
            </div>
          </div>
        </div>
      </section>

      <section className="features-modern">
        <div className="section-header">
          <h2>What You Can Report</h2>
          <p>Every issue matters. Every voice counts.</p>
        </div>
        <div className="feature-grid-modern">
          <div className="feature-card-modern">
            <div className="feature-icon-modern">🛣️</div>
            <h3>Bad Roads</h3>
            <p>Potholes, damaged roads, and road safety issues</p>
            <div className="feature-shine"></div>
          </div>
          <div className="feature-card-modern">
            <div className="feature-icon-modern">💡</div>
            <h3>Electricity</h3>
            <p>Power outages, broken streetlights, electrical hazards</p>
            <div className="feature-shine"></div>
          </div>
          <div className="feature-card-modern">
            <div className="feature-icon-modern">💧</div>
            <h3>Water Issues</h3>
            <p>Water supply problems, leaking pipes, contamination</p>
            <div className="feature-shine"></div>
          </div>
          <div className="feature-card-modern">
            <div className="feature-icon-modern">🗑️</div>
            <h3>Waste Management</h3>
            <p>Dirty gutters, uncollected waste, sanitation issues</p>
            <div className="feature-shine"></div>
          </div>
          <div className="feature-card-modern">
            <div className="feature-icon-modern">🛡️</div>
            <h3>Security</h3>
            <p>Safety concerns, suspicious activities, broken security lights</p>
            <div className="feature-shine"></div>
          </div>
          <div className="feature-card-modern">
            <div className="feature-icon-modern">📋</div>
            <h3>Others</h3>
            <p>Any other community-related issues</p>
            <div className="feature-shine"></div>
          </div>
        </div>
      </section>

      <section className="how-it-works-modern">
        <div className="section-header">
          <h2>How It Works</h2>
          <p>Simple, fast, and effective</p>
        </div>
        <div className="steps-modern">
          <div className="step-modern">
            <div className="step-number-modern">1</div>
            <div className="step-content">
              <h3>Register</h3>
              <p>Create your free account in seconds</p>
            </div>
            <div className="step-connector"></div>
          </div>
          <div className="step-modern">
            <div className="step-number-modern">2</div>
            <div className="step-content">
              <h3>Report</h3>
              <p>Submit your complaint with details and photos</p>
            </div>
            <div className="step-connector"></div>
          </div>
          <div className="step-modern">
            <div className="step-number-modern">3</div>
            <div className="step-content">
              <h3>Track</h3>
              <p>Monitor the status of your complaint in real-time</p>
            </div>
            <div className="step-connector"></div>
          </div>
          <div className="step-modern">
            <div className="step-number-modern">4</div>
            <div className="step-content">
              <h3>Resolve</h3>
              <p>Get notified when your issue is resolved</p>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="cta-content">
          <h2>Ready to Make a Difference?</h2>
          <p>Join thousands of Nigerians building better communities</p>
          {!user && (
            <Link to="/register" className="btn-modern btn-cta">
              Start Reporting Today
              <span className="btn-arrow">→</span>
            </Link>
          )}
        </div>
      </section>
    </div>
  );
};

export default Home;
