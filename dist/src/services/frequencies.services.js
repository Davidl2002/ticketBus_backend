"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteFrequencyByIDService = exports.editFrequencyService = exports.getFrequenciesService = exports.createFrequencyService = void 0;
const sequelize_1 = require("sequelize");
const handleMessages_error_1 = require("../error/handleMessages.error");
const frequencies_models_1 = __importDefault(require("../models/frequencies.models"));
const routes_models_1 = __importDefault(require("../models/routes.models"));
const stopOvers_models_1 = __importDefault(require("../models/stopOvers.models"));
const users_models_1 = require("../models/users.models");
const enums_utils_1 = require("../utils/enums.utils");
const helpers_utils_1 = require("../utils/helpers.utils");
const uuid_1 = require("uuid");
const connection_db_1 = __importDefault(require("../db/connection.db"));
const seats_models_1 = __importDefault(require("../models/seats.models"));
const seatStatus_models_1 = require("../models/seatStatus.models");
const createFrequencyService = async ({ cooperative_id, bus_id, route_id, driver_id, date, departure_time, arrival_time, price, status }) => {
    try {
        await connection_db_1.default.transaction(async (transaction) => {
            // Verificar si la ruta existe
            const routeExists = await routes_models_1.default.findOne({ where: { id: route_id }, transaction });
            if (!routeExists) {
                return { status: 400, json: { msg: handleMessages_error_1.HandleMessages.ROUTE_NOT_FOUND } };
            }
            // Verificar si la ruta tiene paradas intermedias
            const stopOverExists = await stopOvers_models_1.default.count({ where: { route_id }, transaction }) > 0;
            // Verificar si ya existe una frecuencia en el mismo horario y fecha para esta ruta
            const frequencyExists = await frequencies_models_1.default.findOne({ where: { route_id, date, departure_time, arrival_time }, transaction });
            if (frequencyExists) {
                return { status: 400, json: { msg: handleMessages_error_1.HandleMessages.FREQUENCY_ALREADY_EXISTS } };
            }
            // Verificar que el conductor exista, sea de rol chofer y no tenga frecuencias activas en el mismo rango de tiempo
            const driver = await users_models_1.Users.findOne({ where: { dni: driver_id, role_id: enums_utils_1.RoleEnum.driver }, attributes: ['dni'], transaction });
            if (!driver) {
                return { status: 400, json: { msg: handleMessages_error_1.HandleMessages.DRIVER_NOT_FOUND } };
            }
            // Verificar superposición de horarios de frecuencias del conductor para la misma fecha
            const isOverlapping = await frequencies_models_1.default.findOne({
                where: {
                    driver_id,
                    date,
                    [sequelize_1.Op.or]: [
                        { departure_time: { [sequelize_1.Op.lt]: arrival_time }, arrival_time: { [sequelize_1.Op.gt]: departure_time } },
                        { arrival_time: { [sequelize_1.Op.gt]: calculateWorkHours(departure_time, 8) } } //8 horas para el descanso
                    ]
                },
                attributes: ["id"],
                transaction
            });
            if (isOverlapping) {
                return { status: 400, json: { msg: handleMessages_error_1.HandleMessages.DRIVER_HAS_CONFLICTING_FREQUENCY } };
            }
            // Generar el ID de la frecuencia y crear la frecuencia
            const id = (0, uuid_1.v4)();
            const newFrequency = await frequencies_models_1.default.create({
                id,
                cooperative_id: cooperative_id || '',
                bus_id,
                route_id,
                date,
                driver_id,
                departure_time,
                arrival_time,
                status, // true: activo, false: inactivo
                trip_type: stopOverExists, // true: con paradas, false: directo
                price
            }, { transaction });
            // Obtener los asientos del bus
            const seats = await seats_models_1.default.findAll({ where: { bus_id }, attributes: ['id'], transaction });
            if (seats.length === 0) {
                return { status: 400, json: { msg: handleMessages_error_1.HandleMessages.NO_SEATS_FOUND } };
            }
            // Crear los registros en SeatStatus para la nueva frecuencia
            const seatStatusEntries = seats.map((seat) => ({
                id: 0,
                seat_id: seat.id,
                frequency_id: newFrequency.id,
                status: "f", // f: free, r: reserved, s: sold
                reservation_date: null,
                client_dni: null
            }));
            // Insertar los registros en la tabla SeatStatus
            await seatStatus_models_1.SeatStatus.bulkCreate(seatStatusEntries, { transaction });
        });
        return { status: 201, json: { msg: handleMessages_error_1.HandleMessages.FREQUENCY_CREATED_SUCCESSFULLY } };
    }
    catch (error) {
        return (0, helpers_utils_1.handleSequelizeError)(error);
    }
};
exports.createFrequencyService = createFrequencyService;
const calculateWorkHours = (time, breakHours) => {
    const timeToNumber = parseInt(time);
    return timeToNumber - breakHours;
};
const getFrequenciesService = async (cooperative_id) => {
    try {
        const sqlQuery = `
    SELECT 
        fr.id,
        fr.date,
        fr.departure_time,
        fr.arrival_time,
        u.dni AS driver_dni,
        CONCAT(u.name, ' ',u.last_name) AS driver_name,
        bus.id as bus_id,
        bus.license_plate,
        bus.bus_number,
        bus.bus_structure_id,
        fr.price,
        fr.status,
        bs1.id AS departure_station_id,
        bs1.name AS departure_station_name,
        cit1.name AS departure_city_name,
        bs2.id AS arrival_station_id,
        bs2.name AS arrival_station_name,
        cit2.name AS arrival_city_name,
        GROUP_CONCAT(stopStation.id ORDER BY stops.order SEPARATOR ', ') AS stop_station_ids,
        GROUP_CONCAT(stopStation.name ORDER BY stops.order SEPARATOR ', ') AS stop_station_names,
        GROUP_CONCAT(stopCity.name ORDER BY stops.order SEPARATOR ', ') AS stop_city_names
    FROM 
        Frequencies AS fr
    INNER JOIN 
        Routes AS r ON r.id = fr.route_id
    INNER JOIN 
        Bus_stations AS bs1 ON bs1.id = r.departure_station_id
    INNER JOIN 
        Cities AS cit1 ON cit1.id = bs1.city_id
    INNER JOIN 
        Bus_stations AS bs2 ON bs2.id = r.arrival_station_id
    INNER JOIN 
        Cities AS cit2 ON cit2.id = bs2.city_id
    INNER JOIN
        Buses AS bus ON bus.id = fr.bus_id
    LEFT JOIN 
        Cooperatives AS c ON c.id = fr.cooperative_id
    LEFT JOIN 
        Users AS u ON u.dni = fr.driver_id
    LEFT JOIN 
        Stopovers AS stops ON r.id = stops.route_id
    LEFT JOIN 
        Bus_stations AS stopStation ON stops.station_id = stopStation.id
    LEFT JOIN 
        Cities AS stopCity ON stopStation.city_id = stopCity.id
    WHERE 
        fr.cooperative_id = :cooperative_id AND fr.date >= CURRENT_DATE
    GROUP BY
            fr.id, fr.date, fr.departure_time, fr.arrival_time, 
            bus.license_plate, bus.bus_number, fr.price, fr.status, 
            bs1.name, cit1.name, bs2.name, cit2.name
    `;
        const [listFrequencies] = await connection_db_1.default.query(sqlQuery, {
            replacements: { cooperative_id },
        });
        return {
            status: 200,
            json: {
                listFrequencies
            }
        };
    }
    catch (error) {
        return (0, helpers_utils_1.handleSequelizeError)(error);
    }
};
exports.getFrequenciesService = getFrequenciesService;
const editFrequencyService = async ({ id, bus_id, driver_id, date, departure_time, arrival_time, price, status }) => {
    try {
        await frequencies_models_1.default.update({
            bus_id,
            driver_id,
            date,
            departure_time,
            arrival_time,
            price,
            status
        }, {
            where: { id }
        });
        return { status: 200, json: { msg: handleMessages_error_1.HandleMessages.FREQUENCY_UPDATED_SUCCESSFULLY } };
    }
    catch (error) {
        return (0, helpers_utils_1.handleSequelizeError)(error);
    }
};
exports.editFrequencyService = editFrequencyService;
const deleteFrequencyByIDService = async (id) => {
    try {
        await frequencies_models_1.default.destroy({ where: { id } });
        return { status: 200, json: { msg: handleMessages_error_1.HandleMessages.FREQUENCY_DELETED_SUCCESSFULLY } };
    }
    catch (error) {
        return (0, helpers_utils_1.handleSequelizeError)(error);
    }
};
exports.deleteFrequencyByIDService = deleteFrequencyByIDService;
//# sourceMappingURL=frequencies.services.js.map