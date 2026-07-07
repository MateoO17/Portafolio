require('dotenv').config();

module.exports.config = {
    port: process.env.PORT || 3000,
    mongoURI: process.env.MONGO_URI,
    mongoDBName: process.env.MONGO_DBNAME
}