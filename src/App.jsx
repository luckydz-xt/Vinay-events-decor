import "./App.css";
import hero from "./assets/hero.webp";
import birthday from "./assets/birthday.jpg";
import wedding from "./assets/wedding.jpg";
import bride from "./assets/bride.jpg";
import groom from "./assets/groom.jpg";
import anniversary from "./assets/anniversary.jpg";
import home from "./assets/home.jpg";
import { FaWhatsapp } from "react-icons/fa";

function App() {
  return (
    <>
      {/* Navbar */}
      <nav className="navbar">
        <div className="logo">Vinay Events And Decor </div>

        <ul>
          <li><a href="#home">Home</a></li>
<li><a href="#about">About</a></li>
<li><a href="#services">Services</a></li>
<li><a href="#gallery">Gallery</a></li>
<li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      {/* Hero Section */}
      <section
  id="home"
  className="hero"
  style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,.6), rgba(0,0,0,.6)), url(${hero})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <h1>
          Make Every <br />
          Celebration Special
        </h1>

        <p>
          Luxury Birthday Decoration <br />
          Wedding Decoration <br />
          Bride & Groom Entry <br />
          Balloon Decoration <br />
          Available in Indore & Nearby Cities
        </p>

        <div className="hero-buttons">
          <a
            href="https://wa.me/917697304293?text=Hello%20Vinay%20Event%20Decor"
            target="_blank"
            rel="noreferrer"
          >
            <button>Book Now</button>
          </a>

          <a href="tel:+917697304293">
            <button className="call-btn">Call Now</button>
          </a>
        </div>
      </section>

      {/* About */}
      <section id="about" className="about">
        <div className="about-text">
          <h2>About Vinay Event Decor</h2>

          <p>
            VINAY Event Decor is one of the trusted event decoration services
            in Indore. We create beautiful decorations for birthdays,
            weddings, anniversaries, bride & groom entries, baby showers and
            customized events.
          </p>

          <p>
            Our mission is to make every celebration memorable with premium
            decorations, creative ideas and affordable prices.
          </p>

         <a href="#contact">
  <button>Contact Us</button>
</a>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="why">
        <h2>Why Choose Us?</h2>

        <div className="why-container">
          <div className="why-card">
            <h3>⭐ Premium Quality</h3>
            <p>High-quality decoration materials and elegant designs.</p>
          </div>

          <div className="why-card">
            <h3>⏰ On-Time Setup</h3>
            <p>We complete every decoration before your event starts.</p>
          </div>

          <div className="why-card">
            <h3>🎨 Custom Themes</h3>
            <p>Decoration designed exactly according to your choice.</p>
          </div>

          <div className="why-card">
            <h3>💰 Affordable Pricing</h3>
            <p>Premium decoration at reasonable prices.</p>
          </div>
        </div>
      </section>

      {/* Services */}
     <section id="services" className="services">
        <h2>Our Services</h2>

        <div className="service-container">
          <div className="card">
            <h3>🎈 Birthday Decoration</h3>
            <p>Beautiful balloon decoration for birthdays.</p>
          </div>

          <div className="card">
            <h3>💍 Wedding Decoration</h3>
            <p>Luxury wedding stage and venue decoration.</p>
          </div>

          <div className="card">
            <h3>👰 Bride Entry</h3>
            <p>Royal bride entry with flowers and lights.</p>
          </div>

          <div className="card">
            <h3>🤵 Groom Entry</h3>
            <p>Grand groom entry with smoke & lighting.</p>
          </div>

          <div className="card">
            <h3>🎉 Anniversary Decoration</h3>
            <p>Romantic anniversary decoration.</p>
          </div>

          <div className="card">
            <h3>🏠 Home Decoration</h3>
            <p>Customized home & surprise decorations.</p>
          </div>
        </div>
      </section>
            {/* Packages */}
      <section className="packages">
        <h2>Our Packages</h2>

        <div className="package-container">
          <div className="package-card">
            <h3>🥉 Silver Package</h3>
            <h1>₹2,999</h1>

            <ul>
              <li>✔ Balloon Decoration</li>
              <li>✔ Happy Birthday Led</li>
              <li>✔ Balloon Arch/Ring</li>
              
            </ul>

            <a
  href="https://wa.me/917697304293?text=Hello%20Vinay%20Event%20Decor,%20I%20want%20to%20book%20the%20Silver%20Package."
  target="_blank"
  rel="noreferrer"
