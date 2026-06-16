const { ObjectId } = require("mongodb");
const { getDB } = require("../config/db");

const userCollections = () => {
    return getDB().collection("users");
};

const createUser = async (userData) => {
    return await userCollections().insertOne(userData);
};

const getAllUsers = async () => {
    return await userCollections().find().toArray();
};

const getUserById = async (id) => {
    return await userCollections().findOne({ 
        _id: new ObjectId(id),
    });
};

const updateUserById = async (id, userData) => {
    return await userCollections().updateOne(
        {
            _id: new ObjectId(id),
        },
        {
            $set: userData,
        }
    );
};

const deleteUserById = async (id) => {
    return await userCollections().deleteOne({
        _id: new ObjectId(id),
    });
};

module.exports = {
    createUser,
    getAllUsers,
    getUserById,
    updateUserById,
    deleteUserById
};