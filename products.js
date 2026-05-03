// ============================================================
// PRODUCTS — products.js (FIXED VERSION)
// ============================================================

// Demo products (fallback)

const DEMO_PRODUCTS = [
  { id: '1', name: 'Clay Water Dispenser', category: 'storage', price: 99900, original_price: 125000, rating: 4.5, review_count: 128, image: 'images/water-dispenser.jpg', is_featured: true },
  { id: '2', name: 'Traditional Matka Pot', category: 'storage', price: 49900, original_price: 69900, rating: 4.8, review_count: 96, image: 'images/matka.jpg', is_featured: true },
  { id: '3', name: 'Handmade Clay Pot Set', category: 'cookware', price: 79900, original_price: 99900, rating: 4.6, review_count: 74, image: 'images/kitchen-set.jpg', is_featured: true },
  { id: '4', name: 'Clay Cooking Set', category: 'cookware', price: 119900, original_price: 149900, rating: 4.7, review_count: 112, image: 'images/cook-set.jpg', is_featured: true },
  { id: '5', name: 'Terracotta Diya Holder', category: 'decor', price: 29900, original_price: 39900, rating: 4.4, review_count: 53, image: 'images/premium-set.jpg', is_featured: true },
  { id: '6', name: 'Handcrafted Serving Bowls', category: 'serveware', price: 59900, original_price: 79900, rating: 4.5, review_count: 68, image: 'images/bowls.jpg', is_featured: true },
  { id: '7', name: 'Clay Kitchen Essentials Set', category: 'cookware', price: 89900, original_price: 109900, rating: 4.6, review_count: 89, image: 'images/premium-set.jpg', is_featured: false },
  { id: '8', name: 'Clay Handi Pan', category: 'cookware', price: 54900, original_price: 69900, rating: 4.3, review_count: 45, image: 'images/handi.jpg', is_featured: false },
  { id: '9', name: 'Stackable Clay Storage Pot', category: 'storage', price: 69900, original_price: 89900, rating: 4.5, review_count: 63, image: 'images/storage.jpg', is_featured: false },
  { id: '10', name: 'Kulhad Set (6 Pcs)', category: 'drinkware', price: 29900, original_price: 39900, rating: 4.8, review_count: 139, image: 'images/kulhad.jpg', is_featured: true },
  { id: '11', name: 'Clay Tea Pot', category: 'drinkware', price: 74900, original_price: 99900, rating: 4.7, review_count: 82, image: 'images/teapot.jpg', is_featured: false },
  { id: '12', name: 'Terracotta Planter Set', category: 'decor', price: 44900, original_price: 59900, rating: 4.4, review_count: 57, image: 'images/premium-set.jpg', is_featured: false },
];

let allProducts = [];
let filteredProducts = [];

// 🔄 LOAD PRODUCTS (SUPABASE + FALLBACK)
async function loadProducts() {
  const grid = document.getElementById('productsGrid');
  if (grid) grid.innerHTML = "Loading...";

  try {
    const { data, error } = await supabaseClient
      .from('products')
      .select('*');

    if (error) throw error;

    if (data && data.length > 0) {
      allProducts = data.map(p => ({
        ...p,
        image: p.image_url || p.image || 'images/matka.jpg'
      }));
    } else {
      allProducts = DEMO_PRODUCTS;
    }

  } catch (err) {
    console.log("Using demo products", err);
    allProducts = DEMO_PRODUCTS;
  }

  filteredProducts = [...allProducts];
  renderProducts();
}

// 🖼 RENDER PRODUCTS
function renderProducts() {
  const grid = document.getElementById('productsGrid');
  if (!grid) return;

  if (filteredProducts.length === 0) {
    grid.innerHTML = "<p>No products found</p>";
    return;
  }

  grid.innerHTML = filteredProducts.map(p => `
    <div class="product-card">
      <img 
  src="${p.image}" 
  class="product-img"
/>

      <div class="product-body">
        <div class="product-name">${p.name}</div>

        <div class="product-price">
          ₹${(p.price / 100).toLocaleString('en-IN')}
        </div>

        <button class="btn-primary"
          onclick="addToCart(${JSON.stringify(p).replace(/"/g, '&quot;')})">
          Add to Cart
        </button>
      </div>
    </div>
  `).join('');
}

// 🔍 FILTER PRODUCTS
function filterProducts() {
  const catEl = document.querySelector('input[name="cat"]:checked');
  const category = catEl ? catEl.value : 'all';

  if (category === 'all') {
    filteredProducts = allProducts;
  } else {
    filteredProducts = allProducts.filter(p => p.category === category);
  }

  renderProducts();
}

// 🚀 INIT
document.addEventListener('DOMContentLoaded', () => {
  const grid = document.getElementById('productsGrid');
  if (!grid) return;

  loadProducts();
});