"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Cities = void 0;
const sequelize_1 = require("sequelize");
const connection_db_1 = __importDefault(require("../db/connection.db"));
class Cities extends sequelize_1.Model {
}
exports.Cities = Cities;
Cities.init({
    id: {
        type: sequelize_1.DataTypes.STRING(10),
        primaryKey: true,
    },
    province_id: {
        type: sequelize_1.DataTypes.STRING(3),
        allowNull: false,
    },
    name: {
        type: sequelize_1.DataTypes.STRING(60),
        allowNull: false,
    }
}, {
    sequelize: connection_db_1.default,
    tableName: 'Cities',
    timestamps: false
});
exports.default = Cities;
//# sourceMappingURL=cities.models.js.map