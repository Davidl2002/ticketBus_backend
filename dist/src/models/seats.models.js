"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Seats = void 0;
const sequelize_1 = require("sequelize");
const connection_db_1 = __importDefault(require("../db/connection.db"));
class Seats extends sequelize_1.Model {
}
exports.Seats = Seats;
Seats.init({
    id: {
        type: sequelize_1.DataTypes.STRING(20), //seria mejor usar 36 por el uuid Unico
        primaryKey: true,
    },
    bus_id: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
    },
    base_seat: {
        type: sequelize_1.DataTypes.STRING(20),
        allowNull: false,
    },
    type_seat_id: {
        type: sequelize_1.DataTypes.STRING(5),
        allowNull: false,
    }
}, {
    sequelize: connection_db_1.default,
    tableName: 'Seats',
    timestamps: false
});
exports.default = Seats;
//# sourceMappingURL=seats.models.js.map