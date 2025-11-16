"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.logoutUser = exports.loginAdmin = exports.loginUser = void 0;
const auth_services_1 = require("../services/auth.services");
const handleMessages_error_1 = require("../error/handleMessages.error");
// Controlador para iniciar sesión
const loginUser = async (req, res) => {
    try {
        const { user_name, email, password } = req.body;
        console.log(user_name);
        const result = await (0, auth_services_1.loginUserService)({ user_name, email, password }, res);
        res.status(result.status).json(result.json);
        return;
    }
    catch (error) {
        res.status(500).json({
            error: handleMessages_error_1.HandleMessages.INTERNAL_SERVER_ERROR
        });
        return;
    }
};
exports.loginUser = loginUser;
const loginAdmin = async (req, res) => {
    try {
        const { user_name, email, password } = req.body;
        const result = await (0, auth_services_1.loginSuperAdminService)({ user_name, email, password }, res);
        res.status(result.status).json(result.json);
        return;
    }
    catch (error) {
        res.status(500).json({
            error: handleMessages_error_1.HandleMessages.INTERNAL_SERVER_ERROR
        });
        return;
    }
};
exports.loginAdmin = loginAdmin;
// Controlador para cerrar sesión
const logoutUser = async (req, res) => {
    try {
        const result = await (0, auth_services_1.logoutUserService)(res);
        res.status(result.status).json(result.json);
        return;
    }
    catch (error) {
        res.status(500).json({
            error: handleMessages_error_1.HandleMessages.INTERNAL_SERVER_ERROR
        });
        return;
    }
};
exports.logoutUser = logoutUser;
//# sourceMappingURL=auth.controllers.js.map