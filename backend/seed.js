const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');

// Load environment variables reliably
dotenv.config({ path: path.join(__dirname, '.env') });

// Load models
const User = require('./models/User');
const Brand = require('./models/Brand');
const Category = require('./models/Category');
const Product = require('./models/Product');
const Review = require('./models/Review');
const Order = require('./models/Order');
const Wishlist = require('./models/Wishlist');

// Connect to MongoDB
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`❌ MongoDB Error: ${error.message}`);
    process.exit(1);
  }
};

// Seed Data with Safe Upsert Logic (Non-destructive)
const seedData = async () => {
  try {
    await connectDB();

    console.log('Starting safe upsert seed (no existing records will be deleted)...');

    let usersCreated = 0;
    let usersUpdated = 0;
    let categoriesCreated = 0;
    let categoriesUpdated = 0;
    let brandsCreated = 0;
    let brandsUpdated = 0;
    let productsCreated = 0;
    let productsUpdated = 0;
    let reviewsCreated = 0;
    let reviewsUpdated = 0;
    let wishlistsCreated = 0;
    let wishlistsUpdated = 0;

    // 1. Safe Upsert Users
    console.log('Upserting Users...');
    const usersData = [
      {
        name: 'Admin User',
        email: 'admin@rjmobile.pk',
        password: 'AdminPassword123!',
        phone: '+92 300 1234567',
        role: 'admin',
        addresses: [
          {
            fullName: 'Admin User',
            phone: '+92 300 1234567',
            address: 'Shop 42, Hafeez Centre, Gulberg III',
            city: 'Lahore',
            state: 'Punjab',
            zipCode: '54000',
            isDefault: true,
          },
        ],
      },
      {
        name: 'Rohail Customer',
        email: 'customer@rjmobile.pk',
        password: 'CustomerPassword123!',
        phone: '+92 321 7654321',
        role: 'user',
        addresses: [
          {
            fullName: 'Rohail Customer',
            phone: '+92 321 7654321',
            address: 'House 12, Street 4, F-7/2',
            city: 'Islamabad',
            state: 'Islamabad Capital Territory',
            zipCode: '44000',
            isDefault: true,
          },
        ],
      },
    ];

    const users = [];
    for (const u of usersData) {
      let existingUser = await User.findOne({ email: u.email });
      if (!existingUser) {
        const newUser = await User.create(u);
        users.push(newUser);
        usersCreated++;
      } else {
        existingUser.name = u.name;
        existingUser.phone = u.phone;
        existingUser.role = u.role;
        existingUser.addresses = u.addresses;
        await existingUser.save();
        users.push(existingUser);
        usersUpdated++;
      }
    }

    const adminUser = users[0];
    const customerUser = users[1];

    // 2. Safe Upsert Categories
    console.log('Upserting Categories...');
    const categoriesData = [
      { name: 'Smartphones', description: 'Flagship and budget smart mobile devices' },
      { name: 'Feature Phones', description: 'Durable everyday button phones' },
      { name: 'Accessories', description: 'Chargers, cases, and audio accessories' },
      { name: 'Tablets', description: 'Tablets and iPads for work and play' },
    ];

    const categories = [];
    for (const c of categoriesData) {
      let existingCat = await Category.findOne({ name: c.name });
      if (!existingCat) {
        const newCat = await Category.create(c);
        categories.push(newCat);
        categoriesCreated++;
      } else {
        existingCat.description = c.description;
        await existingCat.save();
        categories.push(existingCat);
        categoriesUpdated++;
      }
    }
    const phoneCat = categories[0]._id;

    // 3. Safe Upsert Brands
    console.log('Upserting Brands...');
    const brandsData = [
      { name: 'Apple', logo: 'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=200', description: 'Think Different - Premium iPhones' },
      { name: 'Samsung', logo: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=200', description: 'Galaxy Smartphones and Innovation' },
      { name: 'Xiaomi', logo: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=200', description: 'Innovation for Everyone' },
      { name: 'Infinix', logo: 'https://images.unsplash.com/photo-1580910051074-3eb694886505?w=200', description: 'Smart and dynamic mobility' },
      { name: 'Tecno', logo: 'https://images.unsplash.com/photo-1567581935884-3349723552ca?w=200', description: 'Stop at Nothing - High performance budget phones' },
      { name: 'Vivo', logo: 'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=200', description: 'Camera & Design Centric Smartphones' },
      { name: 'Oppo', logo: 'https://images.unsplash.com/photo-1585060544812-6b45742d762f?w=200', description: 'Smart devices and imaging pioneer' },
      { name: 'Realme', logo: 'https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=200', description: 'Dare to Leap - Youth tech brand' },
      { name: 'OnePlus', logo: 'https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=200', description: 'Never Settle - Fast & Smooth Flagships' },
      { name: 'Google', logo: 'https://images.unsplash.com/photo-1529653762956-b0a27278529c?w=200', description: 'Google Pixel with pure Android and AI' },
      { name: 'Honor', logo: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=200', description: 'Go Beyond - Iconic and durable phones' },
      { name: 'Motorola', logo: 'https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=200', description: 'Connecting people with iconic style' },
    ];

    const brandMap = {};
    for (const b of brandsData) {
      let existingBrand = await Brand.findOne({ name: b.name });
      if (!existingBrand) {
        existingBrand = await Brand.create(b);
        brandsCreated++;
      } else {
        existingBrand.logo = b.logo;
        existingBrand.description = b.description;
        await existingBrand.save();
        brandsUpdated++;
      }
      brandMap[existingBrand.name] = existingBrand._id;
    }

    // 4. Safe Upsert Products
    console.log('Upserting Products...');
    const productsData = [
      // 1. Apple iPhone 16 Pro Max
      {
        name: 'Apple iPhone 16 Pro Max 256GB',
        brand: brandMap['Apple'],
        category: phoneCat,
        description: 'Titanium design with larger 6.9-inch display, Camera Control, 4K 120 fps Dolby Vision, and A18 Pro chip.',
        shortDescription: '6.9" Super Retina XDR OLED, A18 Pro, 48MP Triple Camera.',
        images: ['https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=800'],
        price: 495000,
        discountPrice: 479999,
        stock: 14,
        sku: 'APL-16PM-256',
        colors: [{ name: 'Desert Titanium', hex: '#bfa78f' }, { name: 'Natural Titanium', hex: '#8a8885' }, { name: 'Black Titanium', hex: '#333333' }],
        specs: {
          display: { size: '6.9 inches', type: 'LTPO Super Retina XDR OLED', resolution: '1320 x 2868', refreshRate: '120Hz ProMotion' },
          processor: { chipset: 'Apple A18 Pro (3 nm)', cpu: 'Hexa-core', gpu: 'Apple GPU 6-core graphics' },
          memory: { ram: '8GB', storage: '256GB', expandable: 'No' },
          camera: { main: '48 MP f/1.8 OIS', ultrawide: '48 MP f/2.2', macro: '12 MP 5x Periscope Telephoto', front: '12 MP f/1.9 TrueDepth', video: '4K@120fps Dolby Vision' },
          battery: { capacity: '4685 mAh', charging: '30W Wired, 25W MagSafe', wireless: 'Yes' },
          os: 'iOS 18',
          connectivity: { network: '5G / Dual eSIM / Nano-SIM', wifi: 'Wi-Fi 7', bluetooth: 'v5.3', nfc: 'Yes', usb: 'USB-C 3.2 Gen 2' },
          dimensions: { height: '163 mm', width: '77.6 mm', thickness: '8.25 mm', weight: '227 g' },
          sensors: 'Face ID, LiDAR Scanner, Barometer, Gyro',
          simType: 'Dual SIM (Nano-SIM and eSIM)',
          waterResistance: 'IP68 dust/water resistant (up to 6m for 30 mins)',
        },
        rating: 4.9,
        numReviews: 28,
        isFeatured: true,
        isBestseller: true,
        isNewArrival: true,
        isDeal: false,
        isActive: true,
        tags: ['apple', 'iphone', 'flagship', 'pro max', '5g', 'titanium'],
      },
      // 2. Apple iPhone 15
      {
        name: 'Apple iPhone 15 128GB',
        brand: brandMap['Apple'],
        category: phoneCat,
        description: 'Dynamic Island, 48MP Main camera, and USB-C in a durable color-infused glass and aluminum design.',
        shortDescription: '6.1" OLED, A16 Bionic, 48MP Dual Camera, USB-C.',
        images: ['https://images.unsplash.com/photo-1591337676887-a217a6970a8a?w=800'],
        price: 315000,
        discountPrice: 299000,
        stock: 22,
        sku: 'APL-15-128',
        colors: [{ name: 'Blue', hex: '#d2dbe3' }, { name: 'Pink', hex: '#edd6d8' }, { name: 'Black', hex: '#31353a' }],
        specs: {
          display: { size: '6.1 inches', type: 'Super Retina XDR OLED', resolution: '1179 x 2556', refreshRate: '60Hz' },
          processor: { chipset: 'Apple A16 Bionic (4 nm)', cpu: 'Hexa-core', gpu: 'Apple GPU 5-core' },
          memory: { ram: '6GB', storage: '128GB', expandable: 'No' },
          camera: { main: '48 MP f/1.6', ultrawide: '12 MP f/2.4', macro: 'N/A', front: '12 MP f/1.9', video: '4K@60fps' },
          battery: { capacity: '3349 mAh', charging: '20W Wired, 15W MagSafe', wireless: 'Yes' },
          os: 'iOS 17 upgradable to iOS 18',
          connectivity: { network: '5G', wifi: 'Wi-Fi 6', bluetooth: 'v5.3', nfc: 'Yes', usb: 'USB-C 2.0' },
          dimensions: { height: '147.6 mm', width: '71.6 mm', thickness: '7.8 mm', weight: '171 g' },
          sensors: 'Face ID, Accelerometer, Gyro, Proximity',
          simType: 'Nano-SIM and eSIM',
          waterResistance: 'IP68',
        },
        rating: 4.8,
        numReviews: 45,
        isFeatured: false,
        isBestseller: true,
        isNewArrival: false,
        isDeal: true,
        isActive: true,
        tags: ['apple', 'iphone 15', 'oled', 'type-c'],
      },
      // 3. Samsung Galaxy S24 Ultra
      {
        name: 'Samsung Galaxy S24 Ultra 512GB',
        brand: brandMap['Samsung'],
        category: phoneCat,
        description: 'Titanium frame, built-in S Pen, Galaxy AI capabilities, and incredible 200MP Quad Telephoto imaging.',
        shortDescription: '6.8" QHD+ AMOLED 120Hz, Snapdragon 8 Gen 3, 200MP Quad Camera.',
        images: ['https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=800'],
        price: 435000,
        discountPrice: 414999,
        stock: 18,
        sku: 'SAM-S24U-512',
        colors: [{ name: 'Titanium Gray', hex: '#636468' }, { name: 'Titanium Black', hex: '#2c2b2b' }, { name: 'Titanium Violet', hex: '#585368' }],
        specs: {
          display: { size: '6.8 inches', type: 'Dynamic LTPO AMOLED 2X', resolution: '1440 x 3120', refreshRate: '120Hz, HDR10+, 2600 nits' },
          processor: { chipset: 'Qualcomm Snapdragon 8 Gen 3 (4 nm)', cpu: 'Octa-core', gpu: 'Adreno 750' },
          memory: { ram: '12GB', storage: '512GB', expandable: 'No' },
          camera: { main: '200 MP f/1.7 OIS', ultrawide: '12 MP f/2.2', macro: '10 MP 3x + 50 MP 5x Telephoto', front: '12 MP f/2.2', video: '8K@30fps, 4K@120fps' },
          battery: { capacity: '5000 mAh', charging: '45W Wired, 15W Wireless', wireless: 'Yes' },
          os: 'Android 14, One UI 6.1 (7 major upgrades)',
          connectivity: { network: '5G', wifi: 'Wi-Fi 7', bluetooth: 'v5.3', nfc: 'Yes', usb: 'USB-C 3.2' },
          dimensions: { height: '162.3 mm', width: '79 mm', thickness: '8.6 mm', weight: '232 g' },
          sensors: 'Ultrasonic Fingerprint, S-Pen Bluetooth, Gyro',
          simType: 'Dual Nano-SIM + eSIM',
          waterResistance: 'IP68 dust/water resistant (up to 1.5m for 30 mins)',
        },
        rating: 4.9,
        numReviews: 34,
        isFeatured: true,
        isBestseller: true,
        isNewArrival: true,
        isDeal: false,
        isActive: true,
        tags: ['samsung', 'galaxy', 's24 ultra', 'ai', 'spen', 'flagship'],
      },
      // 4. Samsung Galaxy A55 5G
      {
        name: 'Samsung Galaxy A55 5G 256GB',
        brand: brandMap['Samsung'],
        category: phoneCat,
        description: 'Metal frame design, Corning Gorilla Glass Victus+, 50MP OIS camera, and vivid Super AMOLED display.',
        shortDescription: '6.6" Super AMOLED 120Hz, Exynos 1480, 50MP OIS Triple Camera.',
        images: ['https://images.unsplash.com/photo-1580910051074-3eb694886505?w=800'],
        price: 139999,
        discountPrice: 132500,
        stock: 30,
        sku: 'SAM-A55-256',
        colors: [{ name: 'Awesome Navy', hex: '#1d2a44' }, { name: 'Awesome Iceblue', hex: '#d7e4ea' }, { name: 'Awesome Lilac', hex: '#c5b4e3' }],
        specs: {
          display: { size: '6.6 inches', type: 'Super AMOLED', resolution: '1080 x 2340', refreshRate: '120Hz' },
          processor: { chipset: 'Exynos 1480 (4 nm)', cpu: 'Octa-core', gpu: 'Xclipse 530' },
          memory: { ram: '8GB', storage: '256GB', expandable: 'microSDXC (shared slot)' },
          camera: { main: '50 MP f/1.8 OIS', ultrawide: '12 MP f/2.2', macro: '5 MP f/2.4', front: '32 MP f/2.2', video: '4K@30fps' },
          battery: { capacity: '5000 mAh', charging: '25W Wired', wireless: 'No' },
          os: 'Android 14, One UI 6.1',
          connectivity: { network: '5G', wifi: 'Wi-Fi 6', bluetooth: 'v5.3', nfc: 'Yes', usb: 'USB-C 2.0' },
          dimensions: { height: '161.1 mm', width: '77.4 mm', thickness: '8.2 mm', weight: '213 g' },
          sensors: 'Optical Fingerprint (under display), Accelerometer, Gyro',
          simType: 'Dual Nano-SIM (Hybrid)',
          waterResistance: 'IP67 dust/water resistant',
        },
        rating: 4.6,
        numReviews: 19,
        isFeatured: false,
        isBestseller: true,
        isNewArrival: false,
        isDeal: true,
        isActive: true,
        tags: ['samsung', 'a55', 'midrange', '5g', 'amoled'],
      },
      // 5. Xiaomi 14 Ultra
      {
        name: 'Xiaomi 14 Ultra 512GB (Leica Optics)',
        brand: brandMap['Xiaomi'],
        category: phoneCat,
        description: 'Co-engineered with Leica. Quad 50MP cameras featuring 1-inch Sony LYT-900 sensor and stepless variable aperture.',
        shortDescription: '6.73" WQHD+ AMOLED, Leica Quad 50MP, Snapdragon 8 Gen 3.',
        images: ['https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=800'],
        price: 365000,
        discountPrice: 349999,
        stock: 10,
        sku: 'XIA-14U-512',
        colors: [{ name: 'Black Vegan Leather', hex: '#1c1b1a' }, { name: 'White Vegan Leather', hex: '#e8e8e6' }],
        specs: {
          display: { size: '6.73 inches', type: 'LTPO AMOLED 120Hz Dolby Vision', resolution: '1440 x 3200', refreshRate: '120Hz' },
          processor: { chipset: 'Snapdragon 8 Gen 3 (4 nm)', cpu: 'Octa-core', gpu: 'Adreno 750' },
          memory: { ram: '16GB', storage: '512GB', expandable: 'No' },
          camera: { main: '50 MP 1-inch variable f/1.63-f/4.0', ultrawide: '50 MP f/1.8', macro: '50 MP 3.2x + 50 MP 5x Periscope', front: '32 MP f/2.0', video: '8K@30fps, 4K@120fps' },
          battery: { capacity: '5000 mAh', charging: '90W wired, 80W wireless', wireless: 'Yes' },
          os: 'Xiaomi HyperOS (Android 14)',
          connectivity: { network: '5G', wifi: 'Wi-Fi 7', bluetooth: 'v5.4', nfc: 'Yes', usb: 'USB-C 3.2 Gen 2' },
          dimensions: { height: '161.4 mm', width: '75.3 mm', thickness: '9.2 mm', weight: '219 g' },
          sensors: 'Under display fingerprint, Barometer, Color Spectrum',
          simType: 'Dual Nano-SIM',
          waterResistance: 'IP68',
        },
        rating: 4.9,
        numReviews: 15,
        isFeatured: true,
        isBestseller: false,
        isNewArrival: true,
        isDeal: false,
        isActive: true,
        tags: ['xiaomi', 'leica', 'camera phone', 'flagship', 'hyperos'],
      },
      // 6. Xiaomi Redmi Note 13 Pro+ 5G
      {
        name: 'Xiaomi Redmi Note 13 Pro+ 5G 512GB',
        brand: brandMap['Xiaomi'],
        category: phoneCat,
        description: '200MP ultra-clear camera with OIS, 1.5K 120Hz curved AMOLED, 120W HyperCharge, and IP68 water resistance.',
        shortDescription: '6.67" 1.5K Curved AMOLED, 200MP OIS, 120W Charging.',
        images: ['https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800'],
        price: 139999,
        discountPrice: 129999,
        stock: 25,
        sku: 'XIA-RN13PP-512',
        colors: [{ name: 'Midnight Black', hex: '#222222' }, { name: 'Moonlight White', hex: '#f0f0f0' }, { name: 'Aurora Purple', hex: '#b3a2c7' }],
        specs: {
          display: { size: '6.67 inches', type: 'Curved AMOLED, 120Hz, Dolby Vision', resolution: '1220 x 2712', refreshRate: '120Hz' },
          processor: { chipset: 'MediaTek Dimensity 7200 Ultra (4 nm)', cpu: 'Octa-core', gpu: 'Mali-G610 MC4' },
          memory: { ram: '12GB', storage: '512GB', expandable: 'No' },
          camera: { main: '200 MP f/1.7 OIS', ultrawide: '8 MP f/2.2', macro: '2 MP f/2.4', front: '16 MP f/2.4', video: '4K@30fps' },
          battery: { capacity: '5000 mAh', charging: '120W HyperCharge (100% in 19 mins)', wireless: 'No' },
          os: 'MIUI 14 upgradable to HyperOS',
          connectivity: { network: '5G', wifi: 'Wi-Fi 6', bluetooth: 'v5.3', nfc: 'Yes', usb: 'USB-C 2.0' },
          dimensions: { height: '161.4 mm', width: '74.2 mm', thickness: '8.9 mm', weight: '204 g' },
          sensors: 'Optical Fingerprint, IR Blaster',
          simType: 'Dual Nano-SIM',
          waterResistance: 'IP68',
        },
        rating: 4.7,
        numReviews: 42,
        isFeatured: false,
        isBestseller: true,
        isNewArrival: false,
        isDeal: true,
        isActive: true,
        tags: ['redmi', 'xiaomi', '200mp', '120w', 'curved amoled'],
      },
      // 7. Infinix GT 20 Pro 5G
      {
        name: 'Infinix GT 20 Pro 5G (Gaming Phone)',
        brand: brandMap['Infinix'],
        category: phoneCat,
        description: 'Cyber Mecha design with interactive mini-LED RGB loop, dedicated gaming display chip, 144Hz bezel-less AMOLED.',
        shortDescription: '6.78" 144Hz AMOLED, Dimensity 8200 Ultimate, 108MP OIS.',
        images: ['https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=800'],
        price: 74999,
        discountPrice: 69999,
        stock: 35,
        sku: 'INF-GT20P-256',
        colors: [{ name: 'Mecha Silver', hex: '#b0b3b8' }, { name: 'Mecha Blue', hex: '#2a52be' }, { name: 'Mecha Orange', hex: '#ff7518' }],
        specs: {
          display: { size: '6.78 inches', type: 'FHD+ AMOLED, 144Hz refresh rate', resolution: '1080 x 2436', refreshRate: '144Hz' },
          processor: { chipset: 'MediaTek Dimensity 8200 Ultimate (4 nm)', cpu: 'Octa-core', gpu: 'Mali-G610 MC6' },
          memory: { ram: '12GB (+12GB extended)', storage: '256GB', expandable: 'No' },
          camera: { main: '108 MP f/1.75 OIS', ultrawide: '2 MP depth', macro: '2 MP macro', front: '32 MP f/2.2', video: '4K@60fps' },
          battery: { capacity: '5000 mAh', charging: '45W FastCharge, Bypass Charging', wireless: 'No' },
          os: 'XOS 14 for GT (Clean, no bloatware)',
          connectivity: { network: '5G', wifi: 'Wi-Fi 6', bluetooth: 'v5.3', nfc: 'Yes', usb: 'USB-C 2.0' },
          dimensions: { height: '164.3 mm', width: '75.4 mm', thickness: '8.15 mm', weight: '194 g' },
          sensors: 'In-display Fingerprint, Cyber Mecha LED Light',
          simType: 'Dual Nano-SIM',
          waterResistance: 'IP54 splash resistant',
        },
        rating: 4.6,
        numReviews: 29,
        isFeatured: true,
        isBestseller: true,
        isNewArrival: true,
        isDeal: true,
        isActive: true,
        tags: ['infinix', 'gaming', '144hz', 'mecha', 'rgb', 'pubg 120fps'],
      },
      // 8. Tecno Camon 30 Pro 5G
      {
        name: 'Tecno Camon 30 Pro 5G 512GB',
        brand: brandMap['Tecno'],
        category: phoneCat,
        description: 'Sony IMX890 50MP OIS camera, 50MP eye-tracking autofocus selfie, 144Hz AMOLED, and classic camera design.',
        shortDescription: '6.78" 144Hz AMOLED, Sony IMX890 50MP OIS, Dimensity 8200.',
        images: ['https://images.unsplash.com/photo-1567581935884-3349723552ca?w=800'],
        price: 99999,
        discountPrice: 94999,
        stock: 20,
        sku: 'TEC-C30P-512',
        colors: [{ name: 'Iceland Basaltic Dark', hex: '#26292b' }, { name: 'Alps Snowy Silver', hex: '#e3e4e6' }],
        specs: {
          display: { size: '6.78 inches', type: 'AMOLED 144Hz', resolution: '1080 x 2436', refreshRate: '144Hz' },
          processor: { chipset: 'MediaTek Dimensity 8200 Ultimate (4 nm)', cpu: 'Octa-core', gpu: 'Mali-G610' },
          memory: { ram: '12GB', storage: '512GB', expandable: 'No' },
          camera: { main: '50 MP Sony IMX890 OIS', ultrawide: '50 MP ultrawide', macro: '2 MP depth', front: '50 MP Eye-tracking AF', video: '4K@60fps' },
          battery: { capacity: '5000 mAh', charging: '70W Ultra Charge', wireless: 'No' },
          os: 'HiOS 14 (Android 14)',
          connectivity: { network: '5G', wifi: 'Wi-Fi 6', bluetooth: 'v5.3', nfc: 'Yes', usb: 'USB-C 2.0' },
          dimensions: { height: '164 mm', width: '74.5 mm', thickness: '7.7 mm', weight: '188 g' },
          sensors: 'Under-display Fingerprint, Stereo Speakers with Dolby Atmos',
          simType: 'Dual Nano-SIM',
          waterResistance: 'Splash resistant',
        },
        rating: 4.7,
        numReviews: 18,
        isFeatured: false,
        isBestseller: false,
        isNewArrival: true,
        isDeal: true,
        isActive: true,
        tags: ['tecno', 'camon 30', 'sony imx890', '50mp selfie', '5g'],
      },
      // 9. Vivo V30 5G
      {
        name: 'Vivo V30 5G (Studio Aura Light)',
        brand: brandMap['Vivo'],
        category: phoneCat,
        description: 'Studio-quality Smart Aura Light Portrait 2.0, ultra-slim 3D curved 1.5K AMOLED, and 5000mAh battery in 7.45mm body.',
        shortDescription: '6.78" 1.5K Curved AMOLED, Snapdragon 7 Gen 3, Dual 50MP.',
        images: ['https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=800'],
        price: 139999,
        discountPrice: 134999,
        stock: 16,
        sku: 'VIV-V30-256',
        colors: [{ name: 'Waving Aqua', hex: '#5eead4' }, { name: 'Peacock Green', hex: '#115e59' }, { name: 'Noble Black', hex: '#18181b' }],
        specs: {
          display: { size: '6.78 inches', type: 'Curved AMOLED, 120Hz, 2800 nits', resolution: '1260 x 2800', refreshRate: '120Hz' },
          processor: { chipset: 'Qualcomm Snapdragon 7 Gen 3 (4 nm)', cpu: 'Octa-core', gpu: 'Adreno 720' },
          memory: { ram: '12GB', storage: '256GB', expandable: 'No' },
          camera: { main: '50 MP f/1.88 OIS + Aura Light', ultrawide: '50 MP 119°', macro: 'VCS True Color', front: '50 MP AF f/2.0', video: '4K@30fps' },
          battery: { capacity: '5000 mAh', charging: '80W FlashCharge', wireless: 'No' },
          os: 'Funtouch OS 14 (Android 14)',
          connectivity: { network: '5G', wifi: 'Wi-Fi 6', bluetooth: 'v5.4', nfc: 'Yes', usb: 'USB-C 2.0' },
          dimensions: { height: '164.4 mm', width: '75.1 mm', thickness: '7.45 mm', weight: '186 g' },
          sensors: 'Optical In-display Fingerprint, Gyro, Compass',
          simType: 'Dual Nano-SIM',
          waterResistance: 'IP54 dust/water splash resistant',
        },
        rating: 4.8,
        numReviews: 24,
        isFeatured: true,
        isBestseller: true,
        isNewArrival: false,
        isDeal: false,
        isActive: true,
        tags: ['vivo', 'aura light', 'portrait', 'curved display', 'v30'],
      },
      // 10. OnePlus 12 5G
      {
        name: 'OnePlus 12 5G 512GB',
        brand: brandMap['OnePlus'],
        category: phoneCat,
        description: '4th Gen Hasselblad Camera, 2K 120Hz ProXDR display with Aqua Touch, Snapdragon 8 Gen 3, and 5400mAh battery.',
        shortDescription: '6.82" 2K 120Hz LTPO, Snapdragon 8 Gen 3, Hasselblad Triple Cam.',
        images: ['https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=800'],
        price: 289999,
        discountPrice: 274999,
        stock: 12,
        sku: 'OP-12-512',
        colors: [{ name: 'Silky Black', hex: '#1f2022' }, { name: 'Flowy Emerald', hex: '#23443a' }],
        specs: {
          display: { size: '6.82 inches', type: 'LTPO AMOLED, 120Hz, Dolby Vision, 4500 nits', resolution: '1440 x 3168', refreshRate: '120Hz' },
          processor: { chipset: 'Snapdragon 8 Gen 3 (4 nm)', cpu: 'Octa-core', gpu: 'Adreno 750' },
          memory: { ram: '16GB', storage: '512GB', expandable: 'No' },
          camera: { main: '50 MP Sony LYT-808 OIS', ultrawide: '48 MP f/2.2', macro: '64 MP 3x Periscope OIS', front: '32 MP f/2.4', video: '8K@24fps, 4K@60fps Dolby Vision' },
          battery: { capacity: '5400 mAh', charging: '100W SUPERVOOC, 50W AIRVOOC', wireless: 'Yes' },
          os: 'OxygenOS 14 (Android 14)',
          connectivity: { network: '5G', wifi: 'Wi-Fi 7', bluetooth: 'v5.4', nfc: 'Yes', usb: 'USB-C 3.2 Gen 1' },
          dimensions: { height: '164.3 mm', width: '75.8 mm', thickness: '9.15 mm', weight: '220 g' },
          sensors: 'In-display Fingerprint, Alert Slider, IR Blaster',
          simType: 'Dual Nano-SIM',
          waterResistance: 'IP65 water and dust resistant',
        },
        rating: 4.9,
        numReviews: 21,
        isFeatured: true,
        isBestseller: false,
        isNewArrival: true,
        isDeal: false,
        isActive: true,
        tags: ['oneplus', 'hasselblad', 'flagship', 'oxygenos', 'supervooc'],
      },
      // 11. Google Pixel 9 Pro XL
      {
        name: 'Google Pixel 9 Pro XL 256GB',
        brand: brandMap['Google'],
        category: phoneCat,
        description: 'Google Tensor G4 with Google Gemini AI built-in, Super Actua display, triple pro-level rear camera with 30x Super Res Zoom.',
        shortDescription: '6.8" Super Actua LTPO OLED 120Hz, Tensor G4, Gemini AI.',
        images: ['https://images.unsplash.com/photo-1529653762956-b0a27278529c?w=800'],
        price: 385000,
        discountPrice: 369999,
        stock: 9,
        sku: 'GOOG-P9PXL-256',
        colors: [{ name: 'Obsidian', hex: '#212224' }, { name: 'Porcelain', hex: '#ede8de' }, { name: 'Hazel', hex: '#878a80' }],
        specs: {
          display: { size: '6.8 inches', type: 'Super Actua LTPO OLED, 120Hz, 3000 nits', resolution: '1344 x 2992', refreshRate: '120Hz' },
          processor: { chipset: 'Google Tensor G4 (4 nm) + Titan M2 security', cpu: 'Octa-core', gpu: 'Mali-G715' },
          memory: { ram: '16GB', storage: '256GB', expandable: 'No' },
          camera: { main: '50 MP f/1.68 OIS', ultrawide: '48 MP Macro Focus', macro: '48 MP 5x Telephoto 30x Zoom', front: '42 MP Dual PD AF', video: '8K@30fps Video Boost' },
          battery: { capacity: '5060 mAh', charging: '37W wired, 23W wireless', wireless: 'Yes' },
          os: 'Android 14 (7 years of OS & security updates)',
          connectivity: { network: '5G', wifi: 'Wi-Fi 7', bluetooth: 'v5.3', nfc: 'Yes', usb: 'USB-C 3.2' },
          dimensions: { height: '162.8 mm', width: '76.6 mm', thickness: '8.5 mm', weight: '221 g' },
          sensors: 'Ultrasonic Fingerprint, Temperature Sensor, Face Unlock',
          simType: 'Nano-SIM and eSIM',
          waterResistance: 'IP68',
        },
        rating: 4.8,
        numReviews: 14,
        isFeatured: true,
        isBestseller: false,
        isNewArrival: true,
        isDeal: false,
        isActive: true,
        tags: ['pixel', 'google', 'tensor g4', 'gemini ai', 'clean android'],
      },
      // 12. Realme 12 Pro+ 5G
      {
        name: 'Realme 12 Pro+ 5G (Luxury Watch Design)',
        brand: brandMap['Realme'],
        category: phoneCat,
        description: 'Periscope portrait camera co-designed with Ollivier Saveo, vegan leather luxury finish, and 120Hz curved vision display.',
        shortDescription: '6.7" Curved AMOLED 120Hz, 64MP Periscope OIS, Snapdragon 7s Gen 2.',
        images: ['https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=800'],
        price: 124999,
        discountPrice: 114999,
        stock: 26,
        sku: 'RLM-12PP-256',
        colors: [{ name: 'Submarine Blue', hex: '#1c305c' }, { name: 'Navigator Beige', hex: '#d9cdb8' }],
        specs: {
          display: { size: '6.7 inches', type: 'Curved AMOLED, 120Hz, 2160Hz PWM dimming', resolution: '1080 x 2412', refreshRate: '120Hz' },
          processor: { chipset: 'Qualcomm Snapdragon 7s Gen 2 (4 nm)', cpu: 'Octa-core', gpu: 'Adreno 710' },
          memory: { ram: '12GB', storage: '256GB', expandable: 'No' },
          camera: { main: '50 MP Sony IMX890 OIS', ultrawide: '8 MP f/2.2', macro: '64 MP 3x Periscope OIS (120x Zoom)', front: '32 MP Sony f/2.4', video: '4K@30fps' },
          battery: { capacity: '5000 mAh', charging: '67W SUPERVOOC', wireless: 'No' },
          os: 'Realme UI 5.0 (Android 14)',
          connectivity: { network: '5G', wifi: 'Wi-Fi 6', bluetooth: 'v5.2', nfc: 'Yes', usb: 'USB-C 2.0' },
          dimensions: { height: '161.5 mm', width: '74 mm', thickness: '8.75 mm', weight: '196 g' },
          sensors: 'In-display Fingerprint, Dual Hi-Res Speakers',
          simType: 'Dual Nano-SIM',
          waterResistance: 'IP65',
        },
        rating: 4.7,
        numReviews: 23,
        isFeatured: false,
        isBestseller: true,
        isNewArrival: false,
        isDeal: true,
        isActive: true,
        tags: ['realme', 'periscope camera', 'luxury watch design', '5g'],
      },
    ];

    const createdProducts = [];
    for (const p of productsData) {
      let existingProd = await Product.findOne({ name: p.name });
      if (!existingProd) {
        existingProd = await Product.create(p);
        productsCreated++;
      } else {
        Object.assign(existingProd, p);
        await existingProd.save();
        productsUpdated++;
      }
      createdProducts.push(existingProd);
    }

    // 5. Safe Upsert Reviews
    console.log('Upserting Reviews...');
    const reviewsData = [
      {
        user: customerUser._id,
        product: createdProducts[0]._id, // iPhone 16 Pro Max
        rating: 5,
        title: 'Incredible Build and Battery Life!',
        comment: 'Purchased from RJ Mobile. Delivered swiftly to Islamabad. The desert titanium finish is breathtaking and Camera Control is super handy.',
        isApproved: true,
      },
      {
        user: customerUser._id,
        product: createdProducts[2]._id, // Galaxy S24 Ultra
        rating: 5,
        title: 'Peak Android Experience',
        comment: 'The anti-reflective screen alone is worth the upgrade. S-Pen and AI transcription are invaluable for work.',
        isApproved: true,
      },
    ];

    for (const r of reviewsData) {
      let existingReview = await Review.findOne({ user: r.user, product: r.product });
      if (!existingReview) {
        await Review.create(r);
        reviewsCreated++;
      } else {
        existingReview.rating = r.rating;
        existingReview.title = r.title;
        existingReview.comment = r.comment;
        existingReview.isApproved = r.isApproved;
        await existingReview.save();
        reviewsUpdated++;
      }
      await Review.calcAverageRating(r.product);
    }

    // 6. Safe Upsert Wishlist
    console.log('Upserting Wishlist...');
    let existingWishlist = await Wishlist.findOne({ user: customerUser._id });
    const targetProductIds = [createdProducts[0]._id, createdProducts[2]._id, createdProducts[9]._id];

    if (!existingWishlist) {
      await Wishlist.create({
        user: customerUser._id,
        products: targetProductIds,
      });
      wishlistsCreated++;
    } else {
      const mergedIds = new Set(existingWishlist.products.map((id) => id.toString()));
      targetProductIds.forEach((id) => mergedIds.add(id.toString()));
      existingWishlist.products = Array.from(mergedIds);
      await existingWishlist.save();
      wishlistsUpdated++;
    }

    console.log('\n=============================================');
    console.log('🎉 SAFE SEEDING COMPLETED SUCCESSFULLY!');
    console.log('=============================================');
    console.log(`👤 Users: ${usersCreated} created, ${usersUpdated} updated`);
    console.log(`   - Admin: admin@rjmobile.pk`);
    console.log(`   - Customer: customer@rjmobile.pk`);
    console.log(`📁 Categories: ${categoriesCreated} created, ${categoriesUpdated} updated`);
    console.log(`🏷️  Brands: ${brandsCreated} created, ${brandsUpdated} updated`);
    console.log(`📱 Products: ${productsCreated} created, ${productsUpdated} updated`);
    console.log(`⭐ Reviews: ${reviewsCreated} created, ${reviewsUpdated} updated`);
    console.log(`❤️  Wishlists: ${wishlistsCreated} created, ${wishlistsUpdated} updated`);
    console.log('=============================================\n');

    await mongoose.connection.close();
    console.log('🔌 MongoDB Atlas connection closed cleanly.');
    process.exit(0);
  } catch (error) {
    console.error(`❌ Seeding Error: ${error.message}`);
    process.exit(1);
  }
};

seedData();
