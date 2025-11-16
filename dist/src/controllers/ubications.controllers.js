"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getBusStation = exports.searchCitiesByFilter = exports.getCities = void 0;
const ubications_services_1 = require("../services/ubications.services");
const handleMessages_error_1 = require("../error/handleMessages.error");
const helpers_utils_1 = require("../utils/helpers.utils");
const getCities = async (req, res) => {
    try {
        const paginationData = (0, helpers_utils_1.getPaginationData)(req.query);
        // Llamar al servicio para obtener la lista de ciudades
        const result = await (0, ubications_services_1.getCitiesService)(paginationData);
        res.status(201).json(result);
        return;
    }
    catch (error) {
        console.error(error);
        res.status(500).json({
            msg: handleMessages_error_1.HandleMessages.INTERNAL_SERVER_ERROR
        });
        return;
    }
};
exports.getCities = getCities;
const searchCitiesByFilter = async (req, res) => {
    try {
        const paginationData = (0, helpers_utils_1.getPaginationData)(req.query, req.query.pattern);
        // Llamar al servicio para buscar las ciudades por filtro
        const result = await (0, ubications_services_1.searchCitiesByFilterService)(paginationData);
        res.status(201).json(result);
        return;
    }
    catch (error) {
        console.error(error);
        res.status(500).json({
            msg: handleMessages_error_1.HandleMessages.INTERNAL_SERVER_ERROR
        });
        return;
    }
};
exports.searchCitiesByFilter = searchCitiesByFilter;
const getBusStation = async (req, res) => {
    try {
        const result = await (0, ubications_services_1.getBusStationService)();
        if (result.status !== 200) {
            res.status(result.status).json(result.json);
            return;
        }
        const busStations = result.json;
        if (busStations.length === 0) {
            res.status(404).json({ msg: handleMessages_error_1.HandleMessages.BUS_STATION_EMPTY });
            return;
        }
        res.status(200).json(result);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ msg: handleMessages_error_1.HandleMessages.INTERNAL_SERVER_ERROR });
        return;
    }
};
exports.getBusStation = getBusStation;
//# sourceMappingURL=ubications.controllers.js.map