"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.paymentService = void 0;
const helpers_utils_1 = require("../utils/helpers.utils");
const payments_models_1 = __importDefault(require("../models/payments.models"));
const paymentService = async (payment, transaction) => {
    try {
        // Si `payment` es un arreglo, usa `bulkCreate` para crear múltiples pagos
        if (Array.isArray(payment)) {
            const paymentRecords = payment.map((paymentItem) => ({
                id: 0,
                ticket_id: paymentItem.ticket_id,
                payment_method: paymentItem.payment_method,
                payment_date: new Date(),
                voucher: `Voucher-${paymentItem.ticket_id}, Pago-${paymentItem.amount}`,
                status: 'completed',
                cooperative_id: paymentItem.cooperative_id,
            }));
            return await payments_models_1.default.bulkCreate(paymentRecords, { transaction });
        }
        // Si `payment` es un objeto único, usa `create` para crear un solo pago
        const { amount, payment_method, ticket_id, cooperative_id } = payment;
        if (!amount || !payment_method || !ticket_id || !cooperative_id) {
            throw new Error('Missing required payment fields');
        }
        return await payments_models_1.default.create({
            id: 0,
            ticket_id,
            payment_method,
            payment_date: new Date(),
            voucher: `Voucher-${ticket_id}, Pago-${amount}`,
            status: 'completed',
            cooperative_id,
        }, { transaction });
    }
    catch (error) {
        // Manejar el error usando handleSequelizeError si es un error de Sequelize
        if (transaction) {
            await transaction.rollback();
        }
        throw (0, helpers_utils_1.handleSequelizeError)(error);
    }
};
exports.paymentService = paymentService;
//# sourceMappingURL=payment.services.js.map