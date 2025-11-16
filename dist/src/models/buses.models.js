"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Buses = void 0;
const sequelize_1 = require("sequelize");
const connection_db_1 = __importDefault(require("../db/connection.db"));
class Buses extends sequelize_1.Model {
}
exports.Buses = Buses;
// Inicializar el modelo usando `init()`
Buses.init({
    id: {
        type: sequelize_1.DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    cooperative_id: {
        type: sequelize_1.DataTypes.STRING(10),
        allowNull: false,
    },
    bus_number: {
        type: sequelize_1.DataTypes.STRING(10),
        allowNull: false,
    },
    license_plate: {
        type: sequelize_1.DataTypes.STRING(8),
        allowNull: false,
    },
    chassis_vin: {
        type: sequelize_1.DataTypes.STRING(17),
        allowNull: false,
    },
    bus_manufacturer: {
        type: sequelize_1.DataTypes.STRING(50),
        allowNull: false,
    },
    model: {
        type: sequelize_1.DataTypes.STRING(20),
        allowNull: false,
    },
    year: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
    },
    capacity: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
    },
    picture: {
        type: sequelize_1.DataTypes.TEXT,
        allowNull: true,
    },
    bus_structure_id: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: true,
    }
}, {
    sequelize: connection_db_1.default, // Conexión a la base de datos
    tableName: 'Buses', // Nombre de la tabla en la base de datos
    timestamps: false // Deshabilitar timestamps si no son necesarios
});
exports.default = Buses;
//# sourceMappingURL=buses.models.js.map