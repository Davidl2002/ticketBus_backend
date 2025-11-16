"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Tickets = void 0;
const sequelize_1 = require("sequelize");
const connection_db_1 = __importDefault(require("../db/connection.db"));
class Tickets extends sequelize_1.Model {
}
exports.Tickets = Tickets;
Tickets.init({
    id: {
        type: sequelize_1.DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    client_dni: {
        type: sequelize_1.DataTypes.STRING(10),
        allowNull: false,
    },
    frequency_id: {
        type: sequelize_1.DataTypes.STRING(10),
        allowNull: false,
    },
    seat_id: {
        type: sequelize_1.DataTypes.STRING(20),
        allowNull: false,
    },
    serial_station_id: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
    },
    departure_station: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
    },
    arrival_station: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
    },
    date: {
        type: sequelize_1.DataTypes.DATEONLY,
        allowNull: false,
    },
    ticket_code: {
        type: sequelize_1.DataTypes.TEXT,
        allowNull: false,
    },
    price: {
        type: sequelize_1.DataTypes.DECIMAL(10, 2),
        allowNull: false,
    },
    data: {
        type: sequelize_1.DataTypes.TEXT,
        allowNull: true,
    },
}, {
    sequelize: connection_db_1.default,
    tableName: 'Tickets',
});
exports.default = Tickets;
//# sourceMappingURL=tickets.models.js.map