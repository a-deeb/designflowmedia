import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Box } from '@react-three/drei';
import { MapContainer, TileLayer, GeoJSON } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import './App.css';

// 3D Car Model Component
const CarModel = () => {
  const meshRef = useRef();
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.01;
    }
  });

  return (
    <group ref={meshRef}>
      {/* Car Body */}
      <Box args={[2, 0.5, 4]} position={[0, 0.5, 0]}>
        <meshStandardMaterial color="#1e40af" />
      </Box>
      
      {/* Car Roof */}
      <Box args={[1.5, 0.3, 2]} position={[0, 1.15, -0.5]}>
        <meshStandardMaterial color="#1e40af" />
      </Box>
      
      {/* Wheels */}
      <Box args={[0.3, 0.3, 0.3]} position={[-0.8, 0.15, -1.2]}>
        <meshStandardMaterial color="#374151" />
      </Box>
      <Box args={[0.3, 0.3, 0.3]} position={[0.8, 0.15, -1.2]}>
        <meshStandardMaterial color="#374151" />
      </Box>
      <Box args={[0.3, 0.3, 0.3]} position={[-0.8, 0.15, 1.2]}>
        <meshStandardMaterial color="#374151" />
      </Box>
      <Box args={[0.3, 0.3, 0.3]} position={[0.8, 0.15, 1.2]}>
        <meshStandardMaterial color="#374151" />
      </Box>
      
      {/* Headlights */}
      <Box args={[0.1, 0.1, 0.1]} position={[-0.3, 0.3, 2.1]}>
        <meshStandardMaterial color="#fbbf24" />
      </Box>
      <Box args={[0.1, 0.1, 0.1]} position={[0.3, 0.3, 2.1]}>
        <meshStandardMaterial color="#fbbf24" />
      </Box>
    </group>
  );
};

// Interactive Map Component
const InteractiveMap = () => {
  const [hoveredRegion, setHoveredRegion] = useState(null);
  
  const sampleRegions = {
    type: "FeatureCollection",
    features: [
      {
        type: "Feature",
        properties: { name: "California", country: "USA", population: "39.5M" },
        geometry: {
          type: "Polygon",
          coordinates: [[[-124.4, 42.0], [-114.1, 42.0], [-114.1, 32.5], [-124.4, 32.5], [-124.4, 42.0]]]
        }
      },
      {
        type: "Feature",
        properties: { name: "Texas", country: "USA", population: "29.1M" },
        geometry: {
          type: "Polygon",
          coordinates: [[[-106.6, 36.5], [-93.5, 36.5], [-93.5, 26.0], [-106.6, 26.0], [-106.6, 36.5]]]
        }
      },
      {
        type: "Feature",
        properties: { name: "Ontario", country: "Canada", population: "14.8M" },
        geometry: {
          type: "Polygon",
          coordinates: [[[-95.2, 56.9], [-74.3, 56.9], [-74.3, 41.7], [-95.2, 41.7], [-95.2, 56.9]]]
        }
      },
      {
        type: "Feature",
        properties: { name: "Quebec", country: "Canada", population: "8.5M" },
        geometry: {
          type: "Polygon",
          coordinates: [[[-79.8, 62.6], [-57.1, 62.6], [-57.1, 44.9], [-79.8, 44.9], [-79.8, 62.6]]]
        }
      }
    ]
  };

  const onEachFeature = (feature, layer) => {
    layer.on({
      mouseover: (e) => {
        setHoveredRegion(feature.properties);
        e.target.setStyle({ fillColor: '#22c55e', weight: 2, opacity: 1, fillOpacity: 0.7 });
      },
      mouseout: (e) => {
        setHoveredRegion(null);
        e.target.setStyle({ fillColor: '#3b82f6', weight: 1, opacity: 0.8, fillOpacity: 0.3 });
      }
    });
  };

  return (
    <div className="interactive-map-container">
      <MapContainer
        center={[45, -100]}
        zoom={4}
        style={{ height: '100%', width: '100%' }}
        zoomControl={false}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        />
        <GeoJSON
          data={sampleRegions}
          style={{
            fillColor: '#3b82f6',
            weight: 1,
            opacity: 0.8,
            fillOpacity: 0.3
          }}
          onEachFeature={onEachFeature}
        />
      </MapContainer>
      
      {hoveredRegion && (
        <div className="map-tooltip">
          <h4>{hoveredRegion.name}</h4>
          <p><strong>Country:</strong> {hoveredRegion.country}</p>
          <p><strong>Population:</strong> {hoveredRegion.population}</p>
        </div>
      )}
    </div>
  );
};

