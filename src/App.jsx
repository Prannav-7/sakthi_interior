const services = [
  {
    title: "Bedroom Interior",
    description:
      "Wardrobes, lofts, side tables, and custom storage layouts for modern family bedrooms.",
    image:
      "https://images.unsplash.com/photo-1616594039964-3f5e1387adf7?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Modular Kitchen",
    description:
      "Space-efficient modular kitchens with premium hardware and easy-to-maintain finishes.",
    image:
      "https://images.unsplash.com/photo-1556912173-46c336c7fd55?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "TV Units & Living",
    description:
      "Elegant TV walls, display shelves, and storage units designed to elevate living rooms.",
    image:
      "https://images.unsplash.com/photo-1615529182904-14819c35db37?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Shop Interior",
    description:
      "Functional and attractive shop setups for fancy, garment, medical, textile, and jewelry stores.",
    image:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Office Interior",
    description:
      "Smart office cabinetry and workspace planning for productive and professional environments.",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Villa & Home Interior",
    description:
      "Complete interior execution for villas, individual houses, and apartment projects.",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb3?auto=format&fit=crop&w=1200&q=80",
  },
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
  {
    title: "Compact Apartment Kitchen",
    place: "Pollachi",
    image:
      "https://images.unsplash.com/photo-1565538810643-b5bdb714032a?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Premium Wardrobe Project",
    place: "Coimbatore",
    image:
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Bakery Shop Setup",
    place: "Udumalai",
    image:
      "https://images.unsplash.com/photo-1488459716781-31db52582fe9?auto=format&fit=crop&w=1200&q=80",
  },
];

const processSteps = [
  {
    title: "Free Site Visit",
    description:
      "We understand your space, needs, and budget with a practical on-site discussion.",
  },
  {
    title: "Design & Material Plan",
    description:
      "You receive layout suggestions, finish options, and a transparent work scope.",
  },
  {
    title: "Manufacturing & Execution",
    description:
      "Our team executes carpentry and installation with quality checks at each stage.",
  },
  {
    title: "Handover & Support",
    description:
      "Final inspection, neat handover, and support for post-completion adjustments.",
  },
];

const whyChooseUs = [
  "Experience serving homes and shops across Tamil Nadu since 2016",
  "Practical, storage-first layouts that suit real daily use",
  "Custom finishes with attention to durability and maintenance",
  "On-time communication from concept to final handover",
];

const testimonials = [
  {
    name: "Arun Kumar",
    location: "Pollachi",
    text: "Our modular kitchen and TV unit came out exactly as promised. Finish quality and detailing were excellent.",
  },
  {
    name: "Nivetha S",
    location: "Udumalai",
    text: "Very professional team. They planned storage smartly and completed our bedroom interiors on schedule.",
  },
  {
    name: "Ramesh Textile",
    location: "Tiruppur",
    text: "They transformed our shop interior with better display flow and clean lighting integration.",
  },
];

const faqs = [
  {
    question: "Do you handle complete home interiors?",
    answer:
      "Yes. We handle full interior packages for villas, individual houses, and apartments.",
  },
  {
    question: "Do you take commercial projects?",
    answer:
      "Yes. We execute all types of commercial interiors including shops, offices, and medical stores.",
  },
  {
    question: "Can we request a site visit before finalizing?",
    answer:
      "Absolutely. We provide consultation and site visits to understand requirements before execution.",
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
          <div className="hero-layout">
            <div className="hero-copy">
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
            </div>

            <aside className="hero-visual" aria-label="Interior design highlights">
              <img
                src="https://images.unsplash.com/photo-1600566753051-f0b89df2dd90?auto=format&fit=crop&w=1400&q=80"
                alt="Premium interior workspace and living design"
              />
              <div className="hero-visual-badge">
                <strong>End-to-End Execution</strong>
                <span>Design, carpentry, and final installation</span>
              </div>
            </aside>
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
          <p className="section-intro">
            Sakthi Interior Pollachi has been helping families and business owners create
            well-planned spaces since 2016. From compact home storage to full commercial
            shop layouts, every project is designed for daily use, durability, and style.
          </p>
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
          <div className="services-grid">
            {services.map((service) => (
              <article className="service-card" key={service.title}>
                <img src={service.image} alt={service.title} loading="lazy" />
                <div className="service-card-body">
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </div>
              </article>
            ))}
          </div>
          <div className="services-layout services-layout-secondary">
            <div>
              <h3>Shop Interior Expertise</h3>
              <ul className="chip-list">
                {shopInteriors.map((shop) => (
                  <li key={shop}>{shop}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3>Why Clients Choose Us</h3>
              <ul className="benefit-list">
                {whyChooseUs.map((item) => (
                  <li key={item}>{item}</li>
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
          <p className="section-intro">
            Explore snapshots from our residential and commercial interior work across
            Pollachi and nearby cities.
          </p>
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

        <section className="section" id="process">
          <div className="section-title-wrap">
            <p className="section-tag">How We Work</p>
            <h2>A clear process from idea to handover.</h2>
          </div>
          <div className="process-grid">
            {processSteps.map((step, index) => (
              <article className="process-card" key={step.title}>
                <span className="process-number">0{index + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="testimonials">
          <div className="section-title-wrap">
            <p className="section-tag">Client Feedback</p>
            <h2>What customers say about Sakthi Interior.</h2>
          </div>
          <div className="testimonial-grid">
            {testimonials.map((item) => (
              <article className="testimonial-card" key={item.name}>
                <p>{item.text}</p>
                <h3>{item.name}</h3>
                <span>{item.location}</span>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="faq">
          <div className="section-title-wrap">
            <p className="section-tag">FAQ</p>
            <h2>Frequently asked questions.</h2>
          </div>
          <div className="faq-grid">
            {faqs.map((item) => (
              <article className="faq-card" key={item.question}>
                <h3>{item.question}</h3>
                <p>{item.answer}</p>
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
