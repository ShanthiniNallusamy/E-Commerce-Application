const mongoose = require("mongoose");
const Product = require("./models/Product");

mongoose.connect("mongodb://127.0.0.1:27017/ecommerce")
    .then(async () => {
        console.log("Connected to MongoDB");
        await Product.deleteMany({}); // Clear existing ones

        const products = [
            {
                name: "Smartwatch Pro Series 9",
                price: 399.99,
                description: "Advanced health tracking with an Always-On Retina display.",
                image: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?q=80&w=500&auto=format&fit=crop"
            },
            {
                name: "Mechanical Wireless Keyboard",
                price: 149.99,
                description: "Tactile switches with seamless wireless connectivity and RGB lighting.",
                image: "https://images.unsplash.com/photo-1595225476474-87563907a212?q=80&w=500&auto=format&fit=crop"
            },
            {
                name: "Urban Air Sneakers",
                price: 189.99,
                description: "Lightweight, breathable, and designed for ultimate street style.",
                image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=500&auto=format&fit=crop"
            },
            {
                name: "Minimalist Leather Backpack",
                price: 120.00,
                description: "Premium handcrafted leather with dedicated laptop sleeve.",
                image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=500&auto=format&fit=crop"
            }
        ];

        await Product.insertMany(products);
        console.log("Products Seeded!");
        process.exit();
    }).catch(err => {
        console.log(err);
        process.exit(1);
    });
