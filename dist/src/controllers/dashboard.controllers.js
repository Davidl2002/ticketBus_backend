"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getTotalSales = exports.getClientsAmount = exports.getSoldTicketsAmount = exports.getActiveFrequenciesAmount = void 0;
const dashboard_services_1 = require("../services/dashboard.services");
const handleMessages_error_1 = require("../error/handleMessages.error");
const getActiveFrequenciesAmount = async (req, res) => {
    try {
        const { cooperative_id } = req.userReq ?? {};
        const result = await (0, dashboard_services_1.getActiveFrequenciesAmountService)(cooperative_id);
        res.status(result.status).json(result.json);
        return;
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ msg: handleMessages_error_1.HandleMessages.INTERNAL_SERVER_ERROR });
        return;
    }
};
exports.getActiveFrequenciesAmount = getActiveFrequenciesAmount;
const getSoldTicketsAmount = async (req, res) => {
    try {
        const { cooperative_id } = req.userReq ?? {};
        const result = await (0, dashboard_services_1.getSoldTicketsAmountService)(cooperative_id);
        res.status(result.status).json(result.json);
        return;
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ msg: handleMessages_error_1.HandleMessages.INTERNAL_SERVER_ERROR });
        return;
    }
};
exports.getSoldTicketsAmount = getSoldTicketsAmount;
const getClientsAmount = async (req, res) => {
    try {
        const { cooperative_id } = req.userReq ?? {};
        const result = await (0, dashboard_services_1.getClientsAmountService)(cooperative_id);
        res.status(result.status).json(result.json);
        return;
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ msg: handleMessages_error_1.HandleMessages.INTERNAL_SERVER_ERROR });
        return;
    }
};
exports.getClientsAmount = getClientsAmount;
const getTotalSales = async (req, res) => {
    try {
        const { cooperative_id } = req.userReq ?? {};
        const result = await (0, dashboard_services_1.getTotalSalesService)(cooperative_id);
        res.status(result.status).json(result.json);
        return;
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ msg: handleMessages_error_1.HandleMessages.INTERNAL_SERVER_ERROR });
        return;
    }
};
exports.getTotalSales = getTotalSales;
//# sourceMappingURL=dashboard.controllers.js.map