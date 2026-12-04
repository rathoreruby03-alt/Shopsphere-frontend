import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";
function PromoBanner() {
  return <section className="home-section promo-editorial-wrap"><div className="promo-editorial"><div className="promo-editorial-copy"><span className="section-kicker">THE LITTLE JOYS EVENT</span><h2>Make room<br />for <em>something fun.</em></h2><p>Fresh tech, playful details and everyday upgrades worth getting excited about.</p><Link to="/products" className="shop-btn shop-btn-dark">Explore the edit <FaArrowRight /></Link><div className="promo-smallprint">NEW SEASON · NEW FAVOURITES · JUST FOR YOU</div></div><div className="promo-editorial-art"><div className="promo-circle">UP TO<br /><b>50%</b><br />OFF</div><img src="https://images.unsplash.com/photo-1593305841991-05c297ba4575?auto=format&fit=crop&w=1000&q=85" alt="Modern gaming and entertainment accessories" /><span className="promo-art-caption">THE PLAY EDIT / 2026</span></div></div></section>;
}
export default PromoBanner;
