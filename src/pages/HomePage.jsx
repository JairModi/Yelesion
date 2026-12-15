// VIEW (page-level) + wiring
// This is the one place that connects Controller (useContactForm) to View
// (ContactForm). HomePage itself still has zero state of its own.

import { Reveal } from "../components/Reveal";
import { SiteNav } from "../components/SiteNav";
import { ContactForm } from "../components/ContactForm";
import { useContactForm } from "../hooks/useContactForm";
import { products } from "../models/productsModel";
import { ProductCard } from "../components/ProductCard";

export function HomePage() {
  const contactForm = useContactForm();

  return (
    <main className="company-page">
      <SiteNav />
      <section className="hero" id="top">
        <div className="hero-motion" aria-hidden="true">
          <span></span>
          <span></span>
          <span></span>
          <span></span>
        </div>
        <div className="hero-copy">
          <p className="eyebrow">
            Software solutions <span>•</span> Technology in motion
          </p>
          <h1>
            Move ideas
            <br />
            <em>forward.</em>
          </h1>
          <p className="hero-intro">
            Yelesion builds thoughtful software that connects people, products
            and possibilities.
          </p>
          <a
            className="circle-link"
            href="#meaning"
            aria-label="Discover Yelesion"
          >
            <span>Discover</span>
            <b>↓</b>
          </a>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="art-ring art-ring-one"></div>
          <div className="art-ring art-ring-two"></div>
          <div className="art-glow"></div>
          <div className="signal-mark">
            <span></span>
            <i></i>
            <b></b>
          </div>
          <p className="art-caption">Connect / Evolve / Advance</p>
        </div>
      </section>
      <Reveal className="meaning" delay="1" id="meaning">
        <p className="section-index">01 / The idea behind Yelesion</p>
        <div>
          <h2>
            Technology that
            <br />
            <span>keeps moving.</span>
          </h2>
          <p className="meaning-copy">
            Yelesion represents the combination of technology, evolution and
            connection. The name reflects our vision of building software that
            connects people with innovative solutions and helps businesses
            move forward.
          </p>
        </div>
      </Reveal>
      <Reveal className="products" delay="2" id="products">
        <div className="products-heading">
          <p className="section-index">02 / What we build</p>
          <h2>
            Our
            <br />
            <span>products.</span>
          </h2>
        </div>
        <div className="product-grid">
          {products.map((product) => (
            <ProductCard product={product} key={product.name}>
              {product.image ? (
                <div
                  className={`product-thumb${product.imageFit === "contain" ? " product-thumb--contain" : ""}`}
                >
                  <img src={product.image} alt={product.imageAlt} />
                </div>
              ) : (
                <div
                  className="product-thumb product-thumb--placeholder"
                  aria-hidden="true"
                >
                  <span>{product.name}</span>
                </div>
              )}
              <div className="product-body">
                <p className="product-tag">{product.tag}</p>
                <h3>{product.name}</h3>
                <p>{product.description}</p>
                <ul className="product-stack">
                  {product.stack.map((tech) => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>
              </div>
            </ProductCard>
          ))}
        </div>
      </Reveal>
      <Reveal className="contact" delay="3" id="contact">
        <p className="section-index">03 / Let’s move forward</p>
        <h2>
          Have an idea
          <br />
          <em>in motion?</em>
        </h2>
        <p>
          Tell us where you want to go. We will help you find the way there.
        </p>
        <ContactForm
          email={contactForm.email}
          setEmail={contactForm.setEmail}
          submitted={contactForm.submitted}
          handleSubmit={contactForm.handleSubmit}
        />
      </Reveal>
      <footer>
        <p>Software solutions</p>
        <p>© 2026 Yelesion</p>
      </footer>
    </main>
  );
}
