"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
class ConnectionDB {
    static instance;
    constructor() { }
    static getInstance() {
        if (!ConnectionDB.instance) {
            ConnectionDB.instance = new sequelize_1.Sequelize(process.env.DB_NAME || '', process.env.DB_USER || '', process.env.DB_PASSWORD || '', {
                host: process.env.DB_HOST,
                dialect: "mysql",
                pool: {
                    max: 20,
                    min: 0,
                    acquire: 30000, //max time to wait for a connection
                    idle: 10000 //max time the connection can be idle
                }
            });
        }
        return ConnectionDB.instance;
    }
}
exports.default = ConnectionDB.getInstance();
//# sourceMappingURL=connection.db.js.map