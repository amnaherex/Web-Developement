require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('./db');
const Product = require('./models/Product');

// P = (17 mod 5) + 8 = 10 products
// [name, price, category, image file, stock, description]
const rows = [
    ["Wo's Organic Collegiate Tank", 28, 'Tees', 'ascolour_030.jpg', 25, 'Slim-fit tank in heavyweight organic cotton rib.'],
    ['Rugby Stripe', 55, 'Tees', 'ascolour_031.webp', 14, 'Long sleeve striped rugby top in heavy cotton.'],
    ['Classic Minus Tee', 32, 'Tees', 'ascolour_032.webp', 5, 'Relaxed everyday tee in mid weight cotton.'],
    ['Frame Foam Two-Tone Trucker', 20, 'Headwear', 'ascolour_033.webp', 30, 'Foam front trucker cap with a mesh back.'],
    ['Cuff Beanie', 18, 'Headwear', 'ascolour_012.jpg', 0, 'Warm ribbed beanie with a folded cuff.'],
    ["Wo's Half Zip Crew", 62, 'Sweats', 'ascolour_006.jpg', 9, 'Half zip fleece crew with a relaxed fit.'],
    ['Relax Hood', 58, 'Sweats', 'ascolour_004.jpg', 18, 'Relaxed hoodie with a kangaroo pocket.'],
    ['Service Jacket', 85, 'Jackets', 'ascolour_003.jpg', 3, 'Durable workwear jacket with front pockets.'],
    ['Dad Cap', 22, 'Headwear', 'ascolour_019.webp', 40, 'Soft unstructured cap with an adjustable strap.'],
    ['Coach Jacket', 75, 'Jackets', 'ascolour_021.webp', 12, 'Lightweight snap front jacket for layering.']
];

const products = rows.map(([name, price, category, file, stock, description]) => ({
    name, price, category, stock, description, image: '/images/' + file
}));

async function seed() {
    await connectDB();
    try {
        await Product.deleteMany({}); // clear first, so running again never duplicates
        await Product.insertMany(products);
        console.log(`Seeded ${await Product.countDocuments()} products`);
    } catch (err) {
        console.error('Seeding failed:', err.message);
        process.exitCode = 1;
    } finally {
        await mongoose.disconnect();
    }
}

seed();
