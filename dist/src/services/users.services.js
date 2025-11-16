"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getDriversService = exports.updateUserService = exports.createUserService = exports.searchUserByFilterService = exports.getUserByIdService = exports.getPaginatedUsersService = exports.getUsersService = void 0;
const bcrypt_1 = __importDefault(require("bcrypt"));
const users_models_1 = require("../models/users.models");
const handleMessages_error_1 = require("../error/handleMessages.error");
const sequelize_1 = require("sequelize");
const helpers_utils_1 = require("../utils/helpers.utils");
const getUsersService = async (cooperative_id, dni) => {
    try {
        const usersList = await users_models_1.Users.findAll({
            where: {
                cooperative_id,
                // dni: { [Op.ne]: dni },
                role_id: { [sequelize_1.Op.ne]: 'drive' }
            },
            attributes: { exclude: ['password'] },
        });
        return {
            status: 200,
            json: {
                list: usersList
            }
        };
    }
    catch (error) {
        return (0, helpers_utils_1.handleSequelizeError)(error);
    }
};
exports.getUsersService = getUsersService;
// Servicio para obtener usuarios con paginación
const getPaginatedUsersService = async (cooperative_id, dni, { page, limit }) => {
    try {
        const pageIndex = Math.max(1, parseInt(page.toString())); // Asegura que page sea al menos 1
        const offset = (pageIndex - 1) * parseInt(limit.toString());
        const { rows: usersList, count: totalItems } = await users_models_1.Users.findAndCountAll({
            where: {
                cooperative_id,
                dni: { [sequelize_1.Op.ne]: dni }
            },
            attributes: { exclude: ['password'] },
            limit: parseInt(limit.toString()),
            offset: offset
        });
        const totalPages = Math.ceil(totalItems / parseInt(limit.toString()));
        return {
            status: 200,
            json: {
                totalItems,
                totalPages,
                currentPage: parseInt(page.toString()),
                list: usersList
            }
        };
    }
    catch (error) {
        return (0, helpers_utils_1.handleSequelizeError)(error);
    }
};
exports.getPaginatedUsersService = getPaginatedUsersService;
const getUserByIdService = async (dni) => {
    try {
        const user = await users_models_1.Users.findOne({
            where: {
                dni
            },
            attributes: { exclude: ['password'] }
        });
        if (!user) {
            return { status: 404, json: { error: handleMessages_error_1.HandleMessages.USER_NOT_FOUND } };
        }
        return { status: 200, json: user };
    }
    catch (error) {
        return (0, helpers_utils_1.handleSequelizeError)(error);
    }
};
exports.getUserByIdService = getUserByIdService;
// Servicio para buscar usuarios con filtro
const searchUserByFilterService = async (cooperative_id, dni, { pattern, page, limit }) => {
    try {
        const offset = (parseInt(page.toString()) - 1) * parseInt(limit.toString());
        const { rows: filteredList, count: totalItems } = await users_models_1.Users.findAndCountAll({
            where: {
                cooperative_id,
                [sequelize_1.Op.or]: [
                    { dni: { [sequelize_1.Op.like]: `%${pattern}%` } },
                    { name: { [sequelize_1.Op.like]: `%${pattern}%` } },
                    { last_name: { [sequelize_1.Op.like]: `%${pattern}%` } }
                ],
                dni: { [sequelize_1.Op.ne]: dni }
            },
            attributes: { exclude: ['password'] },
            limit: parseInt(limit.toString()),
            offset: offset
        });
        const totalPages = Math.ceil(totalItems / parseInt(limit.toString()));
        return {
            status: 200,
            json: {
                totalItems,
                totalPages,
                currentPage: parseInt(page.toString()),
                list: filteredList
            }
        };
    }
    catch (error) {
        return (0, helpers_utils_1.handleSequelizeError)(error);
    }
};
exports.searchUserByFilterService = searchUserByFilterService;
// Lógica para crear usuario
const createUserService = async (userData) => {
    try {
        const { dni, name, last_name, user_name, email, phone, password, address, role_id, cooperative_id } = userData;
        // Verificar si el usuario ya existe
        const userExists = await users_models_1.Users.findOne({
            where: { user_name },
            attributes: { exclude: ["password"] }
        });
        if (userExists) {
            return { status: 400, json: { error: handleMessages_error_1.HandleMessages.EXISTING_USERNAME } };
        }
        // Hash de la contraseña
        const hashedPassword = await bcrypt_1.default.hash(password, 10);
        // Crear usuario
        await users_models_1.Users.create({
            dni,
            name,
            last_name,
            user_name,
            email,
            phone,
            password: hashedPassword,
            address,
            role_id,
            cooperative_id
        });
        return { status: 201, json: { msg: handleMessages_error_1.HandleMessages.USER_CREATED_SUCCESSFULLY } };
    }
    catch (error) {
        return (0, helpers_utils_1.handleSequelizeError)(error);
    }
};
exports.createUserService = createUserService;
const updateUserService = async (userData) => {
    try {
        const { dni, name, last_name, user_name, phone, address, password } = userData;
        // Verificar si el usuario ya existe
        const userExists = await users_models_1.Users.findOne({
            where: { dni },
            attributes: { exclude: ["password"] }
        });
        if (!userExists) {
            return { status: 404, json: { error: handleMessages_error_1.HandleMessages.USER_NOT_FOUND } };
        }
        // Hashear la contraseña si está presente
        const updatedPassword = password ? await bcrypt_1.default.hash(password, 10) : userExists.password;
        // Actualizar usuario
        await users_models_1.Users.update({
            name,
            last_name,
            user_name,
            phone,
            address,
            password: updatedPassword
        }, {
            where: { dni }
        });
        return { status: 200, json: { msg: handleMessages_error_1.HandleMessages.USER_UPDATED_SUCCESSFULLY } };
    }
    catch (error) {
        return (0, helpers_utils_1.handleSequelizeError)(error);
    }
};
exports.updateUserService = updateUserService;
const getDriversService = async (cooperative_id) => {
    try {
        const drivers = await users_models_1.Users.findAll({
            where: { cooperative_id, role_id: 'drive' },
            attributes: ['dni', 'name', 'last_name']
        });
        return { status: 200, json: drivers };
    }
    catch (error) {
        return (0, helpers_utils_1.handleSequelizeError)(error);
    }
};
exports.getDriversService = getDriversService;
//# sourceMappingURL=users.services.js.map