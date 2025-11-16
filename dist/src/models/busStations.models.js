"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BusStations = void 0;
const sequelize_1 = require("sequelize");
const connection_db_1 = __importDefault(require("../db/connection.db"));
class BusStations extends sequelize_1.Model {
}
exports.BusStations = BusStations;
BusStations.init({
    id: {
        type: sequelize_1.DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    city_id: {
        type: sequelize_1.DataTypes.STRING(10),
        allowNull: false,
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
        allowNull: true,
    },
    open_time: {
        type: sequelize_1.DataTypes.STRING(10),
        allowNull: false,
    },
    close_time: {
        type: sequelize_1.DataTypes.STRING(10),
        allowNull: false,
    }
}, {
    sequelize: connection_db_1.default,
    tableName: 'Bus_stations',
    timestamps: false
});
exports.default = BusStations;
//# sourceMappingURL=busStations.models.js.map