>
  <button>Book Now</button>
</a>
          </div>

          <div className="package-card popular">
            <span>Most Popular</span>

            <h3>🥈 Gold Package</h3>

            <h1>₹5,999</h1>

            <ul>
              <li>✔ Premium Balloon Decoration/Arch</li>
              <li>✔ LED Lights</li>
              <li>✔ Name Board</li>
              <li>✔ Cake Table Decoration</li>
              
            </ul>

            <a
  href="https://wa.me/917697304293?text=Hello%20Vinay%20Event%20Decor,%20I%20want%20to%20book%20the%20Gold%20Package."
  target="_blank"
  rel="noreferrer"
>
  <button>Book Now</button>
</a>
          </div>

          <div className="package-card">
            <h3>🥇 Premium Package</h3>

            <h1>₹9,999+</h1>

            <ul>
              <li>✔ Luxury Theme</li>
              <li>✔ Flower Decoration</li>
              <li>✔ Bride/Groom Entry</li>
              <li>✔ Smoke Effect</li>
              <li>✔ Complete Entry Setup</li>
              <li>ONLY FOR WEDDING </li>
            </ul>

            <a
  href="https://wa.me/917697304293?text=Hello%20Vinay%20Event%20Decor,%20I%20want%20to%20book%20the%20Premium%20Package."
  target="_blank"
  rel="noreferrer"
>
  <button>Book Now</button>
</a>
          </div>
        </div>
      </section>

      {/* Gallery */}
     <section id="gallery" className="gallery">
        <h2>Our Gallery</h2>

        <div className="gallery-grid">
          <img src={birthday} alt="Birthday Decoration" />
          <img src={wedding} alt="Wedding Decoration" />
          <img src={bride} alt="Bride Entry" />
          <img src={groom} alt="Groom Entry" />
          <img src={anniversary} alt="Anniversary Decoration" />
          <img src={home} alt="Home Decoration" />
        </div>
      </section>

      {/* Reviews */}
      <section className="reviews">
        <h2>What Our Customers Say</h2>

        <div className="review-container">
          <div className="review-card">
            <h3>⭐⭐⭐⭐⭐</h3>
            <p>
              Amazing birthday decoration. Everything was exactly as promised.
              Highly recommended!
            </p>
            <h4>- Rahul Sharma</h4>
          </div>

          <div className="review-card">
            <h3>⭐⭐⭐⭐⭐</h3>
            <p>
              Beautiful wedding decoration and very professional team.
            </p>
            <h4>- Priya Verma</h4>
          </div>

          <div className="review-card">
            <h3>⭐⭐⭐⭐⭐</h3>
            <p>
              Best decoration service in Indore. Affordable and on time.
            </p>
            <h4>- Amit Patel</h4>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="contact">
        <h2>Contact Us</h2>

        <div className="contact-box">
          <h3>📞 Call Us</h3>
          <p>+91 7697304293</p>

          <h3>📍 Location</h3>
          <p>Indore, Madhya Pradesh</p>

          <h3>🕒 Working Hours</h3>
          <p>24 hours</p>
        </div>
      </section>

      <section className="map">

<h2>Our Location</h2>

<iframe
title="Vinay Event Decor"
src="https://www.google.com/maps?q=Indore,Madhya%20Pradesh&output=embed"
width="100%"
height="450"
style={{ border: 0 }}
allowFullScreen=""
loading="lazy"
></iframe>

</section>


      {/* Footer */}
      <footer className="footer">
        <h2>Vinay Event Decor</h2>

        <p>Luxury Event Decoration in Indore & Nearby Cities</p>

        <p>📞 +91 7697304293</p>

        <p>© 2026 Vinay Event Decor. All Rights Reserved.</p>
       
        <h3>Follow Us</h3>

<p>
  <a
    href="https://instagram.com/vinay_events_19"
    target="_blank"
    rel="noreferrer"
  >
    Instagram
  </a>
  {" | "}
  Facebook | WhatsApp
</p>
      </footer>

      {/* WhatsApp Floating Button */}
      <a
        href="https://wa.me/917697304293?text=Hello%20VINAY%20Event%20Decor"
        className="whatsapp"
        target="_blank"
        rel="noreferrer"
      >
        <FaWhatsapp />
      </a>
    </>
  );
}

export default App;