const express = require('express')
const upload = require('../middleware/uploadImage')
const Category = require('../model/Category')
const router = express.Router()

router.post("/add", upload.single("image"), async (req,res) => {

    try {
        console.log(req.body)

        const { name} = req.body;

        const fileName = req.file.filename

        const category = new Category({
            name,
            image: fileName
        })
        await category.save()

        res.status(200).json({
            message: "category is added"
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
        const { name } = req.body;

        const category = await Category.findById(editId)

        if(!category){
            return res.status(400).json({
                message: "Category not found"
            })
        }
        if(req.file){
            category.image = req.file.filename
        }

        category.name = name

        await category.save()

        res.status(200).json({
            message: "category is updated"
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
        const categorys = await Category.find() 
        res.status(200).json({
            message: "All categorys",
            categorys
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
        const category = await Category.findByIdAndDelete(id)
        res.status(200).json({
            message: "Category is deleted"
        }) 
    } catch (err) {
        res.status(500).json({
            message: "Server error",
            error: err
        })
    }
})

module.exports = router 