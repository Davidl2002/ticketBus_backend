"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Routes = void 0;
const sequelize_1 = require("sequelize");
const connection_db_1 = __importDefault(require("../db/connection.db"));
class Routes extends sequelize_1.Model {
}
exports.Routes = Routes;
Routes.init({
    id: {
        type: sequelize_1.DataTypes.STRING(20),
        primaryKey: true,
    },
    departure_station_id: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
    },
    arrival_station_id: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
    },
    cooperative_id: {
        type: sequelize_1.DataTypes.STRING(10),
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
    default_price: {
        type: sequelize_1.DataTypes.FLOAT,
        allowNull: false,
    },
}, {
    sequelize: connection_db_1.default,
    tableName: 'Routes',
    timestamps: false
});
exports.default = Routes;
//# sourceMappingURL=routes.models.js.map