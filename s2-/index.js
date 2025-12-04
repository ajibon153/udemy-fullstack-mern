const express = require("express")
const mongoose = require("mongoose")

const app = express()
const port = 3000

const productRoutes = require("./routes/product.route")

// middlewares
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.get("/", (req, res) => {
    res.send("Hello World!")
})

// routes
app.use("/api/products", productRoutes)

mongoose
    .connect("mongodb+srv://root:root@node-crud.b2tfqn3.mongodb.net/node-crud?retryWrites=true&w=majority")
    .then(() => {
        console.log("Connected to MongoDB")
        app.listen(port, () => {
            console.log(`Example app listening on port ${port}`)
        })
    })
    .catch((err) => {
        console.error("Error connecting to MongoDB", err)
    })
