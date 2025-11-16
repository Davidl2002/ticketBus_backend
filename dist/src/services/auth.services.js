"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.logoutUserService = exports.loginSuperAdminService = exports.loginUserService = void 0;
const bcrypt_1 = __importDefault(require("bcrypt"));
const users_models_1 = require("../models/users.models");
const sequelize_1 = require("sequelize");
const generateToken_utils_1 = __importDefault(require("../utils/generateToken.utils"));
const handleMessages_error_1 = require("../error/handleMessages.error");
const helpers_utils_1 = require("../utils/helpers.utils");
const cooperatives_models_1 = __importDefault(require("../models/cooperatives.models"));
const administrators_models_1 = require("../models/administrators.models");
// Servicio para iniciar sesión
const loginUserService = async ({ user_name, email, password }, res) => {
    try {
        const user = await users_models_1.Users.findOne({
            where: {
                [sequelize_1.Op.or]: [{ user_name }, { email }]
            }
        });
        if (!user || !(await bcrypt_1.default.compare(password, user?.password || ""))) {
            return {
                status: 404,
                json: { error: handleMessages_error_1.HandleMessages.INVALID_CREDENTIALS }
            };
        }
        const logoRoute = await cooperatives_models_1.default.findOne({
            where: { id: user.cooperative_id },
            attributes: ["logo"]
        });
        // Generar token y establecer cookie
        (0, generateToken_utils_1.default)(user.dni, res);
        return {
            status: 200,
            json: {
                full_name: user.name + " " + user.last_name,
                dni: user.dni,
                cooperative: user.cooperative_id,
                role: user.role_id,
                logo: logoRoute?.logo,
            }
        };
    }
    catch (error) {
        return (0, helpers_utils_1.handleSequelizeError)(error);
    }
};
exports.loginUserService = loginUserService;
//Servicio ingreso superAdmin
const loginSuperAdminService = async ({ user_name, email, password }, res) => {
    try {
        const admin = await administrators_models_1.Admin.findOne({
            where: {
                [sequelize_1.Op.or]: [{ user_name }, { email }]
            }
        });
        if (!admin || !(await bcrypt_1.default.compare(password, admin?.password || ""))) {
            return {
                status: 404,
                json: { error: handleMessages_error_1.HandleMessages.INVALID_CREDENTIALS }
            };
        }
        // Generar token y establecer cookie
        (0, generateToken_utils_1.default)(admin.dni, res);
        return {
            status: 200,
            json: {
                user_name: admin.user_name,
                dni: admin.dni,
                email: admin.email,
                role: admin.role_id
            }
        };
    }
    catch (error) {
        return (0, helpers_utils_1.handleSequelizeError)(error);
    }
};
exports.loginSuperAdminService = loginSuperAdminService;
// Servicio para cerrar sesión
const logoutUserService = async (res) => {
    try {
        res.cookie("jwt", "", { maxAge: 0 });
        return {
            status: 200,
            json: { message: handleMessages_error_1.HandleMessages.SUCCESSFULLY_LOGGED_OUT }
        };
    }
    catch (error) {
        return (0, helpers_utils_1.handleSequelizeError)(error);
    }
};
exports.logoutUserService = logoutUserService;
//# sourceMappingURL=auth.services.js.map