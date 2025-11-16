"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createNewStationService = exports.createRoleService = exports.createCooperativeService = exports.createNewTenantService = exports.createSaasAdministratorService = void 0;
const bcrypt_1 = __importDefault(require("bcrypt"));
const users_models_1 = require("../models/users.models");
const administrators_models_1 = require("../models/administrators.models");
const cooperatives_models_1 = __importDefault(require("../models/cooperatives.models"));
const roles_models_1 = __importDefault(require("../models/roles.models"));
const handleMessages_error_1 = require("../error/handleMessages.error");
const busStations_models_1 = __importDefault(require("../models/busStations.models"));
const helpers_utils_1 = require("../utils/helpers.utils");
// Servicio para crear un administrador SaaS
const createSaasAdministratorService = async ({ dni, user_name, email, password }) => {
    try {
        const userExists = await administrators_models_1.Admin.findOne({
            where: { user_name },
            attributes: { exclude: ["password"] }
        });
        if (userExists) {
            return { status: 400, json: { error: handleMessages_error_1.HandleMessages.EXISTING_USERNAME } };
        }
        const hashedPassword = await bcrypt_1.default.hash(password, 10);
        await administrators_models_1.Admin.create({
            dni,
            user_name,
            email,
            password: hashedPassword,
            role_id: 'superAdmin'
        });
        return { status: 201, json: { msg: handleMessages_error_1.HandleMessages.USER_CREATED_SUCCESSFULLY } };
    }
    catch (error) {
        return (0, helpers_utils_1.handleSequelizeError)(error);
    }
};
exports.createSaasAdministratorService = createSaasAdministratorService;
// Servicio para crear un nuevo inquilino (tenant)
const createNewTenantService = async ({ dni, name, last_name, user_name, email, phone, password, address, role_id, cooperative_id }) => {
    try {
        // Verificar si el usuario ya existe
        const userExists = await users_models_1.Users.findOne({
            where: { user_name },
            attributes: { exclude: ["password"] }
        });
        if (userExists) {
            return { status: 400, json: { error: handleMessages_error_1.HandleMessages.EXISTING_USERNAME } };
        }
        // Hashear la contraseña
        const hashedPassword = await bcrypt_1.default.hash(password, 10);
        // Crear el usuario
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
exports.createNewTenantService = createNewTenantService;
// Servicio para crear una cooperativa
const createCooperativeService = async ({ id, name, address, phone, email, logo }) => {
    try {
        // Intentar crear la cooperativa
        await cooperatives_models_1.default.create({
            id,
            name,
            address,
            phone,
            email,
            logo,
            ticket_counter: 0
        });
        return { status: 201, json: { msg: handleMessages_error_1.HandleMessages.COOPERATIVE_CREATED_SUCCESSFULLY } };
    }
    catch (error) {
        return (0, helpers_utils_1.handleSequelizeError)(error);
    }
};
exports.createCooperativeService = createCooperativeService;
// Servicio para crear un rol
const createRoleService = async ({ id, name, description }) => {
    try {
        // Intentar crear el rol
        await roles_models_1.default.create({
            id,
            name,
            description
        });
        return { status: 201, json: { msg: handleMessages_error_1.HandleMessages.ROLE_CREATED_SUCCESSFULLY } };
    }
    catch (error) {
        return (0, helpers_utils_1.handleSequelizeError)(error);
    }
};
exports.createRoleService = createRoleService;
//Ambato id 162
const createNewStationService = async ({ city_id, name, address, phone, open_time, close_time }) => {
    try {
        // Verificar si la estación ya existe
        const stationExists = await busStations_models_1.default.count({
            where: {
                city_id,
                name
            }
        });
        if (stationExists !== 0) {
            return { status: 400, json: { message: handleMessages_error_1.HandleMessages.STATION_ALREADY_EXISTS } };
        }
        // Crear la nueva estación
        await busStations_models_1.default.create({
            id: 0, // Este valor probablemente deba ser manejado automáticamente por la base de datos
            city_id,
            name,
            address,
            phone,
            open_time,
            close_time
        });
        return { status: 201, json: { message: handleMessages_error_1.HandleMessages.STATION_CREATED_SUCCESSFULLY } };
    }
    catch (error) {
        return (0, helpers_utils_1.handleSequelizeError)(error);
    }
};
exports.createNewStationService = createNewStationService;
//# sourceMappingURL=administrators.services.js.map