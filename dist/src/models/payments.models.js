"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Payments = void 0;
const sequelize_1 = require("sequelize");
const connection_db_1 = __importDefault(require("../db/connection.db"));
class Payments extends sequelize_1.Model {
}
exports.Payments = Payments;
Payments.init({
    id: {
        type: sequelize_1.DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    ticket_id: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
    },
    payment_method: {
        type: sequelize_1.DataTypes.CHAR(3),
        allowNull: false,
    },
    payment_date: {
        type: sequelize_1.DataTypes.DATEONLY,
        allowNull: false,
    },
    voucher: {
        type: sequelize_1.DataTypes.TEXT,
        allowNull: false,
    },
    status: {
        type: sequelize_1.DataTypes.ENUM('pending', 'canceled', 'completed'),
        allowNull: false,
    },
    cooperative_id: {
        type: sequelize_1.DataTypes.STRING(10),
        allowNull: false,
    }
}, {
    sequelize: connection_db_1.default,
    tableName: 'Payments',
    timestamps: false
});
exports.default = Payments;
//# sourceMappingURL=payments.models.js.map