const createError = require("http-errors");

module.exports.Response = {
    success: (res, status = 200, message = 'ok', data = {}) => {
        res.status(status).json({
            status: 'success',
            message,
            data
        })
    },
    error: (res, status = null) => {
        const {statusCode, message} = error ? error : new createError.InternalServerError()
        res.status(status || statusCode).json({
            status: 'error',
            message
        });
        }
}
