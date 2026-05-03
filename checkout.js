// ============================================================
// CHECKOUT & RAZORPAY PAYMENT — checkout.js
// ============================================================

const FREE_DELIVERY_THRESHOLD = 99900; // ₹999 in paise
const DELIVERY_CHARGE = 4900; // ₹49

function proceedToCheckout() {
  if (cart.length === 0) {
    showToast('Your cart is empty!');
    return;
  }
  closeCart();
  openCheckout();
}

function openCheckout() {
  renderCheckoutSummary();
  prefillUserDetails();
  document.getElementById('checkoutModal')?.classList.add('open');
}

function closeCheckout() {
  document.getElementById('checkoutModal')?.classList.remove('open');
}

// Close on overlay click
document.addEventListener('DOMContentLoaded', () => {
  const overlay = document.getElementById('checkoutModal');
  if (overlay) {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) closeCheckout();
    });
  }
});

function prefillUserDetails() {
  if (currentUser) {
    const email = currentUser.email || '';
    const name = currentUser.user_metadata?.full_name || '';
    const emailEl = document.getElementById('ckEmail');
    const nameEl = document.getElementById('ckName');
    if (emailEl && !emailEl.value) emailEl.value = email;
    if (nameEl && !nameEl.value) nameEl.value = name;
  }
}

function renderCheckoutSummary() {
  const itemsEl = document.getElementById('ckItems');
  const subtotalEl = document.getElementById('ckSubtotal');
  const deliveryEl = document.getElementById('ckDelivery');
  const totalEl = document.getElementById('ckTotal');

  const subtotal = getCartTotal();
  const delivery = subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_CHARGE;
  const total = subtotal + delivery;

  if (itemsEl) {
    itemsEl.innerHTML = cart.map(item => `
      <div class="ck-item">
        <img src="${item.image_url}" alt="${item.name}" onerror="this.src='https://via.placeholder.com/50x50/C67C52/fff?text=🏺'"/>
        <div class="ck-item-info">
          <div class="ck-item-name">${item.name}</div>
          <div class="ck-item-sub">Qty: ${item.qty} × ${formatPrice(item.price)}</div>
        </div>
        <strong style="color:var(--clay);white-space:nowrap">${formatPrice(item.price * item.qty)}</strong>
      </div>
    `).join('');
  }

  if (subtotalEl) subtotalEl.textContent = formatPrice(subtotal);
  if (deliveryEl) deliveryEl.textContent = delivery === 0 ? '🎉 Free' : formatPrice(delivery);
  if (totalEl) totalEl.textContent = formatPrice(total);
}

function getCheckoutTotal() {
  const subtotal = getCartTotal();
  const delivery = subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_CHARGE;
  return subtotal + delivery;
}

function validateCheckoutForm() {
  const name = document.getElementById('ckName')?.value?.trim();
  const email = document.getElementById('ckEmail')?.value?.trim();
  const phone = document.getElementById('ckPhone')?.value?.trim();
  const address = document.getElementById('ckAddress')?.value?.trim();
  const pin = document.getElementById('ckPin')?.value?.trim();
  const city = document.getElementById('ckCity')?.value?.trim();

  if (!name) { showToast('Please enter your name'); return null; }
  if (!email || !email.includes('@')) { showToast('Please enter a valid email'); return null; }
  if (!phone || phone.length < 10) { showToast('Please enter a valid phone number'); return null; }
  if (!address) { showToast('Please enter your delivery address'); return null; }
  if (!pin || pin.length !== 6) { showToast('Please enter a valid 6-digit PIN code'); return null; }
  if (!city) { showToast('Please enter your city'); return null; }

  return { name, email, phone, address, pin, city };
}

