"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Clients = void 0;
const sequelize_1 = require("sequelize");
const connection_db_1 = __importDefault(require("../db/connection.db"));
class Clients extends sequelize_1.Model {
}
exports.Clients = Clients;
Clients.init({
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
    address: {
        type: sequelize_1.DataTypes.STRING(80),
        allowNull: false,
    },
    phone: {
        type: sequelize_1.DataTypes.STRING(14),
        allowNull: false,
    },
    email: {
        type: sequelize_1.DataTypes.STRING(50),
        allowNull: false,
    }
}, {
    sequelize: connection_db_1.default,
    tableName: 'Clients',
    timestamps: false
});
exports.default = Clients;
//# sourceMappingURL=clients.models.js.map