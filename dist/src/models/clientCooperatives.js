"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ClientCooperatives = void 0;
const sequelize_1 = require("sequelize");
const connection_db_1 = __importDefault(require("../db/connection.db"));
class ClientCooperatives extends sequelize_1.Model {
}
exports.ClientCooperatives = ClientCooperatives;
ClientCooperatives.init({
    id: {
        type: sequelize_1.DataTypes.STRING(30),
        primaryKey: true,
    },
    cooperative_id: {
        type: sequelize_1.DataTypes.STRING(10),
        allowNull: false,
    },
    client_dni: {
        type: sequelize_1.DataTypes.STRING(10),
        allowNull: false,
    }
}, {
    sequelize: connection_db_1.default,
    tableName: 'Clients_cooperatives',
});
exports.default = ClientCooperatives;
//# sourceMappingURL=clientCooperatives.js.map