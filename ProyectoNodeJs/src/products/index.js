const express = require("express");
const router = express.Router();
const { ProductsController } = require("./controller");

module.exports.ProductsApi = (app) => {
    router
    .get('/', ProductsController.getProducts)
    .get('/report', ProductsController.generateReport)
    .get('/:id', ProductsController.getProduct)
    .post('/', ProductsController.createProduct)
    .put('/:id', ProductsController.updateProduct)
    .delete('/:id', ProductsController.deleteProduct)
    app.use('/api/products', router);
}