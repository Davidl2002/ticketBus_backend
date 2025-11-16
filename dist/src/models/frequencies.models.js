"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Frequencies = void 0;
const sequelize_1 = require("sequelize");
const connection_db_1 = __importDefault(require("../db/connection.db"));
class Frequencies extends sequelize_1.Model {
}
exports.Frequencies = Frequencies;
Frequencies.init({
    id: {
        type: sequelize_1.DataTypes.STRING(10),
        primaryKey: true,
    },
    cooperative_id: {
        type: sequelize_1.DataTypes.STRING(10),
        allowNull: false,
    },
    bus_id: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
    },
    route_id: {
        type: sequelize_1.DataTypes.STRING(20),
        allowNull: false,
    },
    driver_id: {
        type: sequelize_1.DataTypes.STRING(10),
        allowNull: false,
    },
    date: {
        type: sequelize_1.DataTypes.DATEONLY,
        allowNull: false,
    },
    departure_time: {
        type: sequelize_1.DataTypes.STRING(10),
        allowNull: false,
    },
    arrival_time: {
        type: sequelize_1.DataTypes.STRING(10),
        allowNull: false,
    },
    status: {
        type: sequelize_1.DataTypes.BOOLEAN,
        allowNull: false,
    },
    trip_type: {
        type: sequelize_1.DataTypes.BOOLEAN, // 0: direct, 1: with stops
        allowNull: false,
    },
    price: {
        type: sequelize_1.DataTypes.DECIMAL(10, 2),
        allowNull: false,
    }
}, {
    sequelize: connection_db_1.default,
    tableName: 'Frequencies',
    timestamps: false
});
exports.default = Frequencies;
//# sourceMappingURL=frequencies.models.js.map