"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getSerialNumberByStationAndDNIService = exports.getSerialNumbersService = exports.createSellerSerialNumberService = void 0;
const sequelize_1 = require("sequelize");
const handleMessages_error_1 = require("../error/handleMessages.error");
const busStations_models_1 = __importDefault(require("../models/busStations.models"));
const serialStation_model_1 = require("../models/serialStation.model");
const users_models_1 = require("../models/users.models");
const helpers_utils_1 = require("../utils/helpers.utils");
const cooperatives_models_1 = __importDefault(require("../models/cooperatives.models"));
const createSellerSerialNumberService = async ({ cooperative_id, station_id, serial_number, user_id, status }) => {
    try {
        const serialNumberExist = await serialStation_model_1.SerialStation.count({
            where: {
                [sequelize_1.Op.or]: [
                    { serial_number },
                    { user_id }
                ]
            }
        });
        if (serialNumberExist !== 0) {
            return { status: 400, json: { error: handleMessages_error_1.HandleMessages.EXISTING_SERIAL_NUMBER_OR_USER_ID } };
        }
        await serialStation_model_1.SerialStation.create({
            id: 0,
            cooperative_id,
            user_id,
            serial_number,
            station_id,
            status,
        });
        return { status: 201, json: { msg: handleMessages_error_1.HandleMessages.SERIAL_NUMBER_CREATED_SUCCESSFULLY } };
    }
    catch (error) {
        return (0, helpers_utils_1.handleSequelizeError)(error);
    }
};
exports.createSellerSerialNumberService = createSellerSerialNumberService;
const getSerialNumbersService = async (cooperative_id, { page, limit }) => {
    try {
        const pageIndex = Math.max(1, parseInt(page.toString())); // Asegura que page sea al menos 1
        const offset = (pageIndex - 1) * parseInt(limit.toString());
        const { rows: serialList, count: totalItems } = await serialStation_model_1.SerialStation.findAndCountAll({
            attributes: ['serial_number'],
            include: [
                {
                    model: busStations_models_1.default,
                    attributes: ['id', 'name'],
                    required: true
                },
                {
                    model: users_models_1.Users,
                    attributes: ['dni', 'name', 'last_name'],
                    required: true
                }
            ],
            where: { cooperative_id },
            limit: parseInt(limit.toString()),
            offset: offset
        });
        const totalPages = Math.ceil(totalItems / parseInt(limit.toString()));
        return {
            status: 200,
            json: {
                totalItems,
                totalPages,
                currentPage: parseInt(page.toString()),
                list: serialList
            }
        };
    }
    catch (error) {
        return (0, helpers_utils_1.handleSequelizeError)(error);
    }
};
exports.getSerialNumbersService = getSerialNumbersService;
const getSerialNumberByStationAndDNIService = async (cooperative_id, dni) => {
    try {
        const serialNumber = await serialStation_model_1.SerialStation.findOne({
            where: {
                [sequelize_1.Op.and]: [{ cooperative_id }, { user_id: dni }],
            },
            attributes: ['serial_number', 'id']
        });
        const actualTicket = await cooperatives_models_1.default.findOne({
            where: { id: cooperative_id },
            attributes: ['ticket_counter']
        });
        return { status: 200, json: { id: serialNumber?.id, serialNumber: serialNumber?.serial_number, actualTicket: actualTicket?.ticket_counter } };
    }
    catch (error) {
        return (0, helpers_utils_1.handleSequelizeError)(error);
    }
};
exports.getSerialNumberByStationAndDNIService = getSerialNumberByStationAndDNIService;
//# sourceMappingURL=serialStation.services.js.map