"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getTicketDataService = exports.getAllFrecuencyClientsService = exports.getFrecuencyClientsService = exports.sellTicketDataService = exports.sellTicketService = void 0;
const connection_db_1 = __importDefault(require("../db/connection.db"));
const handleMessages_error_1 = require("../error/handleMessages.error");
const clientCooperatives_1 = __importDefault(require("../models/clientCooperatives"));
const clients_models_1 = __importDefault(require("../models/clients.models"));
const cooperatives_models_1 = __importDefault(require("../models/cooperatives.models"));
const seatStatus_models_1 = require("../models/seatStatus.models");
const tickets_models_1 = __importDefault(require("../models/tickets.models"));
const helpers_utils_1 = require("../utils/helpers.utils");
const payment_services_1 = require("./payment.services");
const sequelize_1 = require("sequelize");
const sellTicketService = async (ticket) => {
    const { arrival_station, date, departure_station, frequency_id, selectedSeats, serial_number, cooperative_id, payment_method, serial_id } = ticket;
    try {
        const result = await connection_db_1.default.transaction(async (transaction) => {
            const dateToUse = new Date();
            // Obtener datos de la cooperativa
            const cooperativeData = await cooperatives_models_1.default.findOne({
                where: { id: cooperative_id },
                attributes: ['ticket_counter'],
                transaction,
                lock: transaction.LOCK.UPDATE,
            });
            if (!cooperativeData) {
                throw new Error(handleMessages_error_1.HandleMessages.COOPERATIVE_NOT_FOUND);
            }
            let ticketCounter = cooperativeData.ticket_counter;
            // Actualizar estado de asientos en lote
            const seatUpdates = selectedSeats.map((seat) => ({
                seat_id: seat.seatId,
                status: 'r',
                client_dni: seat.client?.dni || null,
                reservation_date: dateToUse,
            }));
            for (const update of seatUpdates) {
                await seatStatus_models_1.SeatStatus.update({
                    status: update.status,
                    client_dni: update.client_dni,
                    reservation_date: update.reservation_date,
                }, {
                    where: { seat_id: update.seat_id },
                    transaction,
                });
            }
            ;
            // Crear tickets en lote
            const ticketRecords = selectedSeats.map((tickets, index) => ({
                id: 0,
                arrival_station,
                date,
                departure_station,
                frequency_id,
                price: Number(tickets.priceDestination) + (tickets.additionalCost || 0),
                seat_id: tickets.seatId,
                ticket_code: `${ticket.cooperative_id}-${serial_number}-${(ticketCounter + index + 1).toString()}-${dateToUse.getHours()}-${dateToUse.getMinutes()}`,
                client_dni: tickets.client?.dni || '',
                serial_station_id: serial_id,
            }));
            //Creo los tickets y me retorna el id de los tickets creados
            const createdTickets = await tickets_models_1.default.bulkCreate(ticketRecords, { transaction, returning: true });
            if (!createdTickets || createdTickets.length === 0) {
                throw new Error('No tickets were created');
            }
            // Crear pagos asociados            
            const paymentRecords = createdTickets.map((tickets, index) => ({
                id: 0,
                amount: ticketRecords[index].price,
                cooperative_id,
                payment_method,
                ticket_id: tickets.id,
            }));
            const paymentResponse = await (0, payment_services_1.paymentService)(paymentRecords, transaction);
            if (Array.isArray(paymentResponse)) {
                if (paymentResponse.length !== paymentRecords.length) {
                    throw new Error('Payment creation failed for one or more records');
                }
            }
            else {
                // Si se esperaba un arreglo pero no lo es, lanza un error
                throw new Error('Unexpected single payment response for multiple payment records');
            }
            // Actualizar contador de tickets en la cooperativa
            ticketCounter += selectedSeats.length;
            await cooperatives_models_1.default.update({ ticket_counter: ticketCounter }, { where: { id: cooperative_id }, transaction });
            // Crear clientes que no existan y enlazar a cooperativas
            const clientsFilter = selectedSeats.filter((seat) => {
                return seat.client && !seat.client.exist;
            });
            const newClients = clientsFilter.map((seat) => ({
                dni: seat.client.dni,
                name: seat.client.name,
                last_name: seat.client.last_name,
                address: '',
                phone: '',
                email: '',
            }));
            await clients_models_1.default.bulkCreate(newClients, { transaction, ignoreDuplicates: true });
            const newRelations = clientsFilter.map((client) => ({
                id: `${client.client.dni}-${cooperative_id}`,
                client_dni: client.client.dni,
                cooperative_id,
            }));
            await clientCooperatives_1.default.bulkCreate(newRelations, { transaction, ignoreDuplicates: true });
            return ticketRecords;
        });
        return {
            status: 201,
            json: { message: handleMessages_error_1.HandleMessages.TICKET_SOLD_SUCESSFULLY, tickets: result },
        };
    }
    catch (error) {
        return (0, helpers_utils_1.handleSequelizeError)(error);
    }
};
exports.sellTicketService = sellTicketService;
const sellTicketDataService = async (ticketsData) => {
    try {
        const responses = [];
        for (const ticketData of ticketsData) {
            const { ticketCode } = ticketData;
            // Busca el ticket en la base de datos según el ticketCode
            const ticketInfo = await tickets_models_1.default.findOne({
                where: { ticket_code: ticketCode }
            });
            if (!ticketInfo) {
                responses.push({
                    status: 404,
                    json: { msg: `Ticket with code ${ticketCode} not found` }
                });
                continue;
            }
            // Actualiza el campo `data` con el objeto TicketData
            await tickets_models_1.default.update({ data: JSON.stringify(ticketData) }, { where: { ticket_code: ticketCode } });
            responses.push({
                status: 201,
                json: { msg: `Ticket with code ${ticketCode} updated successfully` }
            });
        }
        return {
            status: 201,
            json: responses
        };
    }
    catch (error) {
        console.error("Error updating tickets:", error);
        return {
            status: 500,
            json: { msg: "Internal Server Error" }
        };
    }
};
exports.sellTicketDataService = sellTicketDataService;
const getFrecuencyClientsService = async (frequency_id, { page, limit }) => {
    try {
        const pageIndex = Math.max(1, parseInt(page.toString())); // Asegura que page sea al menos 1
        const offset = (pageIndex - 1) * parseInt(limit.toString());
        // Asegúrate de esperar el resultado de la consulta de conteo
        const totalItems = await tickets_models_1.default.count({ where: { frequency_id } });
        const query = `SELECT 
    t.client_dni,
    CONCAT(c.name, ' ', c.last_name) AS client_name,
    t.ticket_code,
    t.seat_id
    From Tickets AS t
    INNER JOIN 
    Clients AS c ON t.client_dni = c.dni
    WHERE t.frequency_id= :frequency_id
    LIMIT :limit OFFSET :offset;
    `;
        const [clientList] = await connection_db_1.default.query(query, {
            replacements: { frequency_id, limit: parseInt(limit.toString()), offset }
        });
        const totalPages = Math.ceil(totalItems / parseInt(limit.toString()));
        return {
            status: 200,
            json: {
                totalItems,
                totalPages,
                clientList
            }
        };
    }
    catch (error) {
        return (0, helpers_utils_1.handleSequelizeError)(error);
    }
};
exports.getFrecuencyClientsService = getFrecuencyClientsService;
const getAllFrecuencyClientsService = async (frequency_id) => {
    try {
        // Asegúrate de esperar el resultado de la consulta de conteo
        const totalItems = await tickets_models_1.default.count({ where: { frequency_id } });
        const query = `SELECT 
    t.client_dni,
    CONCAT(c.name, ' ', c.last_name) AS client_name,
    t.ticket_code,
    t.seat_id
    From Tickets AS t
    INNER JOIN 
    Clients AS c ON t.client_dni = c.dni
    WHERE t.frequency_id= :frequency_id;
    `;
        const clientList = await connection_db_1.default.query(query, {
            replacements: { frequency_id },
            type: sequelize_1.QueryTypes.SELECT
        });
        return {
            status: 200,
            json: {
                clientList
            }
        };
    }
    catch (error) {
        return (0, helpers_utils_1.handleSequelizeError)(error);
    }
};
exports.getAllFrecuencyClientsService = getAllFrecuencyClientsService;
const getTicketDataService = async (seat, frequency) => {
    try {
        const ticket = await tickets_models_1.default.findOne({
            where: { seat_id: seat, frequency_id: frequency }
        });
        return {
            status: 200,
            json: ticket?.data
        };
    }
    catch (error) {
        return (0, helpers_utils_1.handleSequelizeError)(error);
    }
};
exports.getTicketDataService = getTicketDataService;
//# sourceMappingURL=tickets.services.js.map