const express = require('express')
const upload = require('../middleware/uploadImage')
const Product = require('../model/Product')
const router = express.Router()

router.post("/add", upload.single("image"), async (req,res) => {

    try {
        console.log(req.body)

        const { name, price, description, category } = req.body;

        const fileName = req.file.filename

        const product = new Product({
            name,
            price,
            description,
            image: fileName,
            category
        })
        await product.save()

        res.status(200).json({
            message: "product is added"
        })
    } 
    catch (err) {
        res.status(500).json({
            message: "server error",
            error: err
        })
    }
})

router.put("/edit/:editId", upload.single("image"), async (req,res) => {

    try {
        const {editId} = req.params
        const { name, price, description, category } = req.body;

        const product = await Product.findById(editId)

        if(!product){
            return res.status(400).json({
                message: "Product not found"
            })
        }
        if(req.file){
            product.image = req.file.filename
        }

        product.name = name
        product.price = price
        product.description = description
        product.category = category

        await product.save()

        res.status(200).json({
            message: "product is updated"
        })
    } 
    catch (err) {
        res.status(500).json({
            message: "server error",
            error: err
        })
    }
})

router.get("/all",async (req,res) => {
    try {
        const products = await Product.find()
        .populate("category") 
        res.status(200).json({
            message: "All products",
            products
        })       
    } catch (err) {
        res.status(500).json({
            message: "server error",
            error: err
        })
    }
})

router.delete("/delete/:id", async (req,res) => {
    try {
        const {id} = req.params
        const product = await Product.findByIdAndDelete(id)
        res.status(200).json({
            message: "Product is deleted"
        }) 
    } catch (err) {
        res.status(500).json({
            message: "Server error",
            error: err
        })
    }
})

module.exports = router 