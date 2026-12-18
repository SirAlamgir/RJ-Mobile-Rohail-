const http = require('http');

const BASE_URL = 'http://localhost:5000';

function request(path, options = {}) {
  return new Promise((resolve, reject) => {
    const url = new URL(path, BASE_URL);
    const reqOptions = {
      method: options.method || 'GET',
      headers: {
        'Content-Type': 'application/json',
        ...(options.headers || {}),
      },
    };

    const req = http.request(url, reqOptions, (res) => {
      let data = '';
      res.on('data', (chunk) => (data += chunk));
      res.on('end', () => {
        let parsed = null;
        try {
          parsed = JSON.parse(data);
        } catch (e) {
          parsed = data;
        }
        resolve({ status: res.statusCode, data: parsed });
      });
    });

    req.on('error', reject);

    if (options.body) {
      req.write(typeof options.body === 'string' ? options.body : JSON.stringify(options.body));
    }
    req.end();
  });
}

async function runTests() {
  console.log('🧪 Starting Full RJ Mobile Backend API Test Suite...\n');
  let passed = 0;
  let failed = 0;

  function assert(condition, testName, details = '') {
    if (condition) {
      console.log(`  ✅ [PASS] ${testName}`);
      passed++;
    } else {
      console.error(`  ❌ [FAIL] ${testName} - ${details}`);
      failed++;
    }
  }

  try {
    // 1. Health check
    const health = await request('/api/health');
    assert(health.status === 200 && health.data.success === true, 'GET /api/health');

    // 2. Auth: Customer Login
    const custLogin = await request('/api/auth/login', {
      method: 'POST',
      body: { email: 'customer@rjmobile.pk', password: 'CustomerPassword123!' },
    });
    assert(custLogin.status === 200 && custLogin.data.token, 'POST /api/auth/login (Customer)');
    const customerToken = custLogin.data.token;
    const custHeaders = { Authorization: `Bearer ${customerToken}` };

    // 3. Auth: Admin Login
    const adminLogin = await request('/api/auth/login', {
      method: 'POST',
      body: { email: 'admin@rjmobile.pk', password: 'AdminPassword123!' },
    });
    assert(adminLogin.status === 200 && adminLogin.data.token && adminLogin.data.user.role === 'admin', 'POST /api/auth/login (Admin)');
    const adminToken = adminLogin.data.token;
    const adminHeaders = { Authorization: `Bearer ${adminToken}` };

    // 4. Auth: Profile
    const profile = await request('/api/auth/profile', { headers: custHeaders });
    assert(profile.status === 200 && profile.data.user.email === 'customer@rjmobile.pk', 'GET /api/auth/profile');

    // 5. Products: List All
    const productsRes = await request('/api/products');
    assert(productsRes.status === 200 && productsRes.data.products.length > 0, 'GET /api/products', `Found ${productsRes.data?.products?.length} products`);
    const sampleProduct = productsRes.data.products[0];

    // 6. Products: Filter by Search
    const searchRes = await request('/api/products?search=Apple');
    assert(searchRes.status === 200 && searchRes.data.products.length > 0, 'GET /api/products?search=Apple');

    // 7. Products: Filter by Price
    const priceRes = await request('/api/products?minPrice=50000&maxPrice=150000');
    assert(priceRes.status === 200 && priceRes.data.products.length > 0, 'GET /api/products?minPrice=50000&maxPrice=150000');

    // 8. Products: Featured & Bestsellers & Deals & Latest
    const featRes = await request('/api/products/featured');
    assert(featRes.status === 200 && featRes.data.products.length > 0, 'GET /api/products/featured');

    const bestRes = await request('/api/products/bestsellers');
    assert(bestRes.status === 200 && bestRes.data.products.length > 0, 'GET /api/products/bestsellers');

    const dealsRes = await request('/api/products/deals');
    assert(dealsRes.status === 200 && dealsRes.data.products.length > 0, 'GET /api/products/deals');

    const latestRes = await request('/api/products/latest');
    assert(latestRes.status === 200 && latestRes.data.products.length > 0, 'GET /api/products/latest');

    // 9. Products: By Slug or ID
    const singleProd = await request(`/api/products/${sampleProduct.slug}`);
    assert(singleProd.status === 200 && singleProd.data.product.name === sampleProduct.name, `GET /api/products/:slug (${sampleProduct.slug})`);

    // 10. Brands: List All
    const brandsRes = await request('/api/brands');
    assert(brandsRes.status === 200 && brandsRes.data.brands.length === 12, 'GET /api/brands (12 brands)');

    // 11. Brands: By Slug
    const brandSlug = await request('/api/brands/apple');
    assert(brandSlug.status === 200 && brandSlug.data.brand.slug === 'apple', 'GET /api/brands/apple');

    // 12. Brands: Products
    const brandProds = await request('/api/brands/apple/products');
    assert(brandProds.status === 200 && brandProds.data.products.length > 0, 'GET /api/brands/apple/products');

    // 13. Categories: List All
    const catRes = await request('/api/categories');
    assert(catRes.status === 200 && catRes.data.categories.length === 4, 'GET /api/categories (4 categories)');

    // 14. Categories: By Slug
    const catSlug = await request('/api/categories/smartphones');
    assert(catSlug.status === 200 && catSlug.data.category.slug === 'smartphones', 'GET /api/categories/smartphones');

    // 15. Wishlist: Get & Toggle
    const wishRes = await request('/api/wishlist', { headers: custHeaders });
    assert(wishRes.status === 200 && Array.isArray(wishRes.data.wishlist.products), 'GET /api/wishlist');

    // 16. Reviews: By Product
    const revRes = await request(`/api/reviews/product/${sampleProduct._id}`);
    assert(revRes.status === 200, 'GET /api/reviews/product/:productId');

    // 17. Orders: Create Order
    const orderPayload = {
      orderItems: [
        {
          product: sampleProduct._id,
          quantity: 1,
          color: sampleProduct.colors[0]?.name || 'Standard',
        },
      ],
      shippingAddress: {
        fullName: 'Rohail Customer',
        phone: '+92 321 7654321',
        address: 'House 12, Street 4, F-7/2',
        city: 'Islamabad',
        state: 'ICT',
        zipCode: '44000',
      },
      paymentMethod: 'cod',
      notes: 'Please call before delivery',
    };

    const createOrderRes = await request('/api/orders', {
      method: 'POST',
      headers: custHeaders,
      body: orderPayload,
    });
    assert(createOrderRes.status === 201 && createOrderRes.data.order?.orderNumber, 'POST /api/orders (Create Order)');
    const createdOrder = createOrderRes.data?.order;

    if (createdOrder) {
      // 18. Orders: Track by orderNumber
      const trackRes = await request(`/api/orders/track/${createdOrder.orderNumber}`);
      assert(trackRes.status === 200 && trackRes.data.order.orderNumber === createdOrder.orderNumber, `GET /api/orders/track/:orderNumber (${createdOrder.orderNumber})`);

      // 19. Orders: My Orders
      const myOrdersRes = await request('/api/orders/my', { headers: custHeaders });
      assert(myOrdersRes.status === 200 && myOrdersRes.data.orders.length > 0, 'GET /api/orders/my');

      // 20. Admin Orders: List & Update status
      const adminOrders = await request('/api/orders', { headers: adminHeaders });
      assert(adminOrders.status === 200 && adminOrders.data.orders.length > 0, 'Admin GET /api/orders');

      const updateStatusRes = await request(`/api/orders/${createdOrder._id}/status`, {
        method: 'PUT',
        headers: adminHeaders,
        body: { orderStatus: 'confirmed', trackingNumber: 'TCS-987654321' },
      });
      assert(updateStatusRes.status === 200 && updateStatusRes.data.order.orderStatus === 'confirmed', 'Admin PUT /api/orders/:id/status');
    }

    // 21. Admin: Dashboard Stats
    const adminDash = await request('/api/admin/dashboard', { headers: adminHeaders });
    assert(adminDash.status === 200 && adminDash.data.stats && typeof adminDash.data.stats.totalProducts === 'number', 'Admin GET /api/admin/dashboard');

    // 22. Admin: Customer List
    const adminCust = await request('/api/admin/customers', { headers: adminHeaders });
    assert(adminCust.status === 200 && adminCust.data.customers.length > 0, 'Admin GET /api/admin/customers');

    console.log(`\n======================================================`);
    console.log(`📊 API TEST RESULTS: ${passed} Passed, ${failed} Failed`);
    console.log(`======================================================\n`);

    if (failed === 0) {
      process.exit(0);
    } else {
      process.exit(1);
    }
  } catch (err) {
    console.error('Unhandled Test Runner Error:', err);
    process.exit(1);
  }
}

runTests();
