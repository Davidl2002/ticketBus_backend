"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createBusStructureService = exports.getBusStructureBYIDService = exports.getBusStructureService = void 0;
const sequelize_1 = require("sequelize");
const handleMessages_error_1 = require("../error/handleMessages.error");
const busStructure_models_1 = __importDefault(require("../models/busStructure.models"));
const helpers_utils_1 = require("../utils/helpers.utils");
const getBusStructureService = async (cooperative_id) => {
    try {
        const busStructures = await busStructure_models_1.default.findAll({ where: { cooperative_id }, raw: true });
        return { status: 200, json: busStructures };
    }
    catch (error) {
        // Usar la función genérica para manejar errores de Sequelize
        return (0, helpers_utils_1.handleSequelizeError)(error);
    }
};
exports.getBusStructureService = getBusStructureService;
const getBusStructureBYIDService = async (busStructureId) => {
    try {
        const busStructure = await busStructure_models_1.default.findOne({ where: { id: busStructureId }, raw: true });
        return busStructure;
    }
    catch (error) {
        // Usar la función genérica para manejar errores de Sequelize
        return (0, helpers_utils_1.handleSequelizeError)(error);
    }
};
exports.getBusStructureBYIDService = getBusStructureBYIDService;
const createBusStructureService = async ({ name, layout, cooperative_id }) => {
    try {
        const busStructureExists = await busStructure_models_1.default.findOne({
            where: {
                [sequelize_1.Op.and]: [
                    { cooperative_id },
                    { name }
                ]
            }
        });
        if (busStructureExists) {
            return { status: 400, json: { msg: handleMessages_error_1.HandleMessages.BUS_STRUCTURE_ALREADY_EXISTS } };
        }
        await busStructure_models_1.default.create({
            id: 0,
            name,
            layout: JSON.stringify(layout),
            cooperative_id
        });
        return { status: 200, json: { msg: handleMessages_error_1.HandleMessages.BUS_STRUCTURE_SUCCESSFULLY_CREATED } };
    }
    catch (error) {
        return (0, helpers_utils_1.handleSequelizeError)(error);
    }
};
exports.createBusStructureService = createBusStructureService;
//# sourceMappingURL=busStructure.services.js.map