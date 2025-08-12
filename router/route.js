const express = require('express')
const router = express.Router()
const {AllProducts, AddProduct, UpdateProduct, DeleteProduct} = require('../controller/ProductController');

router.get('/products', AllProducts)

router.post('/products', AddProduct)

router.put('/products/:id', UpdateProduct)

router.delete('/products/:id', DeleteProduct)

module.exports = router;


