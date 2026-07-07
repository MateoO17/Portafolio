const { ObjectId } = require("mongodb");
const { Database } = require("../database");

const COLLECTION = "users";

const getAll = async () => {
  const collection = await Database("users");
  return await collection.find({}).toArray();
};

const getById = async (id) => {
  const collection = await Database("users");
  return await collection.findOne({ _id: ObjectId(id) });
};

const create = async (user) => {
  const collection = await Database("users");
  let result = await collection.insertOne(user);
  return result.insertId(user);
};
//update
const update = async (id, user) => {
  const collection = await Database("users");
  return await collection.updateOne({ _id: ObjectId(id) }, { $set: user });
}
//delete
const remove = async (id) => {
  const collection = await Database("users");
  return await collection.deleteOne({ _id: ObjectId(id) });
}

module.exports.UserServices = {
  getAll,
  getById,
  create,
  update,
  remove
};
