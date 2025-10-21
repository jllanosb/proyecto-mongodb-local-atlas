// CREATE - Insertar un documento
async function createUser(db, userData) {
  const collection = db.collection('users');
  const result = await collection.insertOne(userData);
  console.log('✅ Usuario creado:', result.insertedId);
  return result;
}

// READ - Leer documentos
async function getUsers(db) {
  const collection = db.collection('users');
  const users = await collection.find({}).toArray();
  return users;
}

async function getUserById(db, userId) {
  const collection = db.collection('users');
  const user = await collection.findOne({ _id: userId });
  return user;
}

// UPDATE - Actualizar un documento
async function updateUser(db, userId, updateData) {
  const collection = db.collection('users');
  const result = await collection.updateOne(
    { _id: userId },
    { $set: updateData }
  );
  console.log('✅ Usuario actualizado');
  return result;
}

// DELETE - Eliminar un documento
async function deleteUser(db, userId) {
  const collection = db.collection('users');
  const result = await collection.deleteOne({ _id: userId });
  console.log('✅ Usuario eliminado');
  return result;
}

module.exports = {
  createUser,
  getUsers,
  getUserById,
  updateUser,
  deleteUser
};