import { Link } from "react-router-dom";
import categories from "../../data/categories";

const colors = ["category-aqua", "category-lilac", "category-peach", "category-blue", "category-pink", "category-yellow"];
function Categories() {
  return (
    <section className="home-section category-section">
      <div className="section-heading">
        <div><span className="section-kicker">A LITTLE BIT OF EVERYTHING</span><h2>Find your kind <em>of thing.</em></h2><p>From everyday essentials to things you didn’t know you needed.</p></div>
        <Link to="/products" className="section-link">View all categories <span>↗</span></Link>
      </div>
      <div className="category-grid">
        {categories.map((category, i) => (
          <Link to={`/products?category=${encodeURIComponent(category.name)}`} className={`category-tile ${colors[i % colors.length]}`} key={category.id}>
            <span className="category-number">0{i + 1}</span>
            <img src={category.image} alt={category.name} />
            <div className="category-tile-bottom"><div><h3>{category.name}</h3><span>Explore collection</span></div><span className="category-arrow">↗</span></div>
          </Link>
        ))}
      </div>
    </section>
  );
}
export default Categories;
