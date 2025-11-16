"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.StationCooperative = void 0;
const sequelize_1 = require("sequelize");
const connection_db_1 = __importDefault(require("../db/connection.db"));
class StationCooperative extends sequelize_1.Model {
}
exports.StationCooperative = StationCooperative;
StationCooperative.init({
    id: {
        type: sequelize_1.DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    station_id: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
    },
    cooperative_id: {
        type: sequelize_1.DataTypes.STRING(10),
        allowNull: false,
    }
}, {
    sequelize: connection_db_1.default,
    tableName: 'Station_cooperative',
    timestamps: false
});
//# sourceMappingURL=stationCooperative.models.js.map