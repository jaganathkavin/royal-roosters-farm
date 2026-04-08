const products = [
  {
    id: 1,
    name: "Champion Aseel",
    breed: "Aseel",
    ageMonths: 14,
    weight: "4.8 kg",
    color: "Dark red",
    health: "Active, vaccinated, vet-checked",
    feeding: "Corn mix, greens, protein supplement",
    price: 8500,
    offer: "10% off this week",
    strength: "Strong chest, confident stance, premium bloodline",
    image: "https://images.pexels.com/photos/34770/haan-crows-mohawk.jpg?cs=srgb&dl=pexels-pixabay-34770.jpg&fm=jpg"
  },
  {
    id: 2,
    name: "Black Pearl Kadaknath",
    breed: "Kadaknath",
    ageMonths: 11,
    weight: "3.9 kg",
    color: "Jet black",
    health: "Healthy, disease-free, vaccinated",
    feeding: "Millet, grains, mineral mix",
    price: 6200,
    offer: "Combo offer available",
    strength: "Rare breed, hardy body, premium farm care",
    image: "https://images.pexels.com/photos/20023474/pexels-photo-20023474.jpeg?cs=srgb&dl=pexels-erika-halasz-1168111-20023474.jpg&fm=jpg"
  },
  {
    id: 3,
    name: "Village King",
    breed: "Country",
    ageMonths: 9,
    weight: "3.4 kg",
    color: "Golden brown",
    health: "Energetic, vaccinated, ready for transport",
    feeding: "Local grains, sprouts, clean water schedule",
    price: 4200,
    offer: "Best value pick",
    strength: "Good stamina, active movement, adaptable nature",
    image: "https://images.pexels.com/photos/10913529/pexels-photo-10913529.jpeg?cs=srgb&dl=pexels-luis-sousa-166598074-10913529.jpg&fm=jpg"
  },
  {
    id: 4,
    name: "Royal Red Aseel",
    breed: "Aseel",
    ageMonths: 16,
    weight: "5.1 kg",
    color: "Copper red",
    health: "Premium condition, vaccinated, strong appetite",
    feeding: "Protein-rich grain plan with supplements",
    price: 11000,
    offer: "Includes free care guide",
    strength: "Powerful build, mature, impressive posture",
    image: "https://images.pexels.com/photos/15456264/pexels-photo-15456264.jpeg?cs=srgb&dl=pexels-messina-15456264.jpg&fm=jpg"
  },
  {
    id: 5,
    name: "Midnight Kadaknath",
    breed: "Kadaknath",
    ageMonths: 15,
    weight: "4.2 kg",
    color: "Glossy black",
    health: "Vet-checked, vaccinated, stress-free transport ready",
    feeding: "Balanced natural feed and herbal support",
    price: 7600,
    offer: "Buy 2 and save",
    strength: "Strong body, healthy feathers, excellent breed quality",
    image: "https://images.pexels.com/photos/14654821/pexels-photo-14654821.jpeg?cs=srgb&dl=pexels-raksasok-heng-10957066-14654821.jpg&fm=jpg"
  },
  {
    id: 6,
    name: "Farm Pride Country Rooster",
    breed: "Country",
    ageMonths: 13,
    weight: "3.8 kg",
    color: "Rust and cream",
    health: "Healthy, vaccinated, active daily exercise",
    feeding: "Mixed grains, greens, seasonal nutrition",
    price: 5100,
    offer: "Popular family-farm choice",
    strength: "Balanced temperament, strong legs, easy handling",
    image: "https://images.pexels.com/photos/13607889/pexels-photo-13607889.jpeg?cs=srgb&dl=pexels-jmhcarriger-13607889.jpg&fm=jpg"
  }
];

const cart = [];

const productGrid = document.getElementById("product-grid");
const searchInput = document.getElementById("search-input");
const breedFilter = document.getElementById("breed-filter");
const priceFilter = document.getElementById("price-filter");
const ageFilter = document.getElementById("age-filter");
const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");
const cartCount = document.getElementById("cart-count");
const whatsappCartLink = document.getElementById("whatsapp-cart-link");

function formatPrice(price) {
  return `Rs. ${price.toLocaleString("en-IN")}`;
}

function getAgeGroup(ageMonths) {
  if (ageMonths <= 10) return "young";
  if (ageMonths <= 14) return "mid";
  return "mature";
}

