"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getTicketData = exports.getAllFrecuencyClients = exports.getFrecuencyClients = exports.sellTicketData = exports.sellTicket = void 0;
const tickets_services_1 = require("../services/tickets.services");
const handleMessages_error_1 = require("../error/handleMessages.error");
const helpers_utils_1 = require("../utils/helpers.utils");
const sellTicket = async (req, res) => {
    try {
        const { serial_number, frequency_id, price, departure_station, arrival_station, date, selectedSeats, cooperative_id, payment_method, serial_id } = req.body;
        const dataSellTicket = {
            id: 0,
            serial_number,
            frequency_id,
            price,
            departure_station,
            arrival_station,
            date,
            selectedSeats,
            cooperative_id,
            payment_method,
            serial_id
        };
        //Call to service
        const result = await (0, tickets_services_1.sellTicketService)(dataSellTicket);
        if (result.status !== 201) {
            res.status(result.status).json(result.json);
            return;
        }
        res.status(result.status).json(result.json);
        return;
    }
    catch (error) {
        res.status(500).json({ msg: handleMessages_error_1.HandleMessages.INTERNAL_SERVER_ERROR });
        return;
    }
};
exports.sellTicket = sellTicket;
const sellTicketData = async (req, res) => {
    try {
        const dataSellTickets = req.body.map((ticket) => {
            const { dia, horaSalida, horaLlegada, placa, terminal, destino, nombres, apellidos, tipoDocumento, numeroDocumento, price, seats, frecuencia, ticketCode } = ticket;
            return {
                dia,
                horaSalida,
                horaLlegada,
                placa,
                terminal,
                destino,
                nombres,
                apellidos,
                tipoDocumento,
                numeroDocumento,
                price,
                seats,
                frecuencia,
                ticketCode
            };
        });
        //Call to service
        const result = await (0, tickets_services_1.sellTicketDataService)(dataSellTickets);
        if (result.status !== 201) {
            res.status(result.status).json({ error: handleMessages_error_1.HandleMessages.INTERNAL_SERVER_ERROR });
            return;
        }
        res.status(result.status).json({ message: 'Se guardo correctamente' });
        return;
    }
    catch (error) {
        res.status(500).json({ error: handleMessages_error_1.HandleMessages.INTERNAL_SERVER_ERROR });
        return;
    }
};
exports.sellTicketData = sellTicketData;
const getFrecuencyClients = async (req, res) => {
    try {
        const frequency_id = req.params.frequency_id;
        const paginationData = (0, helpers_utils_1.getPaginationData)(req.query, req.query.pattern);
        const result = await (0, tickets_services_1.getFrecuencyClientsService)(frequency_id, paginationData);
        if (result.status !== 200) {
            res.status(result.status).json(result.json);
            return;
        }
        res.status(result.status).json(result.json);
        return;
    }
    catch (error) {
    }
};
exports.getFrecuencyClients = getFrecuencyClients;
const getAllFrecuencyClients = async (req, res) => {
    try {
        const frequency_id = req.params.frequency_id;
        const result = await (0, tickets_services_1.getAllFrecuencyClientsService)(frequency_id);
        if (result.status !== 200) {
            res.status(result.status).json(result.json);
            return;
        }
        res.status(result.status).json(result.json);
        return;
    }
    catch (error) {
    }
};
exports.getAllFrecuencyClients = getAllFrecuencyClients;
const getTicketData = async (req, res) => {
    try {
        const frequency = req.query.frequency;
        const seat = req.query.seat;
        const result = await (0, tickets_services_1.getTicketDataService)(seat, frequency);
        if (result.status !== 201) {
            res.status(result.status).json(result.json);
            return;
        }
    }
    catch (error) {
    }
};
exports.getTicketData = getTicketData;
//# sourceMappingURL=tickets.controllers.js.map