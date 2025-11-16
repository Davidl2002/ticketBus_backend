"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TypeSeats = void 0;
const sequelize_1 = require("sequelize");
const connection_db_1 = __importDefault(require("../db/connection.db"));
class TypeSeats extends sequelize_1.Model {
}
exports.TypeSeats = TypeSeats;
TypeSeats.init({
    id: {
        type: sequelize_1.DataTypes.STRING(5),
        primaryKey: true,
    },
    cooperative_id: {
        type: sequelize_1.DataTypes.STRING(10),
        allowNull: false,
    },
    name: {
        type: sequelize_1.DataTypes.STRING(50),
        allowNull: false,
    },
    special_caracter: {
        type: sequelize_1.DataTypes.STRING(3),
        allowNull: true,
    },
    description: {
        type: sequelize_1.DataTypes.TEXT,
        allowNull: true,
    },
    additional_cost: {
        type: sequelize_1.DataTypes.DECIMAL(10, 2),
        allowNull: true,
    },
}, {
    sequelize: connection_db_1.default,
    tableName: 'Type_seats',
    timestamps: false
});
exports.default = TypeSeats;
//# sourceMappingURL=typeSeats.models.js.map