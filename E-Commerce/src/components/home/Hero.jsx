import { Link } from "react-router-dom";
import { FaArrowRight, FaBolt, FaShippingFast, FaShieldAlt } from "react-icons/fa";

function Hero() {
  return (
    <section className="shop-hero">
      <div className="shop-hero-inner">
        <div className="hero-copy">
          <span className="eyebrow"><span className="eyebrow-dot" /> THE EVERYDAY UPGRADE</span>
          <h1>Good things.<br /><em>Great finds.</em></h1>
          <p>Discover the little things that make a big difference. Curated tech, lifestyle essentials and design-led favourites, all in one place.</p>
          <div className="hero-actions">
            <Link to="/products" className="shop-btn shop-btn-yellow">Shop the collection <FaArrowRight /></Link>
            <Link to="/products" className="hero-text-link">Explore categories <span>↗</span></Link>
          </div>
          <div className="hero-perks">
            <span><FaShippingFast /> Free shipping over ₹999</span>
            <span><FaShieldAlt /> Easy 7-day returns</span>
          </div>
        </div>
        <div className="hero-art" aria-label="Featured instant camera product display">
          <div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" />
          <div className="hero-sun" />
          <div className="hero-product-label">DESIGNED FOR<br /><b>YOUR EVERYDAY</b></div>
          <img src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1000&q=90" alt="Modern camera" />
          <div className="hero-floating-note"><span className="note-icon"><FaBolt /></span><span><small>THE NEW EDIT</small><b>Fresh finds, just in</b></span><span className="note-arrow">↗</span></div>
          <div className="hero-index">01 <span /> 03</div>
        </div>
      </div>
      <div className="hero-bottom-strip"><span>CURATED FINDS</span><span>THOUGHTFUL DESIGN</span><span>BETTER EVERYDAY LIVING</span><span>MADE FOR YOU ✳</span></div>
    </section>
  );
}
export default Hero;
