const { connectLocal, connectAtlas, closeConnections } = require('./config/database');

async function main() {
  try {
    // Elegir conexión (cambiar según necesites)
    const useAtlas = process.env.USE_ATLAS === 'true';
    
    const db = useAtlas 
      ? await connectAtlas() 
      : await connectLocal();

    console.log(`📊 Base de datos activa: ${db.databaseName}`);

    // Aquí puedes realizar operaciones con la base de datos
    
    // Ejemplo: Listar colecciones
    const collections = await db.listCollections().toArray();
    console.log('📁 Colecciones:', collections.map(c => c.name));

  } catch (error) {
    console.error('Error:', error);
  } finally {
    await closeConnections();
  }
}

main();