"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getSeatsStructureService = void 0;
const seatStatus_models_1 = require("../models/seatStatus.models");
const helpers_utils_1 = require("../utils/helpers.utils");
const busStructure_services_1 = require("./busStructure.services");
const typeSeats_services_1 = require("./typeSeats.services");
const getSeatsStructureService = async ({ cooperative_id, bus_id, frequency_id, bus_structure_id, }) => {
    try {
        // Obtener la estructura del autobús
        const busStructureData = await (0, busStructure_services_1.getBusStructureBYIDService)(bus_structure_id);
        if (!busStructureData) {
            return { status: 404, json: { msg: 'Estructura de autobús no encontrada' } };
        }
        // Obtener los asientos de la frecuencia
        const frequencySeats = await seatStatus_models_1.SeatStatus.findAll({
            where: { frequency_id },
            raw: true,
        });
        if (!frequencySeats.length) {
            return { status: 404, json: { msg: 'No se encontraron asientos para la frecuencia proporcionada' } };
        }
        ;
        // Obtener los tipos de asientos
        const typeSeatsResponse = await (0, typeSeats_services_1.getTypeSeatsService)(cooperative_id);
        if (typeSeatsResponse.status !== 200 || !Array.isArray(typeSeatsResponse.json)) {
            return { status: 400, json: { msg: 'Error al obtener los tipos de asientos' } };
        }
        ;
        const typeSeats = typeSeatsResponse.json;
        const seatTypeMap = {};
        typeSeats.forEach((type) => {
            seatTypeMap[type.special_caracter] = Number(type.additional_cost);
        });
        // Crear un mapa de asientos para un acceso rápido
        const seatMap = {};
        frequencySeats.forEach((seat) => {
            // Extraer el identificador del tipo de asiento
            const parts = seat.seat_id.split('-');
            const layoutSeatID = parts.slice(-3).join('-');
            const typeIdentifier = parts[3].charAt(0); // Primer carácter del nombre del asiento
            const additionalCost = seatTypeMap[typeIdentifier] || 0;
            // Construir el objeto del asiento con el costo adicional
            seatMap[layoutSeatID] = {
                fullId: seat.seat_id,
                status: seat.status,
                additionalCost: additionalCost,
            };
        });
        const busStructure = JSON.parse(busStructureData.layout);
        const updatedBusStructure = {};
        for (const [floor, seats] of Object.entries(busStructure)) {
            updatedBusStructure[floor] = seats.map((seat) => {
                const seatInfo = seatMap[seat.id];
                if (seatInfo) {
                    return {
                        ...seat,
                        id: seatInfo.fullId,
                        status: seatInfo.status,
                        additionalCost: seatInfo.additionalCost,
                    };
                }
                return {
                    ...seat,
                };
            });
        }
        return { status: 200, json: updatedBusStructure };
    }
    catch (error) {
        return (0, helpers_utils_1.handleSequelizeError)(error);
    }
};
exports.getSeatsStructureService = getSeatsStructureService;
//# sourceMappingURL=seatsStructure.services.js.map