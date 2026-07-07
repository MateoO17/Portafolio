const createError = require("http-errors");
const {ProductsServices} = require("./services");
const Response = require("../common/commons");
module.exports.ProductsController = {
    getProducts: async (req, res) => {
        try {
            const products = await ProductsServices.getAll();
            res.json(products);
        } catch (error) {
             console.error(error); 
             res.status(500).json({ message: "Internal server error", error: error.message });
        }
    },

    getProduct: async (req, res) => {
        try {
            let product = await ProductsServices.getById(req.params.id);
            if (!product) {
                Response.error(res, 404, new createError.NotFound());
            }
            Response.success(res, 200, "Producto encontrado", product);
        } catch (error) {
            Response.error(res);
        }
    },

    updateProduct: async (req, res) => {
        try {
            if (!product || Object.keys(product).length === 0) {
                Response.error(res, new createError.BadRequest());
            } else {
                let product = await ProductsServices.update(req.params.id, req.body);
                Response.success(res, 200, "Producto actualizado", product);
            }
        } catch (error) {
            Response.error(res);
        }
    },

    deleteProduct: async (req, res) => {
        try {
            let product = await ProductsServices.remove(req.params.id);
            Response.success(res, 200, "Producto eliminado", product);
        } catch (error) {
            Response.error(res);
        }
    },
    createProduct: async (req, res) => {
        try {
            if (!product || Object.keys(product).length === 0) {
                Response.error(res, new createError.BadRequest());
            } else {
                let product = await ProductsServices.create(req.body);
                Response.success(res, 201, "Producto creado", product);
            }
        } catch (error) {
            Response.error(res);
        }
    },

    generateReport: async (req, res) => {
        try {
            excelGenerator.generateReport('Inventario', res);
        } catch (error) {
            debug(error);
            Response.error(res);
        }
    }
}