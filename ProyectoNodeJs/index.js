const express = require("express");
const debug = require("debug")("app:server");
const app = express();
const { config } = require("./src/config");
const { ProductsApi } = require("./src/products/index");
const { ApiUsers } = require("./src/users/index");

app.use(express.json());

ProductsApi(app);
ApiUsers(app);

app.listen(config.port, () => {
    debug(`Escuchando en el puerto ${config.port}`);
});