"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getTypeSeatsService = exports.createTypeSeatService = void 0;
const uuid_1 = require("uuid");
const typeSeats_models_1 = __importDefault(require("../models/typeSeats.models"));
const handleMessages_error_1 = require("../error/handleMessages.error");
const helpers_utils_1 = require("../utils/helpers.utils");
const createTypeSeatService = async ({ cooperative_id, name, description, additional_cost, special_caracter }) => {
    try {
        const id = (0, uuid_1.v4)();
        const typeSeatExist = await typeSeats_models_1.default.count({
            where: { id }
        });
        if (typeSeatExist !== 0) {
            return { status: 400, json: { error: handleMessages_error_1.HandleMessages.EXISTING_TYPE_SEAT } };
        }
        await typeSeats_models_1.default.create({
            id,
            cooperative_id,
            name,
            description,
            additional_cost,
            special_caracter
        });
        return { status: 201, json: { msg: handleMessages_error_1.HandleMessages.TYPE_SEAT_CREATED_SUCCESSFULLY } };
    }
    catch (error) {
        return (0, helpers_utils_1.handleSequelizeError)(error);
    }
};
exports.createTypeSeatService = createTypeSeatService;
//No requiero de paginacion
const getTypeSeatsService = async (cooperative_id, transaction) => {
    try {
        const typeSeatsList = await typeSeats_models_1.default.findAll({
            where: { cooperative_id },
            transaction,
            raw: true
        });
        return { status: 200, json: typeSeatsList };
    }
    catch (error) {
        return (0, helpers_utils_1.handleSequelizeError)(error);
    }
};
exports.getTypeSeatsService = getTypeSeatsService;
//# sourceMappingURL=typeSeats.services.js.map