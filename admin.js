// =============================
// ADMIN.JS (FIXED)
// =============================

// 🔹 Get logged-in user
async function getUser() {
  const { data: { session } } = await supabaseClient.auth.getSession();
  return session?.user || null;
}

// 🔒 Check login
document.addEventListener('DOMContentLoaded', async () => {
  const user = await getUser();

  if (!user) {
    alert("Please login first");
    window.location.href = "index.html";
    return;
  }

  loadMyProducts();
});

// ➕ Add product
async function loadProducts(featured = false) {
  try {
    const { data, error } = await supabaseClient
      .from('products')
      .select('*');

    console.log("Supabase data:", data);

    if (error) throw error;

    if (data && data.length > 0) {
      allProducts = data.map(p => ({
        id: p.id,
        name: p.name,
        category: p.category,
        price: p.price,
        original_price: p.original_price || p.price,

        image_url: p.image_url || 'images/kitchen-set.jpg',

        rating: 4.5,
        review_count: 50,
        is_featured: true
      }));
    } else {
      allProducts = DEMO_PRODUCTS;
    }

  } catch (err) {
    console.log("Using demo products");
    allProducts = DEMO_PRODUCTS;
  }

  filteredProducts = featured
    ? allProducts.filter(p => p.is_featured)
    : [...allProducts];

  renderProducts();
}
// 📦 Load my products
async function loadMyProducts() {
  const user = await getUser();
  if (!user) return;

  

  const container = document.getElementById('productList'); // ✅ FIXED

  if (!data || data.length === 0) {
    container.innerHTML = "<p>No products yet</p>";
    return;
  }

  container.innerHTML = data.map(p => `
    <div style="border:1px solid #ccc;padding:10px;margin:10px;">
      <img src="${p.image_url}" width="100"><br>
      <b>${p.name}</b><br>
      ₹${p.price/100}<br>
      <button onclick="deleteProduct('${p.id}')">Delete</button>
    </div>
  `).join('');
}

// 🗑 Delete product
async function deleteProduct(id) {
  await supabaseClient
    .from('products')
    .delete()
    .eq('id', id);

  loadMyProducts();
}