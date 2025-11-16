"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getEmployeeWithMostSalesServices = exports.getCompletedSalesServices = exports.getSalesAmountServices = void 0;
const sequelize_1 = require("sequelize");
const tickets_models_1 = __importDefault(require("../models/tickets.models"));
const helpers_utils_1 = require("../utils/helpers.utils");
const payments_models_1 = __importDefault(require("../models/payments.models"));
//Usar alias.
const getSalesAmountServices = async (cooperative_id) => {
    try {
        const paymentsData = await payments_models_1.default.findAll({
            include: [
                {
                    model: tickets_models_1.default,
                    as: 'ticket_payment',
                    attributes: ['price'],
                    required: true,
                }
            ],
            where: { cooperative_id },
            attributes: [[sequelize_1.Sequelize.fn('sum', sequelize_1.Sequelize.col('ticket_payment.price')), 'total_sales']],
        });
        return paymentsData;
    }
    catch (error) {
        return (0, helpers_utils_1.handleSequelizeError)(error);
    }
};
exports.getSalesAmountServices = getSalesAmountServices;
const getCompletedSalesServices = async () => {
};
exports.getCompletedSalesServices = getCompletedSalesServices;
const getEmployeeWithMostSalesServices = async () => {
};
exports.getEmployeeWithMostSalesServices = getEmployeeWithMostSalesServices;
//# sourceMappingURL=reports.services.js.map