function createProductCard(product) {
  return `
    <article class="product-card">
      <div class="product-visual">
        <img class="product-photo" src="${product.image}" alt="${product.name}">
        <span>${product.breed}</span>
      </div>
      <div class="product-title-row">
        <h3>${product.name}</h3>
        <span class="offer-tag">${product.offer}</span>
      </div>
      <p class="product-meta">${product.color} | ${product.weight} | ${product.ageMonths} months</p>
      <div class="product-price"><span>${formatPrice(product.price)}</span></div>
      <div class="product-details">
        <div class="detail-pill"><strong>Health:</strong> ${product.health}</div>
        <div class="detail-pill"><strong>Strength:</strong> ${product.strength}</div>
        <div class="detail-pill"><strong>Feed:</strong> ${product.feeding}</div>
        <div class="detail-pill"><strong>Vaccination:</strong> Up to date</div>
      </div>
      <div class="product-actions">
        <button class="button button-soft button-small" type="button" data-add-cart="${product.id}">Add to Cart</button>
        <a
          class="button button-primary button-small"
          href="https://wa.me/919585677016?text=${encodeURIComponent(`Hello, I want to buy ${product.name} for ${formatPrice(product.price)}.`)}"
          target="_blank"
          rel="noreferrer"
        >
          Buy Now
        </a>
      </div>
    </article>
  `;
}

function renderProducts() {
  const searchTerm = searchInput.value.trim().toLowerCase();
  const selectedBreed = breedFilter.value;
  const selectedPrice = priceFilter.value;
  const selectedAge = ageFilter.value;

  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm) ||
      product.breed.toLowerCase().includes(searchTerm) ||
      product.color.toLowerCase().includes(searchTerm);
    const matchesBreed = selectedBreed === "all" || product.breed === selectedBreed;
    const matchesPrice = selectedPrice === "all" || product.price <= Number(selectedPrice);
    const matchesAge = selectedAge === "all" || getAgeGroup(product.ageMonths) === selectedAge;
    return matchesSearch && matchesBreed && matchesPrice && matchesAge;
  });

  if (!filteredProducts.length) {
    productGrid.innerHTML = `<div class="no-results">No roosters match these filters. Try a wider search or contact on WhatsApp for fresh stock.</div>`;
    return;
  }

  productGrid.innerHTML = filteredProducts.map(createProductCard).join("");
}

function renderCart() {
  if (!cart.length) {
    cartItems.innerHTML = `<p class="empty-cart">No roosters added yet.</p>`;
    cartTotal.textContent = "Rs. 0";
    cartCount.textContent = "0";
    whatsappCartLink.href = "https://wa.me/919585677016?text=Hello%2C%20I%20want%20to%20order%20from%20your%20website.";
    return;
  }

  const total = cart.reduce((sum, item) => sum + item.price, 0);
  cartItems.innerHTML = cart.map((item, index) => `
    <div class="cart-row">
      <div>
        <strong>${item.name}</strong>
        <small>${item.breed} | ${formatPrice(item.price)}</small>
      </div>
      <button type="button" data-remove-cart="${index}">Remove</button>
    </div>
  `).join("");

  cartTotal.textContent = formatPrice(total);
  cartCount.textContent = String(cart.length);

  const message = cart.map((item, index) => `${index + 1}. ${item.name} - ${formatPrice(item.price)}`).join("\n");
  whatsappCartLink.href = `https://wa.me/919585677016?text=${encodeURIComponent(
    `Hello, I want to order these roosters:\n${message}\nTotal: ${formatPrice(total)}`
  )}`;
}

document.addEventListener("click", (event) => {
  const target = event.target;
  const addId = target.getAttribute("data-add-cart");
  if (addId) {
    const product = products.find((item) => item.id === Number(addId));
    if (product) {
      cart.push(product);
      renderCart();
    }
  }

  const removeIndex = target.getAttribute("data-remove-cart");
  if (removeIndex !== null) {
    cart.splice(Number(removeIndex), 1);
    renderCart();
  }
});

[searchInput, breedFilter, priceFilter, ageFilter].forEach((element) => {
  element.addEventListener("input", renderProducts);
  element.addEventListener("change", renderProducts);
});

renderProducts();
renderCart();
