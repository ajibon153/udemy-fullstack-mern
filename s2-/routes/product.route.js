const express = require("express")
const router = express.Router()

const { getProducts, getProduct, addProduct, editProduct, deleteProduct } = require("../controllers/product.controller")

// C
router.post("/", addProduct)

// R
router.get("/", getProducts)
router.get("/:id", getProduct)

// U
router.put("/:id", editProduct)

// D
router.delete("/:id", deleteProduct)

module.exports = router
