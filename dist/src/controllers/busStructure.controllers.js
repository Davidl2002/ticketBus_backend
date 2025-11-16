"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getBusStructure = exports.createBusStructure = void 0;
const handleMessages_error_1 = require("../error/handleMessages.error");
const busStructure_services_1 = require("../services/busStructure.services");
const createBusStructure = async (req, res) => {
    try {
        const { name, layout, cooperative_id } = req.body;
        const result = await (0, busStructure_services_1.createBusStructureService)({ id: 0, name, layout, cooperative_id });
        res.status(result.status).json(result.json);
        return;
    }
    catch (error) {
        res.status(500).json({ msg: handleMessages_error_1.HandleMessages.INTERNAL_SERVER_ERROR });
        return;
    }
};
exports.createBusStructure = createBusStructure;
const getBusStructure = async (req, res) => {
    try {
        const { cooperative_id } = req.userReq ?? {};
        const result = await (0, busStructure_services_1.getBusStructureService)(cooperative_id);
        res.status(result.status).json(result.json);
        return;
    }
    catch (error) {
        res.status(500).json({ msg: handleMessages_error_1.HandleMessages.INTERNAL_SERVER_ERROR });
        return;
    }
};
exports.getBusStructure = getBusStructure;
//# sourceMappingURL=busStructure.controllers.js.map