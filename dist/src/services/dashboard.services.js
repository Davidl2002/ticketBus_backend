"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getTotalSalesService = exports.getClientsAmountService = exports.getSoldTicketsAmountService = exports.getActiveFrequenciesAmountService = void 0;
const connection_db_1 = __importDefault(require("../db/connection.db"));
const frequencies_models_1 = __importDefault(require("../models/frequencies.models"));
const payments_models_1 = __importDefault(require("../models/payments.models"));
const helpers_utils_1 = require("../utils/helpers.utils");
const sequelize_1 = require("sequelize");
const getActiveFrequenciesAmountService = async (cooperative_id) => {
    try {
        const quantity = await frequencies_models_1.default.count({
            where: {
                cooperative_id,
            }
        });
        return {
            status: 200,
            json: {
                quantity
            }
        };
    }
    catch (error) {
        return (0, helpers_utils_1.handleSequelizeError)(error);
    }
};
exports.getActiveFrequenciesAmountService = getActiveFrequenciesAmountService;
const getSoldTicketsAmountService = async (cooperative_id) => {
    try {
        const quantity = await payments_models_1.default.count({
            where: {
                cooperative_id,
            }
        });
        return {
            status: 200,
            json: {
                quantity
            }
        };
    }
    catch (error) {
        return (0, helpers_utils_1.handleSequelizeError)(error);
    }
};
exports.getSoldTicketsAmountService = getSoldTicketsAmountService;
const getClientsAmountService = async (cooperative_id) => {
    try {
        const quantity = await payments_models_1.default.count({
            where: {
                cooperative_id,
            }
        });
        return {
            status: 200,
            json: {
                quantity
            }
        };
    }
    catch (error) {
        return (0, helpers_utils_1.handleSequelizeError)(error);
    }
};
exports.getClientsAmountService = getClientsAmountService;
const getTotalSalesService = async (cooperative_id) => {
    try {
        const sqlQuery = `
            SELECT sum(t.price) as total_sales
            FROM Tickets as t
            INNER JOIN Payments as p ON p.cooperative_id = :cooperative_id
            where t.id = p.ticket_id;
        `;
        const totalSales = await connection_db_1.default.query(sqlQuery, {
            replacements: { cooperative_id },
            type: sequelize_1.QueryTypes.SELECT
        });
        const totalSalesValue = totalSales[0]?.total_sales || 0;
        return {
            status: 200,
            json: {
                sales: totalSalesValue
            }
        };
    }
    catch (error) {
        return (0, helpers_utils_1.handleSequelizeError)(error);
    }
};
exports.getTotalSalesService = getTotalSalesService;
//# sourceMappingURL=dashboard.services.js.map