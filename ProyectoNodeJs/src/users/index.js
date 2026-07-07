const express = require("express");
const router = express.Router();
const { UsersController } = require("./controller");

module.exports.ApiUsers = (app) => {
    router
    .get('/', UsersController.getUsers)
    .get('/:id', UsersController.getUser)
    .post('/', UsersController.createUser)
    .put('/:id', UsersController.updateUser)
    .delete('/:id', UsersController.deleteUser)
    app.use('/api/users', router);
}