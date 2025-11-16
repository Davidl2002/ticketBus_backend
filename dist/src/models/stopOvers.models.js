"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.StopOvers = void 0;
const sequelize_1 = require("sequelize");
const connection_db_1 = __importDefault(require("../db/connection.db"));
class StopOvers extends sequelize_1.Model {
}
exports.StopOvers = StopOvers;
StopOvers.init({
    id: {
        type: sequelize_1.DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    route_id: {
        type: sequelize_1.DataTypes.STRING(20),
        allowNull: false,
    },
    station_id: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
    },
    order: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
    }
}, {
    sequelize: connection_db_1.default,
    tableName: 'Stopovers',
    timestamps: false
});
exports.default = StopOvers;
//# sourceMappingURL=stopOvers.models.js.map