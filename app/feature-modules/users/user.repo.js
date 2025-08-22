import { userModel } from "./users.schema.js";

const create = (user) => userModel.create(user);
const update = (filter, data) => userModel.updateMany(filter, data); 
const findOne = (filter) => userModel.findOne(filter);
const find = (filter) => userModel.find({isDeleted: false, ...filter});

const findOneLean = (filter) => userModel.findOne({isDeleted: false, ...filter}).lean();
const findLean = (filter) => userModel.find({isDeleted: false, ...filter}).lean();

export default{
    create, find, update, findOne, findOneLean, findLean
}