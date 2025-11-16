"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Provinces = void 0;
const sequelize_1 = require("sequelize");
const connection_db_1 = __importDefault(require("../db/connection.db"));
class Provinces extends sequelize_1.Model {
}
exports.Provinces = Provinces;
Provinces.init({
    id: {
        type: sequelize_1.DataTypes.STRING(3),
        primaryKey: true,
    },
    name: {
        type: sequelize_1.DataTypes.STRING(30),
        allowNull: false,
    }
}, {
    sequelize: connection_db_1.default,
    tableName: 'Provinces',
    timestamps: false
});
exports.default = Provinces;
//# sourceMappingURL=provinces.models.js.map