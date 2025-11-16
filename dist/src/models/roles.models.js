"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Roles = void 0;
const sequelize_1 = require("sequelize");
const connection_db_1 = __importDefault(require("../db/connection.db"));
class Roles extends sequelize_1.Model {
}
exports.Roles = Roles;
Roles.init({
    id: {
        type: sequelize_1.DataTypes.STRING(5),
        primaryKey: true,
    },
    name: {
        type: sequelize_1.DataTypes.STRING(20),
        allowNull: false,
    },
    description: {
        type: sequelize_1.DataTypes.TEXT,
        allowNull: true,
    }
}, {
    sequelize: connection_db_1.default,
    tableName: 'Roles',
    timestamps: false
});
exports.default = Roles;
//# sourceMappingURL=roles.models.js.map