// Floating Action Button Component
const FloatingActionButton = () => {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <div className="fab-container">
      <motion.button
        className="fab-main"
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <span className="fab-icon">+</span>
      </motion.button>
      
      {isOpen && (
        <motion.div
          className="fab-options"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
        >
          <motion.button
            className="fab-option"
            whileHover={{ scale: 1.1, x: -5 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <span>🏠</span>
          </motion.button>
          
          <motion.button
            className="fab-option"
            whileHover={{ scale: 1.1, x: -5 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' })}
          >
            <span>📧</span>
          </motion.button>
          
          <motion.button
            className="fab-option"
            whileHover={{ scale: 1.1, x: -5 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => window.open('tel:+1234567890')}
          >
            <span>📞</span>
          </motion.button>
        </motion.div>
      )}
    </div>
  );
};

// Progress Bar Component
const ProgressBar = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);
  
  return (
    <motion.div
      className="progress-bar"
      style={{ scaleX }}
    />
  );
};

// Floating Particles Component
const FloatingParticles = () => {
  const particles = Array.from({ length: 50 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 3 + 1,
    duration: Math.random() * 10 + 5,
    delay: Math.random() * 5
  }));

  return (
    <div className="floating-particles">
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="particle"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: `${particle.size}px`,
            height: `${particle.size}px`
          }}
          animate={{
            y: [0, -100, 0],
            opacity: [0.3, 0.8, 0.3],
            scale: [1, 1.2, 1]
          }}
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      ))}
    </div>
  );
};

// Loading Screen Component
const LoadingScreen = ({ isLoading }) => {
  if (!isLoading) return null;
  
  return (
    <motion.div
      className="loading-screen"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="loading-content">
        <motion.div
          className="loading-spinner"
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        />
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          DesignFlowMedia
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          Loading amazing experiences...
        </motion.p>
      </div>
    </motion.div>
  );
};

