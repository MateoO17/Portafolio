const createError = require("http-errors");
const {UsersServices} = require("./services");
const Response = require("../common/commons");
module.exports.UsersController = {
    getUsers: async (req, res) => {
        try {
            let users = await UsersServices.getAll();
            Response.success(res, 200, "usuarios encontrados", users);
        } catch (error) {
            Response.error(res);
        }
    },
    getUser: async (req, res) => {
        try {
            let user = await UsersServices.getById(req.params.id);
            if (!user) {
                Response.error(res, 404, new createError.NotFound());
            }
            Response.success(res, 200, "Usuario encontrado", user);
        } catch (error) {
            Response.error(res);
        }
    },

    updateUser: async (req, res) => {
        try {
            if (!user || Object.keys(user).length === 0) {
                Response.error(res, new createError.BadRequest());
            } else {
                let user = await UsersServices.update(req.params.id, req.body);
                Response.success(res, 200, "Usuario actualizado", user);
            }
        } catch (error) {
            Response.error(res);
        }
    },

    deleteUser: async (req, res) => {
        try {
            let user = await UsersServices.remove(req.params.id);
            Response.success(res, 200, "Usuario eliminado", user);
        } catch (error) {
            Response.error(res);
        }
    },
    createUser: async (req, res) => {
        try {
            if (!user || Object.keys(user).length === 0) {
                Response.error(res, new createError.BadRequest());
            } else {
                let user = await UsersServices.create(req.body);
                Response.success(res, 201, "Usuario creado", user);
            }
        } catch (error) {
            Response.error(res);
        }
    },
};