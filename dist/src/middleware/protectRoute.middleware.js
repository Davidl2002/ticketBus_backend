"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const handleMessages_error_1 = require("../error/handleMessages.error");
const users_models_1 = require("../models/users.models");
const auth_controllers_1 = require("../controllers/auth.controllers");
const protectRoute = async (req, res, next) => {
    try {
        const token = req.cookies.jwt;
        if (!token) {
            res.status(401).json({
                error: handleMessages_error_1.HandleMessages.UNAUTHORIZED
            });
            return;
        }
        let decoded;
        try {
            // Verificamos el token sin lanzar excepción si está expirado
            decoded = jsonwebtoken_1.default.verify(token, process.env.JWT_SECRET);
        }
        catch (error) {
            if (error instanceof jsonwebtoken_1.default.TokenExpiredError) {
                // Si el token ha expirado, cerramos la sesión y retornamos una respuesta de sesión expirada
                await (0, auth_controllers_1.logoutUser)(req, res);
                res.status(401).json({
                    error: handleMessages_error_1.HandleMessages.SESSION_EXPIRED
                });
                return;
            }
            else {
                // Otro error de token (por ejemplo, firma inválida)
                res.status(401).json({
                    error: handleMessages_error_1.HandleMessages.INVALID_TOKEN
                });
                return;
            }
        }
        if (decoded && typeof decoded === 'object' && 'dni' in decoded) {
            const userInformation = await users_models_1.Users.findByPk(decoded.dni, {
                attributes: { exclude: ['password'] }
            });
            if (!userInformation) {
                res.status(404).json({
                    error: handleMessages_error_1.HandleMessages.USER_NOT_FOUND
                });
                return;
            }
            req.userReq = {
                dni: userInformation.dni,
                cooperative_id: userInformation.cooperative_id
            };
            next();
        }
        else {
            res.status(500).json({
                error: handleMessages_error_1.HandleMessages.INTERNAL_SERVER_ERROR
            });
        }
    }
    catch (error) {
        console.log("Error en el middleware protectRoute: ", error);
        res.status(500).json({
            error: handleMessages_error_1.HandleMessages.INTERNAL_SERVER_ERROR
        });
    }
};
exports.default = protectRoute;
//# sourceMappingURL=protectRoute.middleware.js.map