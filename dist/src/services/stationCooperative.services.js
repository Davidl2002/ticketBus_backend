"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAllStationCooperativeService = exports.getStationCooperativeService = exports.linkCooperativeStationService = void 0;
const handleMessages_error_1 = require("../error/handleMessages.error");
const busStations_models_1 = __importDefault(require("../models/busStations.models"));
const cities_models_1 = __importDefault(require("../models/cities.models"));
const stationCooperative_models_1 = require("../models/stationCooperative.models");
const helpers_utils_1 = require("../utils/helpers.utils");
const linkCooperativeStationService = async ({ cooperative_id, station_id }) => {
    try {
        const busStationExist = await busStations_models_1.default.count({
            where: { id: station_id }
        });
        if (busStationExist === 0) {
            return { status: 400, json: { message: `Existe un problema con la estación. ${handleMessages_error_1.HandleMessages.STATION_NOT_FOUND}` } };
        }
        const cooperativeStationExist = await stationCooperative_models_1.StationCooperative.count({
            where: { cooperative_id, station_id }
        });
        if (cooperativeStationExist) {
            return { status: 400, json: { message: handleMessages_error_1.HandleMessages.COOP_STATION_EXIST } };
        }
        await stationCooperative_models_1.StationCooperative.create({
            id: 0,
            cooperative_id,
            station_id
        });
        return { status: 201, json: { message: handleMessages_error_1.HandleMessages.COOP_LINK_SUCCESFULLY } };
    }
    catch (error) {
        return (0, helpers_utils_1.handleSequelizeError)(error);
    }
};
exports.linkCooperativeStationService = linkCooperativeStationService;
const getStationCooperativeService = async (cooperative_id, { page, limit }) => {
    try {
        const pageIndex = Math.max(1, parseInt(page.toString())); // Asegura que page sea al menos 1
        const offset = (pageIndex - 1) * parseInt(limit.toString());
        const { rows: linkedCooperativesList, count: totalItems } = await busStations_models_1.default.findAndCountAll({
            attributes: ['id', 'name'],
            include: [
                {
                    model: stationCooperative_models_1.StationCooperative,
                    attributes: [],
                    where: { cooperative_id },
                    required: true
                },
                {
                    model: cities_models_1.default,
                    as: 'city_bus_station',
                    attributes: ['id', 'name'],
                    required: true
                }
            ],
            limit: parseInt(limit.toString()),
            offset
        });
        const totalPages = Math.ceil(totalItems / parseInt(limit.toString()));
        return {
            status: 200,
            json: {
                totalItems,
                totalPages,
                currentPage: parseInt(page.toString()),
                list: linkedCooperativesList
            }
        };
    }
    catch (error) {
        return (0, helpers_utils_1.handleSequelizeError)(error);
    }
};
exports.getStationCooperativeService = getStationCooperativeService;
const getAllStationCooperativeService = async (cooperative_id) => {
    try {
        const linkedCooperativesList = await busStations_models_1.default.findAll({
            attributes: ['id', 'name'],
            include: [
                {
                    model: stationCooperative_models_1.StationCooperative,
                    attributes: [],
                    where: { cooperative_id },
                    required: true
                },
                {
                    model: cities_models_1.default,
                    as: 'city_bus_station',
                    attributes: ['id', 'name'],
                    required: true
                }
            ],
        });
        return {
            status: 200,
            json: {
                stations: linkedCooperativesList
            }
        };
    }
    catch (error) {
        return (0, helpers_utils_1.handleSequelizeError)(error);
    }
};
exports.getAllStationCooperativeService = getAllStationCooperativeService;
//# sourceMappingURL=stationCooperative.services.js.map