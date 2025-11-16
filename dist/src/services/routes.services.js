"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getRoutesService = exports.verifyRoute = exports.createRouteService = void 0;
const routes_models_1 = require("../models/routes.models");
const users_models_1 = require("../models/users.models");
const stopOvers_models_1 = __importDefault(require("../models/stopOvers.models"));
const handleMessages_error_1 = require("../error/handleMessages.error");
const enums_utils_1 = require("../utils/enums.utils");
const helpers_utils_1 = require("../utils/helpers.utils");
const sequelize_1 = require("sequelize");
const connection_db_1 = __importDefault(require("../db/connection.db"));
// Servicio para crear una nueva ruta
const createRouteService = async ({ dni, arrival_station_id, departure_station_id, cooperative_id, stopOverList, arrival_time, departure_time, default_price }) => {
    try {
        let routeExists;
        if (stopOverList && stopOverList.length > 0) {
            routeExists = await routes_models_1.Routes.findOne({
                include: [{
                        model: stopOvers_models_1.default,
                        attributes: ["station_id"],
                        as: "stopovers_route",
                        where: {
                            station_id: {
                                [sequelize_1.Op.in]: stopOverList.map(stop => parseInt(stop)) // Asegúrate de convertir a número si es necesario
                            }
                        }
                    }],
                where: {
                    [sequelize_1.Op.and]: [
                        { departure_station_id },
                        { arrival_station_id },
                        { cooperative_id } // Asegúrate de que cooperative_id sea parte del where
                    ]
                },
            });
        }
        else {
            routeExists = await routes_models_1.Routes.findOne({
                where: {
                    [sequelize_1.Op.and]: [
                        { departure_station_id },
                        { arrival_station_id },
                        { cooperative_id } // Asegúrate de que cooperative_id sea parte del where
                    ]
                }
            });
        }
        if (routeExists) {
            return { status: 400, json: { error: handleMessages_error_1.HandleMessages.EXISTING_ROUTE } };
        }
        const parameters = {
            dni: dni || '',
            cooperative_id: cooperative_id || '',
            departure_station_id,
            arrival_station_id
        };
        const id = await (0, exports.verifyRoute)(parameters);
        const route = await routes_models_1.Routes.create({
            id: id,
            cooperative_id: cooperative_id || '',
            departure_station_id,
            arrival_station_id,
            departure_time,
            arrival_time,
            default_price
        });
        // Si hay paradas intermedias, crear las paradas
        if (stopOverList && stopOverList.length > 0) {
            await Promise.all(stopOverList.map(async (stopOver, index) => {
                await stopOvers_models_1.default.create({
                    id: 0,
                    route_id: route.id,
                    station_id: parseInt(stopOver),
                    order: index + 1
                });
            }));
        }
        return { status: 201, json: { msg: handleMessages_error_1.HandleMessages.ROUTE_CREATED_SUCCESSFULLY } };
    }
    catch (error) {
        return (0, helpers_utils_1.handleSequelizeError)(error);
    }
};
exports.createRouteService = createRouteService;
// Función auxiliar para verificar la ruta y crear el ID único
const verifyRoute = async ({ dni, cooperative_id, departure_station_id, arrival_station_id }, transaction) => {
    try {
        const userRole = await users_models_1.Users.findOne({
            where: {
                dni,
                cooperative_id
            },
            attributes: ['role_id'],
            // transaction
        });
        if (!userRole || (userRole.role_id !== enums_utils_1.RoleEnum.administrator && userRole.role_id !== enums_utils_1.RoleEnum.clerk)) {
            throw new Error(handleMessages_error_1.HandleMessages.UNAUTHORIZED);
        }
        // Generar el ID único de la ruta basado en cooperative_id y estaciones
        const date = new Date();
        const id = `${cooperative_id?.substring(0, 3)}${departure_station_id}-${date.getHours()}${date.getMinutes()}-${arrival_station_id}`;
        return id;
    }
    catch (error) {
        return (0, helpers_utils_1.handleSequelizeError)(error);
    }
};
exports.verifyRoute = verifyRoute;
const getRoutesService = async (cooperative_id, { page, limit, pattern }) => {
    try {
        const pageIndex = Math.max(1, parseInt(page.toString())); // Asegura que page sea al menos 1
        const offset = (pageIndex - 1) * parseInt(limit.toString());
        // Asegúrate de esperar el resultado de la consulta de conteo
        const totalItems = await routes_models_1.Routes.count({ where: { cooperative_id } });
        const query = `
            SELECT 
                r.id AS id,
                departureStation.name AS departure_station_name,
                departureCity.name AS departure_city_name,
                arrivalStation.name AS arrival_station_name,
                arrivalCity.name AS arrival_city_name,
                r.departure_time AS departure_time,
                r.arrival_time AS arrival_time,
                r.default_price AS default_price,
                CONCAT(r.departure_time, '-', r.arrival_time) AS time,
                GROUP_CONCAT(stopStation.name ORDER BY stops.order SEPARATOR ', ') AS stop_station_names,
                GROUP_CONCAT(stopCity.name ORDER BY stops.order SEPARATOR ', ') AS stop_city_names
            FROM 
                Routes AS r
            INNER JOIN 
                Bus_stations AS departureStation ON r.departure_station_id = departureStation.id
            INNER JOIN 
                Cities AS departureCity ON departureStation.city_id = departureCity.id
            INNER JOIN 
                Bus_stations AS arrivalStation ON r.arrival_station_id = arrivalStation.id
            INNER JOIN 
                Cities AS arrivalCity ON arrivalStation.city_id = arrivalCity.id
            LEFT JOIN 
                Stopovers AS stops ON r.id = stops.route_id
            LEFT JOIN 
                Bus_stations AS stopStation ON stops.station_id = stopStation.id
            LEFT JOIN 
                Cities AS stopCity ON stopStation.city_id = stopCity.id
            WHERE 
                r.cooperative_id = :cooperative_id
            GROUP BY 
                r.id, departure_station_name, departure_city_name, arrival_station_name, arrival_city_name
            LIMIT :limit OFFSET :offset;
        `;
        const [listRoutes] = await connection_db_1.default.query(query, {
            replacements: { cooperative_id, limit: parseInt(limit.toString()), offset },
        });
        const totalPages = Math.ceil(totalItems / parseInt(limit.toString()));
        return {
            status: 200,
            json: {
                totalItems,
                totalPages,
                listRoutes
            }
        };
    }
    catch (error) {
        return (0, helpers_utils_1.handleSequelizeError)(error);
    }
};
exports.getRoutesService = getRoutesService;
//# sourceMappingURL=routes.services.js.map