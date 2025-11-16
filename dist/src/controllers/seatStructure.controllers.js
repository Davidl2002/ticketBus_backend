"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getSeatsStructure = void 0;
const seatsStructure_services_1 = require("../services/seatsStructure.services");
const getSeatsStructure = async (req, res) => {
    try {
        const { cooperative_id } = req.userReq ?? {};
        const { bus_id, frequency_id, bus_structure_id } = req.body;
        const seatStatusData = {
            cooperative_id: cooperative_id || '',
            bus_id,
            frequency_id,
            bus_structure_id
        };
        const result = await (0, seatsStructure_services_1.getSeatsStructureService)(seatStatusData);
        res.status(200).json(result);
        return;
    }
    catch (error) {
        res.status(500).json({ msg: 'Error al obtener los datos de getSeatsStructure' });
        return;
    }
};
exports.getSeatsStructure = getSeatsStructure;
//# sourceMappingURL=seatStructure.controllers.js.map