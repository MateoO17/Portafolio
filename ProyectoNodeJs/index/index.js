const express = require("express");
const router = express.Router();
const {Response} = require('./common/commons');

module.exports.IndexApi = (app) => {
    const router = express.Router();
    const menu = {
        products: `http://${req.headers.host}/api/products`,
        users: `http://${req.headers.host}/api/users`
    }
    router.get('/', (req, res) => {
        Responde.sucess(res, 200, 'Api inventario', menu);
    })
    app.use('/', router);
}

module.exports.NotFoundApi = (app) => {
    const router = express.Router();
    router.all('*', (req, res) => {
        Response.error(res, 404, new createError.NotFound());
    })
    app.use('/', router);
}