"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.filterFrequencies = void 0;
const filterFrequencies_services_1 = require("../services/filterFrequencies.services");
const handleMessages_error_1 = require("../error/handleMessages.error");
const helpers_utils_1 = require("../utils/helpers.utils");
const filterFrequencies = async (req, res) => {
    try {
        const { cooperative_id, date, departure_time, arrival_time, price, trip_type, departure_city, arrival_city, page, limit } = req.body;
        const paginationData = (0, helpers_utils_1.getPaginationData)(req.query);
        const values = {
            cooperative_id: cooperative_id || '',
            date: date || null,
            departure_time: departure_time || '',
            arrival_time: arrival_time || '',
            price: price || 0,
            trip_type: trip_type,
            departure_city: departure_city || '',
            arrival_city: arrival_city || '',
        };
        const result = await (0, filterFrequencies_services_1.filterFrequenciesService)(values, paginationData);
        res.status(result.status).json(result.json);
        return;
    }
    catch (error) {
        res.status(500).json({ msg: handleMessages_error_1.HandleMessages.INTERNAL_SERVER_ERROR });
        return;
    }
};
exports.filterFrequencies = filterFrequencies;
//# sourceMappingURL=filterFrequencies.controllers.js.map