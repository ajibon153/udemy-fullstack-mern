const Product = require("../models/product.models")

const getProducts = async (req, res) => {
    try {
        const result = await Product.find({})
        res.status(200).json(result)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

const getProduct = async (req, res) => {
    try {
        const { id } = req.params
        const result = await Product.findById(id)
        res.status(200).json(result)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

const addProduct = async (req, res) => {
    try {
        console.log(req.body)
        const result = await Product.create(req.body)
        res.status(200).json(result) / res.send(req.body)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

const editProduct = async (req, res) => {
    try {
        const { id } = req.params
        const result = await Product.findByIdAndUpdate(id, req.body)
        if (!result) {
            return res.status(404).json({ message: `Cannot find any product with ID ${id}` })
        }
        const updatedProduct = await Product.findById(id)
        console.log(updatedProduct)

        res.status(200).json(updatedProduct)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

const deleteProduct = async (req, res) => {
    try {
        const { id } = req.params
        const result = await Product.findByIdAndDelete(id)
        if (!result) {
            return res.status(404).json({ message: `Cannot find any product with ID ${id}` })
        }
        const updatedProduct = await Product.findById(id)
        console.log(updatedProduct)

        res.status(200).json(updatedProduct)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

module.exports = {
    getProducts,
    getProduct,
    addProduct,
    editProduct,
    deleteProduct
}
