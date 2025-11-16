"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Users = void 0;
const sequelize_1 = require("sequelize");
const connection_db_1 = __importDefault(require("../db/connection.db"));
// Definición del modelo usando `init()`
class Users extends sequelize_1.Model {
}
exports.Users = Users;
// Inicializar el modelo usando `init()`
Users.init({
    dni: {
        type: sequelize_1.DataTypes.STRING(10),
        primaryKey: true,
    },
    name: {
        type: sequelize_1.DataTypes.STRING(20),
        allowNull: false,
    },
    last_name: {
        type: sequelize_1.DataTypes.STRING(20),
        allowNull: false,
    },
    user_name: {
        type: sequelize_1.DataTypes.STRING(20),
        allowNull: false,
        unique: true,
    },
    email: {
        type: sequelize_1.DataTypes.STRING(50),
        allowNull: false,
    },
    phone: {
        type: sequelize_1.DataTypes.STRING(14),
        allowNull: false,
    },
    password: {
        type: sequelize_1.DataTypes.TEXT,
        allowNull: false,
    },
    address: {
        type: sequelize_1.DataTypes.STRING(80),
        allowNull: true,
    },
    role_id: {
        type: sequelize_1.DataTypes.STRING(5),
        allowNull: false,
    },
    cooperative_id: {
        type: sequelize_1.DataTypes.STRING(10),
        allowNull: false,
    }
}, {
    sequelize: connection_db_1.default, // Conexión a la base de datos
    tableName: 'Users', // Nombre de la tabla en la base de datos
});
//# sourceMappingURL=users.models.js.map