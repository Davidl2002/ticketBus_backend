"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Admin = void 0;
const sequelize_1 = require("sequelize");
const connection_db_1 = __importDefault(require("../db/connection.db"));
// Definición del modelo de Administrador
class Admin extends sequelize_1.Model {
}
exports.Admin = Admin;
// Inicializar el modelo Admin con el rol predeterminado "superAdmin"
Admin.init({
    dni: {
        type: sequelize_1.DataTypes.STRING(10),
        primaryKey: true,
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
    password: {
        type: sequelize_1.DataTypes.TEXT,
        allowNull: false,
    },
    role_id: {
        type: sequelize_1.DataTypes.STRING(10),
        allowNull: false,
        defaultValue: 'superAdmin',
    }
}, {
    sequelize: connection_db_1.default,
    tableName: 'Admins',
});
//# sourceMappingURL=administrators.models.js.map