"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PaymentMethods = void 0;
const sequelize_1 = require("sequelize");
const connection_db_1 = __importDefault(require("../db/connection.db"));
class PaymentMethods extends sequelize_1.Model {
}
exports.PaymentMethods = PaymentMethods;
PaymentMethods.init({
    id: {
        type: sequelize_1.DataTypes.CHAR(3),
        primaryKey: true,
    },
    name: {
        type: sequelize_1.DataTypes.STRING(10),
        allowNull: false,
    }
}, {
    sequelize: connection_db_1.default,
    tableName: 'Payment_methods',
    timestamps: false
});
exports.default = PaymentMethods;
//# sourceMappingURL=paymentMethods.models.js.map