"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getBusStationService = exports.searchCitiesByFilterService = exports.getCitiesService = void 0;
const sequelize_1 = require("sequelize");
const cities_models_1 = __importDefault(require("../models/cities.models"));
const busStations_models_1 = __importDefault(require("../models/busStations.models"));
const helpers_utils_1 = require("../utils/helpers.utils");
// Servicio para obtener las ciudades con paginación
const getCitiesService = async ({ page, limit }) => {
    try {
        const pageIndex = Math.max(1, parseInt(page.toString())); // Asegura que page sea al menos 1
        const offset = (pageIndex - 1) * parseInt(limit.toString());
        const { rows: citiesList, count: totalItems } = await cities_models_1.default.findAndCountAll({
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
                list: citiesList
            }
        };
    }
    catch (error) {
        return (0, helpers_utils_1.handleSequelizeError)(error);
    }
};
exports.getCitiesService = getCitiesService;
// Servicio para buscar ciudades por filtro
const searchCitiesByFilterService = async ({ page, limit, pattern }) => {
    try {
        const pageIndex = Math.max(1, parseInt(page.toString())); // Asegura que page sea al menos 1
        const offset = (pageIndex - 1) * parseInt(limit.toString());
        const { rows: citiesList, count: totalItems } = await cities_models_1.default.findAndCountAll({
            where: {
                name: {
                    [sequelize_1.Op.like]: `%${pattern}%`
                }
            },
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
                list: citiesList
            }
        };
    }
    catch (error) {
        return (0, helpers_utils_1.handleSequelizeError)(error);
    }
};
exports.searchCitiesByFilterService = searchCitiesByFilterService;
const getBusStationService = async () => {
    try {
        const busStation = await busStations_models_1.default.findAll({
            attributes: ['id', 'name'],
            include: [{
                    model: cities_models_1.default,
                    as: 'city_bus_station',
                    attributes: ['id', 'name'],
                    required: true
                }]
        });
        return { status: 200, json: busStation };
    }
    catch (error) {
        return (0, helpers_utils_1.handleSequelizeError)(error);
    }
};
exports.getBusStationService = getBusStationService;
//# sourceMappingURL=ubications.services.js.map