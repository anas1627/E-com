// Comprehensive Automated Full-Stack Test Suite for NexStore E-Commerce
import './server/src/server.js';

async function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function runTests() {
  console.log('\n🧪 ====================================================');
  console.log('🧪 Starting Full-Stack NexStore Verification Suite');
  console.log('🧪 ====================================================\n');

  await sleep(1500);
  const BASE_URL = 'http://localhost:5000/api';

  let passed = 0;
  let failed = 0;

  function assert(condition, testName) {
    if (condition) {
      console.log(`  ✅ PASS: ${testName}`);
      passed++;
    } else {
      console.error(`  ❌ FAIL: ${testName}`);
      failed++;
    }
  }

  try {
    // Test 1: Health check
    console.log('[Phase 1] System & API Health');
    const healthRes = await fetch(`${BASE_URL}/health`);
    const healthData = await healthRes.json();
    assert(healthRes.status === 200 && healthData.status === 'healthy', 'Health check endpoint returns healthy');

    // Test 2: Catalog & Filter checks
    console.log('\n[Phase 2] Product Catalog & Filtering');
    const prodRes = await fetch(`${BASE_URL}/products`);
    const prodData = await prodRes.json();
    assert(prodData.success && prodData.products.length > 0, `Catalog returns seeded products (${prodData.products.length} found)`);

    const macbook = prodData.products.find(p => p.slug.includes('macbook'));
    assert(macbook && macbook.price > 2000, 'MacBook Pro product found with correct price');

    const searchRes = await fetch(`${BASE_URL}/products?search=Sony`);
    const searchData = await searchRes.json();
    assert(searchData.success && searchData.products.some(p => p.name.includes('Sony')), 'Search query returns Sony products');

    const catRes = await fetch(`${BASE_URL}/categories`);
    const catData = await catRes.json();
    assert(catData.success && catData.categories.length >= 6, `Categories listed (${catData.categories.length} categories found)`);

    // Test 3: Coupon validation
    console.log('\n[Phase 3] Coupon & Discount Engine');
    const couponRes = await fetch(`${BASE_URL}/coupons/validate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code: 'WELCOME20', subtotal: 100 })
    });
    const couponData = await couponRes.json();
    assert(couponData.success && couponData.coupon.discountAmount === 20, 'WELCOME20 coupon applies 20% discount on $100 correctly');

    // Test 4: Auth Flow
    console.log('\n[Phase 4] User Authentication & Role Access');
    const userLoginRes = await fetch(`${BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'user@shop.com', password: 'user123' })
    });
    const userLogin = await userLoginRes.json();
    assert(userLogin.success && userLogin.user.role === 'user', 'Customer login succeeds with user role');

    const adminLoginRes = await fetch(`${BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'admin@shop.com', password: 'admin123' })
    });
    const adminLogin = await adminLoginRes.json();
    assert(adminLogin.success && adminLogin.user.role === 'admin' && !!adminLogin.token, 'Admin login succeeds with admin role and token');

    // Test 5: Order Creation & Checkout
    console.log('\n[Phase 5] Checkout & Order Placement');
    const orderPayload = {
      customerName: 'Alex Mercer',
      customerEmail: 'alex.mercer@test.com',
      customerPhone: '+1 (555) 345-6789',
      shippingAddress: {
        fullName: 'Alex Mercer',
        street: '123 Market Street',
        city: 'San Francisco',
        state: 'CA',
        zip: '94105',
        country: 'United States',
        phone: '+1 (555) 345-6789'
      },
      items: [
        { productId: macbook.id, quantity: 1 }
      ],
      paymentMethod: 'Credit Card',
      couponCode: 'WELCOME20'
    };

    const createOrderRes = await fetch(`${BASE_URL}/orders`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${userLogin.token}`
      },
      body: JSON.stringify(orderPayload)
    });
    const orderData = await createOrderRes.json();
    assert(orderData.success && !!orderData.order.order_number, `Order placed successfully with ID: ${orderData.order?.order_number}`);

    const newOrderNumber = orderData.order.order_number;

    // Test 6: Order Tracking & Live Milestones
    console.log('\n[Phase 6] Real-Time Order Tracking & Milestones');
    const trackRes = await fetch(`${BASE_URL}/orders/track/${newOrderNumber}`);
    const trackData = await trackRes.json();
    assert(trackData.success && trackData.order.order_number === newOrderNumber, 'Order tracking retrieves newly placed order');
    assert(trackData.order.timeline && trackData.order.timeline.length === 5, 'Tracking timeline contains 5 visual progress milestones');

    // Test 7: Admin Order Status Update
    console.log('\n[Phase 7] Admin Pipeline & Live Status Update');
    const updateStatusRes = await fetch(`${BASE_URL}/admin/orders/${orderData.order.id}/status`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${adminLogin.token}`
      },
      body: JSON.stringify({
        order_status: 'Shipped',
        payment_status: 'Paid',
        tracking_number: 'TRK-ALEX-98765-FEDEX',
        estimated_delivery: 'Nov 27, 2026'
      })
    });
    const updateData = await updateStatusRes.json();
    assert(updateData.success && updateData.order.order_status === 'Shipped', 'Admin updates order status to "Shipped"');

    // Verify Tracking now shows "Shipped"
    const reTrackRes = await fetch(`${BASE_URL}/orders/track/${newOrderNumber}`);
    const reTrackData = await reTrackRes.json();
    assert(reTrackData.order.order_status === 'Shipped', 'Tracking endpoint reflects updated "Shipped" milestone');
    assert(reTrackData.order.tracking_number === 'TRK-ALEX-98765-FEDEX', 'Carrier tracking number attached successfully');

    // Test 8: Admin Dashboard Metrics
    console.log('\n[Phase 8] Admin Dashboard Analytics');
    const statsRes = await fetch(`${BASE_URL}/admin/stats`, {
      headers: { Authorization: `Bearer ${adminLogin.token}` }
    });
    const statsData = await statsRes.json();
    assert(statsData.success && statsData.stats.totalRevenue > 0, `Admin stats calculated: Total Revenue = $${statsData.stats.totalRevenue}`);
    assert(statsData.stats.totalOrders >= 2, `Admin stats calculated: Total Orders = ${statsData.stats.totalOrders}`);

    // Test 9: Course Feature: View All Payments
    console.log('\n[Phase 9] All Payments & Invoices (Course Feature)');
    const paymentsRes = await fetch(`${BASE_URL}/admin/payments`, {
      headers: { Authorization: `Bearer ${adminLogin.token}` }
    });
    const paymentsData = await paymentsRes.json();
    assert(paymentsData.success && paymentsData.payments.length > 0, `Admin payments list returns records (${paymentsData.payments.length} transactions found)`);
    assert(paymentsData.payments[0].invoice_number && paymentsData.payments[0].amount > 0, 'Payment record contains valid invoice number and amount');

    // Test 10: Course Feature: Change Password
    console.log('\n[Phase 10] Change Account Password (Course Feature)');
    const changePwRes = await fetch(`${BASE_URL}/auth/change-password`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${userLogin.token}`
      },
      body: JSON.stringify({ currentPassword: 'user123', newPassword: 'user456_new' })
    });
    const changePwData = await changePwRes.json();
    assert(changePwData.success, 'User successfully changes password to new secure password');

    // Verify login with new password
    const newLoginRes = await fetch(`${BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'user@shop.com', password: 'user456_new' })
    });
    const newLoginData = await newLoginRes.json();
    assert(newLoginData.success, 'User logs in successfully using newly updated password');

    // Restore password back to user123 for seamless testing
    await fetch(`${BASE_URL}/auth/change-password`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${newLoginData.token}`
      },
      body: JSON.stringify({ currentPassword: 'user456_new', newPassword: 'user123' })
    });

    console.log('\n🏁 ====================================================');
    console.log(`🏁 Test Results: ${passed} Passed, ${failed} Failed`);
    console.log('🏁 ====================================================\n');

    if (failed === 0) {
      console.log('🎉 ALL TESTS PASSED SUCCESSFULLY! NexStore is 100% operational.');
      process.exit(0);
    } else {
      process.exit(1);
    }
  } catch (err) {
    console.error('Fatal test error:', err);
    process.exit(1);
  }
}

runTests();
