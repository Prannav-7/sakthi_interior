const services = [
  "Bedroom Interior",
  "Modular Kitchen",
  "TV Units",
  "Villa Interior",
  "Individual House Interior",
  "Apartment Interior",
  "Office Interior",
  "All Types of Commercial Interior",
];

const shopInteriors = [
  "Fancy Shop",
  "Garment Shop",
  "Medical Shop",
  "Textile Shop",
  "Jewellery Shop",
  "Bakery Shop",
  "Mobile Shop",
  "Office Interior",
];

const projects = [
  {
    title: "Warm Modular Kitchen",
    place: "Pollachi",
    image:
      "https://images.unsplash.com/photo-1556912173-46c336c7fd55?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Contemporary Bedroom Setup",
    place: "Udumalai",
    image:
      "https://images.unsplash.com/photo-1616594039964-3f5e1387adf7?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Stylish TV Unit Wall",
    place: "Coimbatore",
    image:
      "https://images.unsplash.com/photo-1615529182904-14819c35db37?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Medical Shop Interior",
    place: "Tiruppur",
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Garment Store Fit-Out",
    place: "Erode",
    image:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Villa Living Room Concept",
    place: "Salem",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb3?auto=format&fit=crop&w=1200&q=80",
  },
];

const socialLinks = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/profile.php?id=100010606471606&mibextid=ZbWKwL",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/sakthi_interior_pollachi/?igsh=djFna3FlZDVmdnVi",
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/@sakthi_interior_pollachi",
  },
];

const whatsappText = encodeURIComponent(
  "Hello Sakthi Interior Pollachi, I need an interior design consultation."
);
const whatsappLink = `https://wa.me/918610855872?text=${whatsappText}`;

function App() {
  return (
    <>
      <header className="hero" id="home">
        <div className="backdrop-shape shape-1" aria-hidden="true" />
        <div className="backdrop-shape shape-2" aria-hidden="true" />

        <nav className="nav">
          <a className="logo" href="#home">
            Sakthi Interior
          </a>
          <div className="nav-links">
            <a href="#about">About</a>
            <a href="#services">Services</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </div>
        </nav>

        <div className="hero-content">
          <p className="kicker">Pollachi Carpenter & Interior Specialists</p>
          <h1>
            Sakthi Interior Pollachi
            <span>Beautiful spaces crafted for everyday living.</span>
          </h1>
          <p className="hero-description">
            We design and build stylish bedroom interiors, modular kitchens,
            TV units, and complete residential and commercial interiors across
            Pollachi, Coimbatore, Udumalai, Tiruppur, Erode, and Salem.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href={whatsappLink} target="_blank" rel="noreferrer">
              WhatsApp Enquiry
            </a>
            <a className="btn btn-secondary" href="#projects">
              View Our Projects
            </a>
          </div>
          <ul className="hero-stats">
            <li>
              <strong>18.8K+</strong>
              <span>YouTube Subscribers</span>
            </li>
            <li>
              <strong>304+</strong>
              <span>Project Videos Shared</span>
            </li>
            <li>
              <strong>Since 2016</strong>
              <span>Trusted in Tamil Nadu</span>
            </li>
          </ul>
        </div>
      </header>

      <main>
        <section className="section" id="about">
          <div className="section-title-wrap">
            <p className="section-tag">About Us</p>
            <h2>Interior solutions with practical craftsmanship.</h2>
          </div>
          <div className="about-grid">
            <article>
              <h3>Who We Are</h3>
              <p>
                Sakthi Interior Pollachi is a customer-focused interior team
                delivering elegant and durable interiors for homes, villas,
                apartments, offices, and commercial shops.
              </p>
            </article>
            <article>
              <h3>What We Believe</h3>
              <p>
                Every project is built around your daily lifestyle, budget, and
                space planning. Our goal is to combine beauty, storage
                efficiency, and long-lasting materials.
              </p>
            </article>
            <article>
              <h3>Service Regions</h3>
              <p>
                Pollachi, Udumalai, Coimbatore, Tiruppur, Erode, Salem, and
                nearby areas in Tamil Nadu and Kerala.
              </p>
            </article>
          </div>
        </section>

        <section className="section" id="services">
          <div className="section-title-wrap">
            <p className="section-tag">Services</p>
            <h2>Custom interior services for homes and businesses.</h2>
          </div>
          <div className="services-layout">
            <div>
              <h3>Core Interior Services</h3>
              <ul className="chip-list">
                {services.map((service) => (
                  <li key={service}>{service}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3>Shop Interior Expertise</h3>
              <ul className="chip-list">
                {shopInteriors.map((shop) => (
                  <li key={shop}>{shop}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="section" id="projects">
          <div className="section-title-wrap">
            <p className="section-tag">Project Gallery</p>
            <h2>Recent style directions and completed interiors.</h2>
          </div>
          <div className="gallery-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.title}>
                <img src={project.image} alt={project.title} loading="lazy" />
                <div className="project-info">
                  <h3>{project.title}</h3>
                  <p>{project.place}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section section-contact" id="contact">
          <div className="section-title-wrap">
            <p className="section-tag">Contact</p>
            <h2>Discuss your interior requirement today.</h2>
          </div>
          <div className="contact-grid">
            <div className="contact-card">
              <h3>Contact Information</h3>
              <p>
                <strong>Phone:</strong> <a href="tel:+918610855872">+91 86108 55872</a>
              </p>
              <p>
                <strong>Email:</strong> <a href="mailto:sakthiinteriorpollachi@gmail.com">sakthiinteriorpollachi@gmail.com</a>
              </p>
              <p>
                <strong>Address:</strong> Pollachi, Tamil Nadu, India
              </p>
              <p>
                <strong>Business:</strong> Residential and Commercial Interior Design
              </p>
              <div className="socials">
                {socialLinks.map((item) => (
                  <a key={item.label} href={item.href} target="_blank" rel="noreferrer">
                    {item.label}
                  </a>
                ))}
              </div>
            </div>

            <div className="map-frame" aria-label="Google map showing Sakthi Interior Pollachi location">
              <iframe
                title="Sakthi Interior Pollachi Map"
                src="https://www.google.com/maps?q=Sakthi+Interior+Pollachi+Tamil+Nadu&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>© {new Date().getFullYear()} Sakthi Interior Pollachi. All rights reserved.</p>
        <p>#pollachicarpenter #modularkitchenpollachi #sakthiinteriorpollachi</p>
      </footer>

      <a
        className="whatsapp-float"
        href={whatsappLink}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
      >
        WhatsApp
      </a>
    </>
  );
}

export default App;
