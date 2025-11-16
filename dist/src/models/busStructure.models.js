"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BusStructure = void 0;
const sequelize_1 = require("sequelize");
const connection_db_1 = __importDefault(require("../db/connection.db"));
class BusStructure extends sequelize_1.Model {
}
exports.BusStructure = BusStructure;
BusStructure.init({
    id: {
        type: sequelize_1.DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    name: {
        type: sequelize_1.DataTypes.STRING(50),
        allowNull: false,
    },
    layout: {
        type: sequelize_1.DataTypes.TEXT,
        allowNull: false,
    },
    cooperative_id: {
        type: sequelize_1.DataTypes.STRING(10),
        allowNull: false,
    }
}, {
    sequelize: connection_db_1.default,
    tableName: 'Bus_structure',
    timestamps: false
});
exports.default = BusStructure;
//# sourceMappingURL=busStructure.models.js.map