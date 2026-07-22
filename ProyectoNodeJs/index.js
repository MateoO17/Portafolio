const express = require("express");
const debug = require("debug")("app:server");
const app = express();
const { config } = require("./src/config");
const { ProductsApi } = require("./src/products/index");
const { ApiUsers } = require("./src/users/index");
const { IndexApi, NotFoundApi } = require('./src/index/index');

app.use(express.json());

IndexApi(app);
ProductsApi(app);
ApiUsers(app);
NotFoundApi(app);

app.listen(config.port, () => {
    debug(`Escuchando en el puerto ${config.port}`);
});