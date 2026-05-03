
async function loadOrders() {
  const ordersList = document.getElementById('ordersList');

  if (!ordersList) return;

  if (!currentUser) {
    ordersList.innerHTML = "Please login to view your orders.";
    return;
  }

  try {
    const { data, error } = await supabaseClient
      .from('orders')
      .select('*')
      .eq('user_id', currentUser.id)
      .order('created_at', { ascending: false });

    if (error) throw error;

    if (!data || data.length === 0) {
      ordersList.innerHTML = "No orders found.";
      return;
    }

    let html = "";

    data.forEach(order => {
      html += `
        <div class="order-card">
          <h3>${order.product_name || 'Order'}</h3>
          <p><strong>Amount:</strong> ₹${(order.total || order.amount) / 100}</p>
          <p><strong>Date:</strong> ${new Date(order.created_at).toLocaleString()}</p>
        </div>
      `;
    });

    ordersList.innerHTML = html;

  } catch (err) {
    console.error(err);
    ordersList.innerHTML = "Error loading orders.";
  }
}

document.addEventListener('DOMContentLoaded', loadOrders);
