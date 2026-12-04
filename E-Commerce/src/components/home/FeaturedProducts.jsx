import { Link } from "react-router-dom";
import { FaHeart, FaArrowRight } from "react-icons/fa";
import products from "../../data/products";

function FeaturedProducts() {
  const featuredProducts = products.slice(0, 8);
  return (
    <section id="featured" className="home-section featured-section">
      <div className="section-heading">
        <div><span className="section-kicker">THE GOOD STUFF</span><h2>Popular right <em>now.</em></h2><p>Customer favourites, handpicked for your everyday.</p></div>
        <Link to="/products" className="section-link">Shop all products <span>↗</span></Link>
      </div>
      <div className="product-grid">
        {featuredProducts.map((product, i) => (
          <article className={`editorial-product product-tone-${i % 4}`} key={product.id}>
            <Link to={`/products/${product.id}`} className="editorial-product-image"><span className="product-tag">{i === 0 ? "BESTSELLER" : i === 1 ? "JUST DROPPED" : i === 2 ? "TRENDING" : "GOOD PICK"}</span><button className="product-heart" type="button" aria-label="View wishlist"><FaHeart /></button><img src={product.image} alt={product.name} /><span className="quick-view">Quick view ↗</span></Link>
            <div className="editorial-product-info"><span className="product-category-label">{product.category}</span><Link to={`/products/${product.id}`} className="editorial-product-title">{product.name}</Link><div className="product-meta-row"><strong>₹{product.price}</strong><span className="product-rating">★ {product.rating}</span></div><Link to={`/products/${product.id}`} className="product-shop-link">Discover product <FaArrowRight /></Link></div>
          </article>
        ))}
      </div>
      <div className="featured-bottom"><span>GOOD DESIGN. GOOD PRICE. GOOD DAY.</span><Link to="/products">Discover all finds <FaArrowRight /></Link></div>
    </section>
  );
}
export default FeaturedProducts;
