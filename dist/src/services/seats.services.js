"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createSeatService = void 0;
const handleMessages_error_1 = require("../error/handleMessages.error");
const buses_models_1 = __importDefault(require("../models/buses.models"));
const seats_models_1 = __importDefault(require("../models/seats.models"));
const typeSeats_services_1 = require("./typeSeats.services");
const helpers_utils_1 = require("../utils/helpers.utils");
// Servicio para crear un nuevo asiento
const createSeatService = async ({ layout, license_plate }, transaction) => {
    try {
        // Parsear el layout de los asientos
        const parsedSeatsLayout = JSON.parse(layout);
        // Función para obtener los IDs de los asientos del layout
        const getIDsByKey = (jsonParsed) => {
            return Object.values(jsonParsed).reduce((accumulator, currentArray) => {
                const ids = currentArray
                    .filter(seat => seat.type === 'seat') // Filtrar solo los que tienen type 'seat'
                    .map(seat => seat.id); // Extraer los 'id' de los que quedan
                return accumulator.concat(ids);
            }, []);
        };
        const idsList = getIDsByKey(parsedSeatsLayout);
        // Buscar el bus basado en la placa
        const bus = await buses_models_1.default.findOne({ where: { license_plate }, transaction });
        if (bus === null) {
            throw new Error(handleMessages_error_1.HandleMessages.BUS_NOT_FOUND);
        }
        // Obtener los tipos de asientos disponibles
        const typeSeatsResponse = await (0, typeSeats_services_1.getTypeSeatsService)(bus.cooperative_id, transaction);
        // Verificar si la respuesta fue exitosa y contiene datos
        if (typeSeatsResponse.status !== 200) {
            const errorData = typeSeatsResponse.json;
            throw new Error(errorData.error);
        }
        const typeSeatsQuery = typeSeatsResponse.json;
        const listTypeSeats = {};
        typeSeatsQuery.forEach((e) => {
            listTypeSeats[e.special_caracter] = e.id;
        });
        // Preparar los asientos para insertar
        const bulkSeats = idsList.map((seat) => {
            const parts = seat.split('-');
            const typeSeatCaracter = parts[1];
            const typeSeatId = listTypeSeats[typeSeatCaracter];
            return {
                id: `${license_plate}-${seat}`,
                bus_id: bus.id,
                type_seat_id: typeSeatId,
                base_seat: seat,
            };
        });
        // Insertar los asientos en la base de datos
        await seats_models_1.default.bulkCreate(bulkSeats, { transaction });
        return { status: 201, json: { message: `${handleMessages_error_1.HandleMessages.SEAT_CREATED_SUCCESSFULLY} del bus ${license_plate}` } };
    }
    catch (error) {
        // Manejar el error usando handleSequelizeError si es un error de Sequelize
        if (transaction) {
            await transaction.rollback();
        }
        // Lanzar el error para que sea manejado por el controlador o la función superior
        throw (0, helpers_utils_1.handleSequelizeError)(error);
    }
};
exports.createSeatService = createSeatService;
//# sourceMappingURL=seats.services.js.map