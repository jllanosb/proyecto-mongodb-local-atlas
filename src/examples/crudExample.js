const { connectLocal, closeConnections } = require('../config/database');
const { createUser, getUsers, updateUser, deleteUser } = require('../services/userService');

async function runExample() {
  try {
    const db = await connectLocal();

    // CREATE - Crear usuario
    const newUser = {
      nombre: 'Juan Pérez',
      email: 'juan@ejemplo.com',
      edad: 28,
      fecha_registro: new Date()
    };
    const created = await createUser(db, newUser);

    // READ - Leer todos los usuarios
    const users = await getUsers(db);
    console.log('📋 Usuarios:', users);

    // UPDATE - Actualizar usuario
    await updateUser(db, created.insertedId, { edad: 29 });

    // DELETE - Eliminar usuario
    await deleteUser(db, created.insertedId);

  } catch (error) {
    console.error('Error:', error);
  } finally {
    await closeConnections();
  }
}

runExample();