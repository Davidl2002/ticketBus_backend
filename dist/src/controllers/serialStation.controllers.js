"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getSerialNumberByStationAndDNI = exports.getSerialNumbers = exports.creatSellerSerialNumber = void 0;
const serialStation_services_1 = require("../services/serialStation.services");
const helpers_utils_1 = require("../utils/helpers.utils");
const handleMessages_error_1 = require("../error/handleMessages.error");
const creatSellerSerialNumber = async (req, res) => {
    try {
        const { cooperative_id } = req.userReq ?? {};
        const { station_id, serial_number, user_id, status } = req.body;
        const values = {
            id: 0,
            cooperative_id: cooperative_id || "",
            station_id,
            serial_number,
            user_id,
            status
        };
        const result = await (0, serialStation_services_1.createSellerSerialNumberService)(values);
        if (result.status !== 201) {
            res.status(result.status).json(result.json);
            return;
        }
        ;
        res.status(result.status).json(result.json);
        return;
    }
    catch (error) {
        res.status(500).json({ msg: handleMessages_error_1.HandleMessages.INTERNAL_SERVER_ERROR });
        return;
    }
};
exports.creatSellerSerialNumber = creatSellerSerialNumber;
const getSerialNumbers = async (req, res) => {
    try {
        const { cooperative_id } = req.userReq ?? {};
        const paginationData = await (0, helpers_utils_1.getPaginationData)(req.query);
        const result = await (0, serialStation_services_1.getSerialNumbersService)(cooperative_id, paginationData);
        res.status(201).json(result);
        return;
    }
    catch (error) {
        res.status(500).json({ msg: handleMessages_error_1.HandleMessages.INTERNAL_SERVER_ERROR });
        return;
    }
};
exports.getSerialNumbers = getSerialNumbers;
const getSerialNumberByStationAndDNI = async (req, res) => {
    try {
        const { cooperative_id, dni } = req.userReq ?? {};
        const result = await (0, serialStation_services_1.getSerialNumberByStationAndDNIService)(cooperative_id, dni);
        res.status(201).json(result);
        return;
    }
    catch (error) {
        res.status(500).json({ msg: handleMessages_error_1.HandleMessages.INTERNAL_SERVER_ERROR });
        return;
    }
};
exports.getSerialNumberByStationAndDNI = getSerialNumberByStationAndDNI;
//# sourceMappingURL=serialStation.controllers.js.map