// Main App Component
function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'services', 'portfolio', 'vr', 'map', 'about', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (let i = sections.length - 1; i >= 0; i--) {
        const element = document.getElementById(sections[i]);
        if (element && element.offsetTop <= scrollPosition) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  if (isLoading) {
    return <LoadingScreen isLoading={isLoading} />;
  }

  return (
    <div className="App">
      <ProgressBar />
      <FloatingParticles />
      
      {/* Header */}
      <header className="header">
        <div className="container">
          <div className="header-content">
            <div className="logo">
              <div className="logo-text">DesignFlowMedia</div>
            </div>
            
            <nav className="nav-menu">
              <a
                href="#home"
                className={`nav-link ${activeSection === 'home' ? 'active' : ''}`}
                onClick={() => scrollToSection('home')}
              >
                Home
              </a>
              <a
                href="#services"
                className={`nav-link ${activeSection === 'services' ? 'active' : ''}`}
                onClick={() => scrollToSection('services')}
              >
                Services
              </a>
              <a
                href="#portfolio"
                className={`nav-link ${activeSection === 'portfolio' ? 'active' : ''}`}
                onClick={() => scrollToSection('portfolio')}
              >
                Portfolio
              </a>
              <a
                href="#vr"
                className={`nav-link ${activeSection === 'vr' ? 'active' : ''}`}
                onClick={() => scrollToSection('vr')}
              >
                VR
              </a>
              <a
                href="#map"
                className={`nav-link ${activeSection === 'map' ? 'active' : ''}`}
                onClick={() => scrollToSection('map')}
              >
                Map
              </a>
              <a
                href="#about"
                className={`nav-link ${activeSection === 'about' ? 'active' : ''}`}
                onClick={() => scrollToSection('about')}
              >
                About
              </a>
              <a
                href="#contact"
                className={`nav-link ${activeSection === 'contact' ? 'active' : ''}`}
                onClick={() => scrollToSection('contact')}
              >
                Contact
              </a>
            </nav>
            
            <div className="header-cta">
              <a href="#contact" className="btn btn-primary">Get Started</a>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="hero-section">
        <div className="hero-background-animated">
          <div className="animated-shapes">
            <div className="shape shape-1"></div>
            <div className="shape shape-2"></div>
            <div className="shape shape-3"></div>
            <div className="shape shape-4"></div>
            <div className="shape shape-5"></div>
            <div className="floating-elements">
              <div className="floating-element fe-1">✨</div>
              <div className="floating-element fe-2">🚀</div>
              <div className="floating-element fe-3">💎</div>
              <div className="floating-element fe-4">🌟</div>
            </div>
          </div>
        </div>
        
        <div className="hero-content">
          <motion.h1
            className="hero-title"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Transform Your <span className="highlight">Digital Presence</span>
          </motion.h1>
          
          <motion.p
            className="hero-description"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            We create stunning websites, immersive VR experiences, and cutting-edge digital solutions that captivate your audience and drive results.
          </motion.p>
          
          <motion.div
            className="hero-buttons"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <a href="#services" className="btn btn-primary">Explore Services</a>
            <a href="#portfolio" className="btn btn-secondary">View Portfolio</a>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="services-section">
        <div className="container">
          <div className="section-title">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              Our Services
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Comprehensive digital solutions tailored to your business needs
            </motion.p>
          </div>
          
          <div className="services-grid">
            {[
              {
                icon: "🌐",
                title: "Web Development",
                description: "Modern, responsive websites that convert visitors into customers",
                features: ["React & Next.js", "SEO Optimized", "Mobile First", "Performance Focused"]
              },
              {
                icon: "🎨",
                title: "UI/UX Design",
                description: "Beautiful, intuitive designs that enhance user experience",
                features: ["User Research", "Wireframing", "Prototyping", "User Testing"]
              },
              {
                icon: "🚀",
                title: "Digital Marketing",
                description: "Strategic marketing campaigns that grow your business",
                features: ["SEO & SEM", "Social Media", "Content Marketing", "Analytics"]
              },
              {
                icon: "🎮",
                title: "VR & AR Solutions",
                description: "Immersive experiences that engage and entertain",
                features: ["3D Modeling", "Interactive Design", "Cross Platform", "Performance"]
              }
            ].map((service, index) => (
              <motion.div
                key={index}
                className="service-card"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
              >
                <span className="service-icon">{service.icon}</span>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <ul className="service-features">
                  {service.features.map((feature, idx) => (
                    <motion.li
                      key={idx}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: 0.5 + idx * 0.1 }}
                      className="visible"
                    >
                      ✓ {feature}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="portfolio-section">
        <div className="container">
          <div className="section-title">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              Our Portfolio
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Showcasing our best work and creative solutions
            </motion.p>
          </div>
          
          <div className="portfolio-grid">
            {[
              {
                title: "E-Commerce Platform",
                description: "Modern online store with advanced features",
                category: "Web Development",
                tags: ["React", "Node.js", "MongoDB"],
                icon: "🛒"
              },
              {
                title: "VR Training App",
                description: "Immersive training solution for healthcare",
                category: "VR Development",
                tags: ["Unity", "C#", "Oculus"],
                icon: "🎮"
              },
              {
                title: "Mobile App",
                description: "Cross-platform mobile application",
                category: "Mobile Development",
                tags: ["React Native", "Firebase", "iOS/Android"],
                icon: "📱"
              },
              {
                title: "Brand Identity",
                description: "Complete brand redesign and guidelines",
                category: "Design",
                tags: ["Logo Design", "Branding", "Style Guide"],
                icon: "🎨"
              },
              {
                title: "Marketing Campaign",
                description: "Multi-channel digital marketing strategy",
                category: "Marketing",
                tags: ["SEO", "Social Media", "PPC"],
                icon: "📈"
              },
              {
                title: "3D Visualization",
                description: "Architectural visualization project",
                category: "3D Design",
                tags: ["Blender", "3D Modeling", "Rendering"],
                icon: "🏗️"
              }
            ].map((project, index) => (
              <motion.div
                key={index}
                className="portfolio-item"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                onClick={() => setSelectedProject(project)}
              >
                <div className="portfolio-image">
                  <span>{project.icon}</span>
                  <div className="portfolio-overlay">View Details</div>
                </div>
                <div className="portfolio-content">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="portfolio-tags">
                    {project.tags.map((tag, idx) => (
                      <span key={idx} className="portfolio-tag">{tag}</span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* VR Section */}
      <section id="vr" className="vr-section">
        <div className="container">
          <div className="vr-content">
            <div className="vr-description">
              <motion.h3
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                Immersive VR Experiences
              </motion.h3>
              <motion.p
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                Step into the future with our cutting-edge VR solutions. From interactive training simulations to immersive entertainment experiences, we bring your ideas to life in three dimensions.
              </motion.p>
              
              <motion.div
                className="vr-features"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                <div className="vr-feature">
                  <div className="vr-icon">🎯</div>
                  <span>Interactive 3D Models</span>
                </div>
                <div className="vr-feature">
                  <div className="vr-icon">🌍</div>
                  <span>Multi-Platform Support</span>
                </div>
                <div className="vr-feature">
                  <div className="vr-icon">⚡</div>
                  <span>High Performance</span>
                </div>
                <div className="vr-feature">
                  <div className="vr-icon">🔧</div>
                  <span>Custom Development</span>
                </div>
              </motion.div>
            </div>
            
            <motion.div
              className="vr-canvas-container"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <Canvas camera={{ position: [0, 2, 5] }}>
                <ambientLight intensity={0.5} />
                <pointLight position={[10, 10, 10]} />
                <CarModel />
                <OrbitControls enableZoom={true} enablePan={true} enableRotate={true} />
              </Canvas>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Interactive Map Section */}
      <section id="map" className="map-section">
        <div className="container">
          <div className="map-content">
            <div className="map-info">
              <motion.h3
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                Global Reach
              </motion.h3>
              <motion.p
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                We serve clients across North America with our innovative digital solutions. Explore our interactive map to see where we've made an impact and discover opportunities in your region.
              </motion.p>
              
              <motion.div
                className="map-stats"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                <div className="map-stat">
                  <span className="stat-number">50+</span>
                  <span className="stat-label">States Served</span>
                </div>
                <div className="map-stat">
                  <span className="stat-number">10</span>
                  <span className="stat-label">Provinces</span>
                </div>
                <div className="map-stat">
                  <span className="stat-number">200+</span>
                  <span className="stat-label">Projects</span>
                </div>
              </motion.div>
            </div>
            
            <motion.div
              className="interactive-map-container"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <InteractiveMap />
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about-section">
        <div className="container">
          <div className="about-content">
            <motion.div
              className="about-text"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2>About DesignFlowMedia</h2>
              <p>
                We are a passionate team of designers, developers, and digital strategists dedicated to creating exceptional digital experiences. With years of experience and a commitment to innovation, we help businesses thrive in the digital landscape.
              </p>
            </motion.div>
            
            <motion.div
              className="stats"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <div className="stat">
                <span className="stat-number">5+</span>
                <span className="stat-label">Years Experience</span>
              </div>
              <div className="stat">
                <span className="stat-number">100+</span>
                <span className="stat-label">Happy Clients</span>
              </div>
              <div className="stat">
                <span className="stat-number">250+</span>
                <span className="stat-label">Projects Completed</span>
              </div>
              <div className="stat">
                <span className="stat-number">24/7</span>
                <span className="stat-label">Support</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact-section">
        <div className="container">
          <div className="section-title">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              Get In Touch
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Ready to start your next project? Let's discuss how we can help bring your vision to life.
            </motion.p>
          </div>
          
          <div className="contact-content">
            <motion.div
              className="contact-info"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h3>Contact Information</h3>
              
              <div className="contact-method">
                <div className="contact-icon">📍</div>
                <div className="contact-details">
                  <h4>Address</h4>
                  <p>123 Digital Street, Tech City, TC 12345</p>
                </div>
              </div>
              
              <div className="contact-method">
                <div className="contact-icon">📧</div>
                <div className="contact-details">
                  <h4>Email</h4>
                  <p>hello@designflowmedia.com</p>
                </div>
              </div>
              
              <div className="contact-method">
                <div className="contact-icon">📞</div>
                <div className="contact-details">
                  <h4>Phone</h4>
                  <p>+1 (555) 123-4567</p>
                </div>
              </div>
              
              <div className="contact-method">
                <div className="contact-icon">⏰</div>
                <div className="contact-details">
                  <h4>Business Hours</h4>
                  <p>Monday - Friday: 9:00 AM - 6:00 PM</p>
                </div>
              </div>
            </motion.div>
            
            <motion.form
              className="contact-form"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input type="text" id="name" name="name" placeholder="Your full name" required />
              </div>
              
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input type="email" id="email" name="email" placeholder="your.email@example.com" required />
              </div>
              
              <div className="form-group">
                <label htmlFor="subject">Subject</label>
                <input type="text" id="subject" name="subject" placeholder="What's this about?" required />
              </div>
              
              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea id="message" name="message" placeholder="Tell us about your project..." required></textarea>
              </div>
              
              <button type="submit" className="submit-btn">Send Message</button>
            </motion.form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <h3>DesignFlowMedia</h3>
              <p>Creating exceptional digital experiences that inspire, engage, and deliver results for businesses worldwide.</p>
            </div>
            
            <div className="footer-section">
              <h3>Quick Links</h3>
              <ul className="footer-links">
                <li><a href="#home">Home</a></li>
                <li><a href="#services">Services</a></li>
                <li><a href="#portfolio">Portfolio</a></li>
                <li><a href="#about">About</a></li>
                <li><a href="#contact">Contact</a></li>
              </ul>
            </div>
            
            <div className="footer-section">
              <h3>Services</h3>
              <ul className="footer-links">
                <li><a href="#services">Web Development</a></li>
                <li><a href="#services">UI/UX Design</a></li>
                <li><a href="#services">Digital Marketing</a></li>
                <li><a href="#vr">VR & AR Solutions</a></li>
                <li><a href="#map">Consulting</a></li>
              </ul>
            </div>
            
            <div className="footer-section">
              <h3>Connect With Us</h3>
              <div className="social-links">
                <a href="#" className="social-link">📘</a>
                <a href="#" className="social-link">🐦</a>
                <a href="#" className="social-link">💼</a>
                <a href="#" className="social-link">📸</a>
              </div>
            </div>
          </div>
          
          <div className="footer-bottom">
            <p>&copy; 2024 DesignFlowMedia. All rights reserved. | Privacy Policy | Terms of Service</p>
          </div>
        </div>
      </footer>

      {/* Floating Action Button */}
      <FloatingActionButton />

      {/* Project Modal */}
      {selectedProject && (
        <div className="project-modal-overlay" onClick={() => setSelectedProject(null)}>
          <div className="project-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <button className="modal-close" onClick={() => setSelectedProject(null)}>×</button>
              <h2 className="modal-title">{selectedProject.title}</h2>
              <p className="modal-category">{selectedProject.category}</p>
            </div>
            
            <div className="modal-content">
              <div className="modal-image">
                <span>{selectedProject.icon}</span>
              </div>
              
              <p className="modal-description">{selectedProject.description}</p>
              
              <div className="modal-tech">
                <h4>Technologies Used</h4>
                <div className="modal-tech-stack">
                  {selectedProject.tags.map((tag, idx) => (
                    <span key={idx} className="modal-tech-item">{tag}</span>
                  ))}
                </div>
              </div>
              
              <div className="modal-links">
                <a href="#" className="modal-link">View Live Demo</a>
                <a href="#" className="modal-link">View Source Code</a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
