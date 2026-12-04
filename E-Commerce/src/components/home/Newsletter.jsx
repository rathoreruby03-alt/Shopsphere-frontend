import { useState } from "react";
import { FaArrowRight } from "react-icons/fa";
function Newsletter() {
  const [email, setEmail] = useState("");
  const handleSubmit = (e) => { e.preventDefault(); if (!email) { alert("Please enter your email."); return; } alert("Thank you for subscribing!"); setEmail(""); };
  return <section className="newsletter-editorial"><div className="newsletter-mark">✳</div><div className="newsletter-copy"><span className="section-kicker">A GOOD EMAIL, ONCE IN A WHILE</span><h2>Good finds land<br /><em>in your inbox.</em></h2><p>New arrivals, fresh inspiration and little treats. No noise, just the good stuff.</p></div><form onSubmit={handleSubmit} className="newsletter-form"><label htmlFor="newsletter-email">YOUR EMAIL ADDRESS</label><div className="newsletter-input-row"><input id="newsletter-email" type="email" placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} required /><button type="submit" aria-label="Subscribe"><FaArrowRight /></button></div><small>By subscribing, you agree to our privacy policy.</small></form></section>;
}
export default Newsletter;
