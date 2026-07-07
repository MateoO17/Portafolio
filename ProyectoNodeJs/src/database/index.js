const { MongoClient } = require('mongodb');
const debug = require('debug')('app:database');
const { config } = require('../config/index');

let connection = null;
let dbInstance = null;

module.exports.Database = (collectionName) => new Promise(async (resolve, reject) => {
    try {
        if (!connection) {
            // 1. Usamos la URI de tus variables de entorno configuradas en config
            const client = new MongoClient(config.mongoURI); 
            
            connection = await client.connect();
            // 2. Extraemos la instancia de la base de datos (puedes pasar el nombre desde tu config)
            dbInstance = connection.db(config.mongoDBName || 'test'); 
            
            debug('Nueva conexión establecida con MongoDB Atlas');
        } else {
            debug('Reutilizando conexión existente a la base de datos');
        }

        // 3. Obtenemos la colección directamente desde la base de datos
        const collection = dbInstance.collection(collectionName);
        resolve(collection);

    } catch (error) {
        debug('Error de conexión:', error);
        reject(error);
    }
});