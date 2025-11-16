"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Cooperatives = void 0;
const sequelize_1 = require("sequelize");
const connection_db_1 = __importDefault(require("../db/connection.db"));
class Cooperatives extends sequelize_1.Model {
}
exports.Cooperatives = Cooperatives;
Cooperatives.init({
    id: {
        type: sequelize_1.DataTypes.STRING(10),
        primaryKey: true,
    },
    name: {
        type: sequelize_1.DataTypes.STRING(50),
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
    },
    logo: {
        type: sequelize_1.DataTypes.TEXT,
        allowNull: true,
    },
    ticket_counter: {
        type: sequelize_1.DataTypes.INTEGER,
        defaultValue: 0
    }
}, {
    sequelize: connection_db_1.default,
    tableName: 'Cooperatives',
    timestamps: false
});
exports.default = Cooperatives;
//# sourceMappingURL=cooperatives.models.js.map