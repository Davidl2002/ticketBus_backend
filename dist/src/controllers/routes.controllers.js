"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteFrequencyByID = exports.editFrequency = exports.getFrequenciesPhone = exports.getFrequencies = exports.getRoutes = exports.createFrequency = exports.createRoute = void 0;
const routes_services_1 = require("../services/routes.services");
const handleMessages_error_1 = require("../error/handleMessages.error");
const helpers_utils_1 = require("../utils/helpers.utils");
const frequencies_services_1 = require("../services/frequencies.services");
// Crear una nueva ruta
const createRoute = async (req, res) => {
    try {
        const { cooperative_id, dni } = req.userReq ?? {};
        const { departure_station_id, arrival_station_id, stopOverList, arrival_time, departure_time, default_price } = req.body;
        const routeInformation = {
            id: '',
            dni: dni || '',
            cooperative_id: cooperative_id || '',
            departure_station_id,
            arrival_station_id,
            stopOverList,
            arrival_time,
            departure_time,
            default_price
        };
        const result = await (0, routes_services_1.createRouteService)(routeInformation);
        res.status(201).json(result);
        return;
    }
    catch (error) {
        res.status(500).json({ msg: handleMessages_error_1.HandleMessages.INTERNAL_SERVER_ERROR });
        return;
    }
};
exports.createRoute = createRoute;
// Crear una nueva frecuencia
const createFrequency = async (req, res) => {
    try {
        const { cooperative_id } = req.userReq ?? {};
        const { bus_id, route_id, departure_time, arrival_time, price, status, driver_id, date } = req.body;
        const frequencyInformation = {
            cooperative_id: cooperative_id || '',
            bus_id,
            route_id,
            driver_id,
            date,
            departure_time,
            arrival_time,
            price,
            status,
        };
        const result = await (0, frequencies_services_1.createFrequencyService)(frequencyInformation);
        res.status(result.status).json(result.json);
        return;
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ msg: handleMessages_error_1.HandleMessages.INTERNAL_SERVER_ERROR });
        return;
    }
};
exports.createFrequency = createFrequency;
const getRoutes = async (req, res) => {
    try {
        const { cooperative_id } = req.userReq ?? {};
        const paginationData = (0, helpers_utils_1.getPaginationData)(req.query, req.query.pattern);
        const result = await (0, routes_services_1.getRoutesService)(cooperative_id, paginationData);
        res.status(200).json(result);
        return;
    }
    catch (error) {
        res.status(500).json({ msg: handleMessages_error_1.HandleMessages.INTERNAL_SERVER_ERROR });
        return;
    }
};
exports.getRoutes = getRoutes;
const getFrequencies = async (req, res) => {
    try {
        const { cooperative_id } = req.userReq ?? {};
        const result = await (0, frequencies_services_1.getFrequenciesService)(cooperative_id);
        res.status(200).json(result);
    }
    catch (error) {
        res.status(500).json({ msg: handleMessages_error_1.HandleMessages.INTERNAL_SERVER_ERROR });
        return;
    }
};
exports.getFrequencies = getFrequencies;
const getFrequenciesPhone = async (req, res) => {
    try {
        const { cooperative_id } = req.params;
        const result = await (0, frequencies_services_1.getFrequenciesService)(cooperative_id);
        res.status(200).json(result);
    }
    catch (error) {
        res.status(500).json({ msg: handleMessages_error_1.HandleMessages.INTERNAL_SERVER_ERROR });
        return;
    }
};
exports.getFrequenciesPhone = getFrequenciesPhone;
const editFrequency = async (req, res) => {
    try {
        const { id, bus_id, driver_id, date, departure_time, arrival_time, price, status } = req.body;
        const result = await (0, frequencies_services_1.editFrequencyService)({ id, bus_id, driver_id, date, departure_time, arrival_time, price, status });
        res.status(200).json(result);
        return;
    }
    catch (error) {
        res.status(500).json({ msg: handleMessages_error_1.HandleMessages.INTERNAL_SERVER_ERROR });
        return;
    }
};
exports.editFrequency = editFrequency;
const deleteFrequencyByID = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await (0, frequencies_services_1.deleteFrequencyByIDService)(id);
        res.status(200).json(result);
        return;
    }
    catch (error) {
        res.status(500).json({ msg: handleMessages_error_1.HandleMessages.INTERNAL_SERVER_ERROR });
        return;
    }
};
exports.deleteFrequencyByID = deleteFrequencyByID;
//# sourceMappingURL=routes.controllers.js.map