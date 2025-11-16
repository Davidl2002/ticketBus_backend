"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.handleSequelizeError = exports.getPaginationData = void 0;
const sequelize_1 = require("sequelize");
const handleMessages_error_1 = require("../error/handleMessages.error");
// Función para obtener datos de paginación
const getPaginationData = (query, pattern) => {
    const { page = 1, limit = 10 } = query;
    const paginationData = {
        page: page,
        limit: limit
    };
    if (pattern) {
        paginationData.pattern = pattern;
    }
    return paginationData;
};
exports.getPaginationData = getPaginationData;
//Manejo de errores específicos de Sequelize
const handleSequelizeError = (error) => {
    if (error instanceof sequelize_1.UniqueConstraintError) {
        return { status: 400, json: { error: handleMessages_error_1.HandleMessages.DEFAULT_INSTANCE_EXIST } };
    }
    if (error instanceof sequelize_1.ValidationError) {
        return {
            status: 400,
            json: { error: 'Validation error: ' + error.errors.map((e) => e.message).join(', ') }
        };
    }
    if (error instanceof sequelize_1.DatabaseError) {
        return { status: 500, json: { error: handleMessages_error_1.HandleMessages.DATABASE_ERROR } };
    }
    // Si el error no es uno de los anteriores, devolver un error genérico
    return { status: 500, json: { error: handleMessages_error_1.HandleMessages.UNEXPECTED_ERROR } };
};
exports.handleSequelizeError = handleSequelizeError;
//# sourceMappingURL=helpers.utils.js.map