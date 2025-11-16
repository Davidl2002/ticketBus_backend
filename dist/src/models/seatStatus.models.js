"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SeatStatus = void 0;
const sequelize_1 = require("sequelize");
const connection_db_1 = __importDefault(require("../db/connection.db"));
class SeatStatus extends sequelize_1.Model {
}
exports.SeatStatus = SeatStatus;
SeatStatus.init({
    id: {
        type: sequelize_1.DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    seat_id: {
        type: sequelize_1.DataTypes.STRING(20),
        allowNull: false,
    },
    frequency_id: {
        type: sequelize_1.DataTypes.STRING(10),
        allowNull: false,
    },
    status: {
        type: sequelize_1.DataTypes.STRING(3),
        allowNull: false,
    },
    reservation_date: {
        type: sequelize_1.DataTypes.DATE,
        allowNull: true,
    },
    client_dni: {
        type: sequelize_1.DataTypes.STRING(10),
        allowNull: true,
    },
}, {
    sequelize: connection_db_1.default,
    tableName: 'Seat_status',
    timestamps: false
});
//# sourceMappingURL=seatStatus.models.js.map