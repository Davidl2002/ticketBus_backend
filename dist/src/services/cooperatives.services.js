"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateCooperativeService = exports.getCoopertivesService = exports.getCooperativeByIDService = void 0;
const handleMessages_error_1 = require("../error/handleMessages.error");
const cooperatives_models_1 = __importDefault(require("../models/cooperatives.models"));
const helpers_utils_1 = require("../utils/helpers.utils");
const getCooperativeByIDService = async (cooperativeID) => {
    try {
        const cooperative = await cooperatives_models_1.default.findOne({ where: { id: cooperativeID } });
        if (!cooperative) {
            return { status: 404, json: { error: handleMessages_error_1.HandleMessages.COOPERATIVE_NOT_FOUND } };
        }
        return { status: 200, json: { cooperative } };
    }
    catch (error) {
        return (0, helpers_utils_1.handleSequelizeError)(error);
    }
};
exports.getCooperativeByIDService = getCooperativeByIDService;
const getCoopertivesService = async () => {
    try {
        const cooperatives = await cooperatives_models_1.default.findAll();
        return { status: 200, json: { cooperatives } };
    }
    catch (error) {
        return (0, helpers_utils_1.handleSequelizeError)(error);
    }
};
exports.getCoopertivesService = getCoopertivesService;
const updateCooperativeService = async (busData) => {
    try {
        await cooperatives_models_1.default.update({
            name: busData.name,
            address: busData.address,
            phone: busData.phone,
            email: busData.email,
            logo: busData.logo
        }, { where: { id: busData.id } });
    }
    catch (error) {
        return (0, helpers_utils_1.handleSequelizeError)(error);
    }
};
exports.updateCooperativeService = updateCooperativeService;
//# sourceMappingURL=cooperatives.services.js.map