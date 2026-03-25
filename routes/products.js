const express = require("express");
const router = express.Router();
const Product = require("../models/Product");

router.get("/", async (req,res)=>{
    const products = await Product.find();
    res.json(products);
});

router.post("/add", async (req,res)=>{
    const product = new Product(req.body);
    await product.save();
    res.json({message:"Product added"});
});

module.exports = router;