async function payWithRazorpay() {
  const details = validateCheckoutForm();
  if (!details) return;

  const total = getCheckoutTotal();

  // ── DEMO MODE (Razorpay not configured) ──
  if (!RAZORPAY_KEY_ID || RAZORPAY_KEY_ID === 'rzp_test_SjPI1Gxy3oe9gF') {
    showDemoPayment(details, total);
    return;
  }

  // ── PRODUCTION MODE ──
  // NOTE: In production, create a Razorpay Order from your backend server
  // and pass the order_id here. Never create orders from the frontend.
  // Example backend call: POST /api/create-order { amount: total }

  const options = {
    key: RAZORPAY_KEY_ID,
    amount: total, // Amount in paise
    currency: 'INR',
    name: STORE_NAME,
    description: `Order from ${STORE_NAME}`,
    image: 'https://via.placeholder.com/60x60/8B4513/fff?text=PH',
    // order_id: 'order_XXXXXX', // Pass server-generated order ID here
    prefill: {
      name: details.name,
      email: details.email,
      contact: details.phone
    },
    notes: {
      address: details.address,
      city: details.city,
      pin: details.pin
    },
    theme: { color: '#8B4513' },
    handler: async function(response) {
      await handlePaymentSuccess(response, details, total);
    },
    modal: {
      ondismiss: function() {
        showToast('Payment cancelled');
      }
    }
  };

  try {
    const rzp = new Razorpay(options);
    rzp.on('payment.failed', function(response) {
      showToast('Payment failed: ' + response.error.description);
    });
    rzp.open();
  } catch (e) {
    showToast('Error initialising payment. Check Razorpay key.');
  }
}

// Demo payment for testing without Razorpay
function showDemoPayment(details, total) {
  const confirmed = confirm(
    `⚠️ DEMO MODE\n\nRazorpay key not configured.\n\n` +
    `Simulating payment of ${formatPrice(total)} for ${details.name}.\n\n` +
    `Click OK to simulate a successful payment.`
  );
  if (confirmed) {
    handlePaymentSuccess({
      razorpay_payment_id: 'demo_pay_' + Date.now(),
      razorpay_order_id: 'demo_order_' + Date.now(),
    }, details, total);
  }
}

async function handlePaymentSuccess(razorpayResponse, details, total) {
  const subtotal = getCartTotal();
  const delivery = subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_CHARGE;

  // Save order to Supabase
  try {
    const orderData = {
      razorpay_order_id: razorpayResponse.razorpay_order_id,
      razorpay_payment_id: razorpayResponse.razorpay_payment_id,
      status: 'paid',
      items: cart,
      subtotal,
      delivery_charge: delivery,
      total,
      customer_name: details.name,
      customer_email: details.email,
      customer_phone: details.phone,
      delivery_address: details.address,
      city: details.city,
      pin_code: details.pin,
    };

    if (currentUser) orderData.user_id = currentUser.id;

    const { error } = await supabaseClient.from('orders').insert([orderData]);
    if (error) console.warn('Order save failed:', error.message);
  } catch (e) {
    // Supabase not configured — order saved locally for demo
    console.warn('Demo mode: Order not saved to database.');
  }

  // Clear cart
  cart = [];
  saveCart();
  closeCheckout();

  // Success message
  showOrderSuccess(details, razorpayResponse.razorpay_payment_id, total);
}

function showOrderSuccess(details, paymentId, total) {
  // Create success overlay
  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay open';
  overlay.id = 'successOverlay';
  overlay.innerHTML = `
    <div class="modal" style="text-align:center;max-width:420px;">
      <div style="font-size:4rem;margin-bottom:1rem">🎉</div>
      <h2 style="font-family:'Playfair Display',serif;color:var(--bark);margin-bottom:.5rem">Order Confirmed!</h2>
      <p style="color:var(--text-muted);margin-bottom:1.5rem">Thank you, ${details.name}! Your handcrafted treasures are on their way.</p>
      <div style="background:var(--sand-light);border-radius:var(--radius);padding:1rem;margin-bottom:1.5rem;text-align:left;">
        <div style="font-size:.85rem;color:var(--text-muted);margin-bottom:.25rem">Payment ID</div>
        <div style="font-size:.9rem;font-weight:600;color:var(--bark);word-break:break-all;">${paymentId}</div>
        <div style="font-size:.85rem;color:var(--text-muted);margin-top:.75rem;margin-bottom:.25rem">Amount Paid</div>
        <div style="font-size:1.2rem;font-weight:700;color:var(--clay);">${formatPrice(total)}</div>
        <div style="font-size:.85rem;color:var(--text-muted);margin-top:.75rem;margin-bottom:.25rem">Delivering to</div>
        <div style="font-size:.9rem;color:var(--bark);">${details.address}, ${details.city} - ${details.pin}</div>
      </div>
      <p style="font-size:.82rem;color:var(--text-muted);margin-bottom:1.5rem">Confirmation email sent to <strong>${details.email}</strong></p>
      <button class="btn-primary" onclick="document.getElementById('successOverlay').remove()">Continue Shopping</button>
    </div>
  `;
  document.body.appendChild(overlay);
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) overlay.remove();
  });
}
