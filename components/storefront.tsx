
"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { products } from "@/data/products";
import { siteContent } from "@/data/site-content";

function formatPrice(price: number) {
  return `Rs. ${price.toLocaleString("en-IN")}`;
}

function buildWhatsAppLink(message: string) {
  return `https://wa.me/${siteContent.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

function getAgeGroup(ageMonths: number) {
  if (ageMonths <= 10) return "young";
  if (ageMonths <= 14) return "mid";
  return "mature";
}

export function Storefront() {
  const [search, setSearch] = useState("");
  const [breed, setBreed] = useState("all");
  const [price, setPrice] = useState("all");
  const [age, setAge] = useState("all");
  const [cart, setCart] = useState<typeof products>([]);

  const featuredBird = products[0];

  const filteredProducts = useMemo(() => {
    const term = search.trim().toLowerCase();

    return products.filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(term) ||
        product.breed.toLowerCase().includes(term) ||
        product.color.toLowerCase().includes(term);

      return (
        matchesSearch &&
        (breed === "all" || product.breed === breed) &&
        (price === "all" || product.price <= Number(price)) &&
        (age === "all" || getAgeGroup(product.ageMonths) === age)
      );
    });
  }, [age, breed, price, search]);

  const total = useMemo(
    () => cart.reduce((sum, item) => sum + item.price, 0),
    [cart]
  );

  const cartWhatsappLink = useMemo(() => {
    if (!cart.length) {
      return buildWhatsAppLink("Hello, I want to order from your website.");
    }

    const items = cart
      .map((item, index) => `${index + 1}. ${item.name} - ${formatPrice(item.price)}`)
      .join("\n");

    return buildWhatsAppLink(
      `Hello, I want to order these roosters:\n${items}\nTotal: ${formatPrice(total)}`
    );
  }, [cart, total]);

  return (
    <>
      <header className="site-header">
        <div className="container nav-wrap">
          <a className="brand" href="#top">
            <span className="brand-badge">RR</span>
            <span>
              <strong>{siteContent.brandName}</strong>
              <small>{siteContent.tagline}</small>
            </span>
          </a>

          <nav className="nav-links" aria-label="Primary navigation">
            <a href="#roosters">Roosters</a>
            <a href="#gallery">Gallery</a>
            <a href="#reviews">Reviews</a>
            <a href="#delivery">Delivery</a>
            <a href="#contact">Contact</a>
          </nav>

          <div className="nav-actions">
            <a className="button button-soft" href="#cart">
              Cart <span>{cart.length}</span>
            </a>
            <a
              className="button button-primary"
              href={buildWhatsAppLink("Hello, I want to order a rooster.")}
              target="_blank"
              rel="noreferrer"
            >
              Order on WhatsApp
            </a>
          </div>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="container hero-grid">
            <div className="hero-copy">
              <p className="eyebrow">Trusted farm-raised stock</p>
              <h1>Professional rooster sales with real bird photos and easy ordering.</h1>
              <p className="hero-text">
                Every listing includes breed, age, weight, health, feed, vaccination,
                delivery information, and clear pricing so customers can buy with confidence.
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href="#roosters">
                  Browse Stock
                </a>
                <a
                  className="button button-outline"
                  href={buildWhatsAppLink("Hello, I have a question about your roosters.")}
                  target="_blank"
                  rel="noreferrer"
                >
                  Ask on WhatsApp
                </a>
              </div>
              <ul className="hero-highlights">
                <li>Healthy birds guaranteed</li>
                <li>UPI and Cash on Delivery available</li>
                <li>Mobile-friendly ordering</li>
              </ul>
            </div>

            <aside className="hero-panel">
              <div className="hero-card">
                <div className="hero-image-wrap">
                  <Image
                    src={featuredBird.image}
                    alt={featuredBird.imageAlt}
                    width={720}
                    height={480}
                    priority
                    className="cover-image"
                  />
                </div>
                <p className="card-label">Today&apos;s featured bird</p>
                <h2>{featuredBird.name}</h2>
                <p className="price-line">
                  {formatPrice(featuredBird.price)} <span>{featuredBird.offer}</span>
                </p>
                <ul className="spec-list">
                  <li><strong>Age:</strong> {featuredBird.ageMonths} months</li>
                  <li><strong>Weight:</strong> {featuredBird.weight}</li>
                  <li><strong>Color:</strong> {featuredBird.color}</li>
                  <li><strong>Health:</strong> {featuredBird.health}</li>
                </ul>
              </div>
            </aside>
          </div>
        </section>

        <section className="trust-strip">
          <div className="container trust-grid">
            <article><strong>100+</strong><span>Gallery-ready media slots</span></article>
            <article><strong>Vaccinated</strong><span>Health shown on each listing</span></article>
            <article><strong>UPI + COD</strong><span>Flexible payment support</span></article>
            <article><strong>Fast response</strong><span>WhatsApp order flow</span></article>
          </div>
        </section>

        <section className="section container" id="roosters">
          <div className="section-head">
            <div>
              <p className="eyebrow">Available stock</p>
              <h2>Browse premium roosters</h2>
            </div>
            <p>Filter by breed, price, or age to quickly find the right bird.</p>
          </div>

          <div className="filter-bar">
            <label>
              <span>Search</span>
              <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search breed or color" />
            </label>
            <label>
              <span>Breed</span>
              <select value={breed} onChange={(event) => setBreed(event.target.value)}>
                <option value="all">All breeds</option>
                <option value="Aseel">Aseel</option>
                <option value="Kadaknath">Kadaknath</option>
                <option value="Country">Country</option>
              </select>
            </label>
            <label>
              <span>Max price</span>
              <select value={price} onChange={(event) => setPrice(event.target.value)}>
                <option value="all">Any price</option>
                <option value="5000">Up to Rs. 5,000</option>
                <option value="8000">Up to Rs. 8,000</option>
                <option value="12000">Up to Rs. 12,000</option>
              </select>
            </label>
            <label>
              <span>Age</span>
              <select value={age} onChange={(event) => setAge(event.target.value)}>
                <option value="all">Any age</option>
                <option value="young">Up to 10 months</option>
                <option value="mid">11 to 14 months</option>
                <option value="mature">15+ months</option>
              </select>
            </label>
          </div>

          <div className="product-grid">
            {filteredProducts.length ? filteredProducts.map((product) => (
              <article className="product-card" key={product.id}>
                <div className="product-image-wrap">
                  <Image
                    src={product.image}
                    alt={product.imageAlt}
                    width={640}
                    height={420}
                    className="cover-image"
                  />
                  <span className="product-badge">{product.breed}</span>
                </div>
                <div className="product-title-row">
                  <h3>{product.name}</h3>
                  <span className="offer-tag">{product.offer}</span>
                </div>
                <p className="product-meta">
                  {product.color} | {product.weight} | {product.ageMonths} months
                </p>
                <div className="product-price">
                  <span>{formatPrice(product.price)}</span>
                </div>
                <div className="product-details">
                  <div className="detail-pill"><strong>Health:</strong> {product.health}</div>
                  <div className="detail-pill"><strong>Strength:</strong> {product.strength}</div>
                  <div className="detail-pill"><strong>Feed:</strong> {product.feeding}</div>
                  <div className="detail-pill"><strong>Vaccination:</strong> {product.vaccination}</div>
                </div>
                <div className="product-actions">
                  <button
                    className="button button-soft button-small"
                    type="button"
                    onClick={() => setCart((current) => [...current, product])}
                  >
                    Add to Cart
                  </button>
                  <a
                    className="button button-primary button-small"
                    href={buildWhatsAppLink(`Hello, I want to buy ${product.name} for ${formatPrice(product.price)}.`)}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Buy Now
                  </a>
                </div>
              </article>
            )) : (
              <div className="no-results">No roosters match these filters. Try a wider search.</div>
            )}
          </div>
        </section>

        <section className="section section-alt">
          <div className="container order-grid">
            <div id="cart" className="cart-panel">
              <p className="eyebrow">Simple checkout</p>
              <h2>Cart and WhatsApp ordering</h2>
              <div className="cart-items">
                {cart.length ? cart.map((item, index) => (
                  <div className="cart-row" key={`${item.id}-${index}`}>
                    <div>
                      <strong>{item.name}</strong>
                      <small>{item.breed} | {formatPrice(item.price)}</small>
                    </div>
                    <button type="button" onClick={() => setCart((current) => current.filter((_, itemIndex) => itemIndex !== index))}>
                      Remove
                    </button>
                  </div>
                )) : (
                  <p className="empty-cart">No roosters added yet.</p>
                )}
              </div>
              <div className="cart-footer">
                <div><span>Total</span><strong>{formatPrice(total)}</strong></div>
                <a className="button button-primary full" href={cartWhatsappLink} target="_blank" rel="noreferrer">
                  Order Cart on WhatsApp
                </a>
              </div>
            </div>

            <div className="payment-panel">
              <p className="eyebrow">Payment and delivery</p>
              <h2>Trust-building details</h2>
              <div className="payment-cards">
                <article><h3>UPI Payments</h3><p>Google Pay, PhonePe, Paytm, and any UPI app.</p><small>UPI ID: {siteContent.upiId}</small></article>
                <article><h3>Cash on Delivery</h3><p>Available for selected nearby delivery zones.</p><small>COD subject to area</small></article>
                <article><h3>Delivery Status</h3><p>Customers can track order progress clearly.</p><small>Confirmed, Shipped, Delivered</small></article>
              </div>
            </div>
          </div>
        </section>

        <section className="section container" id="delivery">
          <div className="section-head">
            <div>
              <p className="eyebrow">Shipping details</p>
              <h2>Delivery information</h2>
            </div>
            <p>Clear expectations help buyers trust the farm and place orders faster.</p>
          </div>
          <div className="info-grid">
            <article className="info-card"><h3>Delivery Areas</h3><p>{siteContent.deliveryAreas}</p></article>
            <article className="info-card"><h3>Delivery Charges</h3><p>{siteContent.deliveryCharges}</p></article>
            <article className="info-card"><h3>Estimated Time</h3><p>{siteContent.deliveryTime}</p></article>
            <article className="info-card"><h3>Trust Policy</h3><p>Healthy birds guaranteed with return and refund section ready.</p></article>
          </div>
        </section>

        <section className="section section-gallery" id="gallery">
          <div className="container">
            <div className="section-head">
              <div>
                <p className="eyebrow">Farm gallery</p>
                <h2>Photos and video-ready showcase</h2>
              </div>
              <p>Replace these sample files with your real rooster photos and video thumbnails.</p>
            </div>
            <div className="gallery-grid">
              {siteContent.galleryImages.map((image, index) => (
                <figure className={`gallery-tile${index === 0 ? " tall" : ""}${index === 4 ? " wide" : ""}`} key={image.src}>
                  <Image src={image.src} alt={image.alt} width={900} height={900} className="cover-image" />
                  <figcaption>{image.label}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="section container" id="reviews">
          <div className="section-head">
            <div>
              <p className="eyebrow">Customer confidence</p>
              <h2>Reviews and trust</h2>
            </div>
            <p>Reviews help first-time buyers trust your birds, pricing, and delivery process.</p>
          </div>
          <div className="reviews-grid">
            <article className="review-card"><strong>4.9/5 rating</strong><p>Bird received exactly as shown in photos. Healthy and strong quality.</p><span>Ramesh, Vijayawada</span></article>
            <article className="review-card"><strong>Trusted seller</strong><p>Quick WhatsApp support and clear vaccination details.</p><span>Arun, Hyderabad</span></article>
            <article className="review-card"><strong>Repeat customer</strong><p>Honest pricing and good combo offers for multiple birds.</p><span>Imran, Bengaluru</span></article>
          </div>
        </section>
      </main>

      <footer className="site-footer" id="contact">
        <div className="container footer-grid">
          <div>
            <h2>{siteContent.brandName}</h2>
            <p>Professional rooster sales with honest listings and mobile-friendly ordering.</p>
          </div>
          <div>
            <h3>Contact</h3>
            <ul>
              <li>Phone: {siteContent.phoneNumber}</li>
              <li>WhatsApp: {siteContent.phoneNumber}</li>
              <li>Email: {siteContent.email}</li>
              <li>Location: {siteContent.location}</li>
            </ul>
          </div>
          <div>
            <h3>Useful Info</h3>
            <ul>
              <li>Healthy birds guaranteed</li>
              <li>Return/refund policy section ready</li>
              <li>Bulk and combo offers available</li>
            </ul>
          </div>
        </div>
      </footer>
    </>
  );
}
