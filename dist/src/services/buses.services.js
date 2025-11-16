"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteBusByIdService = exports.editBusByIdService = exports.getBusesService = exports.busRegisterService = void 0;
const sequelize_1 = require("sequelize");
const buses_models_1 = __importDefault(require("../models/buses.models"));
const handleMessages_error_1 = require("../error/handleMessages.error");
const seats_services_1 = require("./seats.services");
const busStructure_models_1 = __importDefault(require("../models/busStructure.models"));
const connection_db_1 = __importDefault(require("../db/connection.db"));
const helpers_utils_1 = require("../utils/helpers.utils");
// Servicio para registrar un bus
const busRegisterService = async (busData) => {
    try {
        await connection_db_1.default.transaction(async (transaction) => {
            const { cooperative_id, bus_number, license_plate, chassis_vin, bus_manufacturer, model, year, capacity, picture, bus_structure_id, } = busData;
            // Verificar si el bus ya existe
            const busExists = await buses_models_1.default.findOne({
                where: {
                    [sequelize_1.Op.or]: [{ license_plate }],
                },
                transaction, // Incluir la transacción
            });
            if (busExists) {
                throw new Error(handleMessages_error_1.HandleMessages.EXISTING_BUS);
            }
            // Crear el bus
            const newBus = await buses_models_1.default.create({
                id: 0,
                cooperative_id,
                bus_number,
                license_plate,
                chassis_vin,
                bus_manufacturer,
                model,
                year,
                capacity,
                picture,
                bus_structure_id,
            }, { transaction } // Incluir la transacción
            );
            // Obtener el layout del bus
            const findLayout = await busStructure_models_1.default.findOne({
                where: { id: bus_structure_id },
                attributes: ['layout'],
                transaction, // Incluir la transacción
            });
            if (!findLayout) {
                throw new Error(`Servicio de asientos error: No se pudo gestionar la creación de asientos para este bus`);
            }
            const layout = findLayout.layout;
            // Crear los asientos del bus
            const seatsService = await (0, seats_services_1.createSeatService)({ layout, license_plate }, transaction // Pasar la transacción
            );
            if (seatsService.status !== 201) {
                throw new Error(`Servicio de asientos error: No se pudo gestionar la creación de asientos para este bus`);
            }
        });
        // Si todo sale bien, devolver éxito
        return {
            status: 201,
            json: { msg: handleMessages_error_1.HandleMessages.BUS_CREATED_SUCCESSFULLY },
        };
    }
    catch (error) {
        // Manejar los errores
        return (0, helpers_utils_1.handleSequelizeError)(error);
    }
};
exports.busRegisterService = busRegisterService;
// Servicio para obtener la lista de buses
const getBusesService = async (cooperative_id) => {
    try {
        const busesList = await buses_models_1.default.findAll({
            where: { cooperative_id }
        });
        return { status: 200, json: busesList };
    }
    catch (error) {
        return (0, helpers_utils_1.handleSequelizeError)(error);
    }
};
exports.getBusesService = getBusesService;
// Servicio para editar un bus por ID
const editBusByIdService = async ({ id, cooperative_id, bus_number, license_plate, chassis_vin, bus_manufacturer, model, year, capacity, picture, bus_structure_id }) => {
    try {
        const busExists = await buses_models_1.default.findOne({
            where: {
                [sequelize_1.Op.or]: [{
                        id, license_plate
                    }],
                cooperative_id
            }
        });
        if (!busExists) {
            return { status: 400, json: { error: handleMessages_error_1.HandleMessages.BUS_NOT_FOUND } };
        }
        await buses_models_1.default.update({
            bus_number,
            license_plate,
            chassis_vin,
            bus_manufacturer,
            model,
            year,
            capacity,
            picture,
            bus_structure_id
        }, { where: { id } });
        return { status: 201, json: { msg: handleMessages_error_1.HandleMessages.BUS_UPDATED_SUCCESSFULLY } };
    }
    catch (error) {
        return (0, helpers_utils_1.handleSequelizeError)(error);
    }
};
exports.editBusByIdService = editBusByIdService;
// Servicio para eliminar un bus por ID
const deleteBusByIdService = async ({ id, license_plate, cooperative_id }, transaction) => {
    try {
        const busExists = await buses_models_1.default.findOne({
            where: {
                [sequelize_1.Op.or]: [
                    { id },
                    { license_plate }
                ],
                cooperative_id
            },
            transaction
        });
        if (!busExists) {
            return { status: 400, json: { error: handleMessages_error_1.HandleMessages.BUS_NOT_FOUND } };
        }
        await buses_models_1.default.destroy({
            where: {
                [sequelize_1.Op.or]: [
                    { id },
                    { license_plate }
                ],
                cooperative_id
            }
        });
        return { status: 201, json: { msg: handleMessages_error_1.HandleMessages.BUS_DELETED_SUCCESSFULLY } };
    }
    catch (error) {
        return (0, helpers_utils_1.handleSequelizeError)(error);
    }
};
exports.deleteBusByIdService = deleteBusByIdService;
//# sourceMappingURL=buses.services.js.map