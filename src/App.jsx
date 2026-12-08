import React from "react";
import "./App.css";

function App() {
  return (
    <div>
      {/* Navbar */}
      <nav className="navbar">
        <h2 className="logo">MyWebsite</h2>

        <ul className="nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#services">Services</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>

        <a href="#contact" className="nav-btn">Get Started</a>
      </nav>

      {/* Hero Section */}
      <section className="hero" id="home">
        <div className="hero-content">
          <h1>
            Build Something
            <span> Amazing With Us</span>
          </h1>

          <p>
            Welcome to our website. We create modern,
            creative and professional digital experiences
            to help your business grow.
          </p>

          <div className="hero-buttons">
            <a href="#services" className="primary-btn">
              Explore More
            </a>
            <a href="#about" className="secondary-btn">
              Learn More
            </a>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=900"
            alt="Modern workspace"
          />
        </div>
      </section>

      {/* About Section */}
      <section className="about" id="about">
        <h2>About Us</h2>
        <p>
          We are passionate about creating beautiful,
          functional and user-friendly websites. Our goal
          is to turn your ideas into reality.
        </p>
      </section>

      {/* Services Section */}
      <section className="services" id="services">
        <h2>Our Services</h2>
        <p className="section-subtitle">
          What we can do for you
        </p>

        <div className="service-container">
          <div className="service-card">
            <div className="service-icon">💻</div>
            <h3>Web Development</h3>
            <p>
              Modern and responsive websites built
              using the latest technologies.
            </p>
          </div>

          <div className="service-card">
            <div className="service-icon">🎨</div>
            <h3>UI/UX Design</h3>
            <p>
              Beautiful designs that deliver
              an amazing user experience.
            </p>
          </div>

          <div className="service-card">
            <div className="service-icon">🚀</div>
            <h3>Digital Solutions</h3>
            <p>
              Creative digital solutions to help
              your business reach new heights.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact" id="contact">
        <h2>Let's Work Together</h2>
        <p>
          Have a project in mind? Get in touch with us.
        </p>
        <a href="mailto:hello@example.com" className="primary-btn">
          Contact Us
        </a>
      </section>

      {/* Footer */}
      <footer>
        <p>© 2026 MyWebsite. All Rights Reserved.</p>
      </footer>
    </div>
  );
}

export default App;