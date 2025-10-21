require('dotenv').config();
const { MongoClient } = require('mongodb');

// Configuración de conexión local
const localClient = new MongoClient(process.env.MONGODB_LOCAL_URI);

// Configuración de conexión Atlas
const atlasClient = new MongoClient(process.env.MONGODB_ATLAS_URI);

// Función para conectar a MongoDB Local
async function connectLocal() {
  try {
    await localClient.connect();
    console.log('✅ Conectado a MongoDB Local');
    return localClient.db(process.env.DB_NAME);
  } catch (error) {
    console.error('❌ Error conectando a MongoDB Local:', error);
    throw error;
  }
}

// Función para conectar a MongoDB Atlas
async function connectAtlas() {
  try {
    await atlasClient.connect();
    console.log('✅ Conectado a MongoDB Atlas');
    return atlasClient.db(process.env.DB_NAME);
  } catch (error) {
    console.error('❌ Error conectando a MongoDB Atlas:', error);
    throw error;
  }
}

// Cerrar conexiones
async function closeConnections() {
  await localClient.close();
  await atlasClient.close();
  console.log('🔌 Conexiones cerradas');
}

module.exports = {
  connectLocal,
  connectAtlas,
  closeConnections
};