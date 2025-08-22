import userRepo from "./user.repo.js";

// Create new user
const create = async (userData) => {
    try {
        const user = await userRepo.create({
            name: userData.name,
            email: userData.email,
            password: userData.password,
            role: userData.role
        });
        return user;
    } catch (error) {
        throw error;
    }
};

const find = (filter) => userRepo.find(filter);
const findLean = (filter) => userRepo.findLean(filter);

const findOne = (filter) => userRepo.findOne(filter);
const findOneLean = (filter) => userRepo.findOneLean(filter);

// Update user
const update = async (id, updateData) => {
    try {
        const result = await userRepo.update({ _id: id }, updateData);
        return result;
    } catch (error) {
        throw error;
    }
};

// Delete user (soft delete)
const remove = async (id) => {
    try {
        const result = await userRepo.update({ _id: id }, { isDeleted: true });
        return result;
    } catch (error) {
        throw error;
    }
};

export default {
    create,
    find,
    findLean,
    findOne,
    findOneLean,
    update,
    remove
};
