"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAllStationCooperative = exports.getStationCooperative = exports.linkCooperativeStation = void 0;
const stationCooperative_services_1 = require("../services/stationCooperative.services");
const helpers_utils_1 = require("../utils/helpers.utils");
const handleMessages_error_1 = require("../error/handleMessages.error");
const linkCooperativeStation = async (req, res) => {
    try {
        const { cooperative_id } = req.userReq ?? {};
        //Cuando envio el valor como ruta/:id debo tomar el valor como req.params cunado envio como ?page=1 uso req.query
        const id = req.params.id;
        const values = {
            id: 0,
            cooperative_id: cooperative_id || "",
            station_id: parseInt(id)
        };
        const result = await (0, stationCooperative_services_1.linkCooperativeStationService)(values);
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
exports.linkCooperativeStation = linkCooperativeStation;
const getStationCooperative = async (req, res) => {
    try {
        // const cooperative_id=req.params.cooperative_id;
        const { cooperative_id } = req.userReq ?? {};
        const paginationData = (0, helpers_utils_1.getPaginationData)(req.query);
        const result = await (0, stationCooperative_services_1.getStationCooperativeService)(cooperative_id, paginationData);
        res.status(201).json(result);
        return;
    }
    catch (error) {
        res.status(500).json({ msg: handleMessages_error_1.HandleMessages.INTERNAL_SERVER_ERROR });
        return;
    }
};
exports.getStationCooperative = getStationCooperative;
const getAllStationCooperative = async (req, res) => {
    try {
        const { cooperative_id } = req.userReq ?? {};
        const result = await (0, stationCooperative_services_1.getAllStationCooperativeService)(cooperative_id);
        res.status(201).json(result);
        return;
    }
    catch (error) {
        res.status(500).json({ msg: handleMessages_error_1.HandleMessages.INTERNAL_SERVER_ERROR });
        return;
    }
};
exports.getAllStationCooperative = getAllStationCooperative;
//# sourceMappingURL=stationCooperative.controllers.js.map