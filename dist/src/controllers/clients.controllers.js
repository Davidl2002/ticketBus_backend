"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getClientByDNI = exports.deleteClient = exports.updateClient = exports.createClient = exports.getClients = void 0;
const clients_services_1 = require("../services/clients.services");
const handleMessages_error_1 = require("../error/handleMessages.error");
const helpers_utils_1 = require("../utils/helpers.utils");
// Obtener lista de clientes con paginación
const getClients = async (req, res) => {
    try {
        const { dni } = req.userReq ?? {};
        const paginationData = (0, helpers_utils_1.getPaginationData)(req.query);
        const result = await (0, clients_services_1.getClientsService)(dni, paginationData);
        res.status(201).json(result);
        return;
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ msg: handleMessages_error_1.HandleMessages.INTERNAL_SERVER_ERROR });
        return;
    }
};
exports.getClients = getClients;
// Crear un nuevo cliente
const createClient = async (req, res) => {
    try {
        const { dni, name, last_name, email, phone, address } = req.body;
        const result = await (0, clients_services_1.createClientService)({ dni, name, last_name, email, phone, address });
        res.status(result.status).json(result.json);
        return;
    }
    catch (error) {
        res.status(500).json({ msg: handleMessages_error_1.HandleMessages.INTERNAL_SERVER_ERROR });
        return;
    }
};
exports.createClient = createClient;
// Actualizar un cliente existente
const updateClient = async (req, res) => {
    try {
        const { dni } = req.params;
        const { name, last_name, email, phone, address } = req.body;
        const result = await (0, clients_services_1.updateClientService)({ dni, name, last_name, email, phone, address });
        res.status(result.status).json(result.json);
        return;
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ msg: handleMessages_error_1.HandleMessages.INTERNAL_SERVER_ERROR });
        return;
    }
};
exports.updateClient = updateClient;
// Eliminar un cliente
const deleteClient = async (req, res) => {
    try {
        const { dni } = req.params;
        const result = await (0, clients_services_1.deleteClientService)(dni);
        res.status(result.status).json(result.json);
        return;
    }
    catch (error) {
        res.status(500).json({ msg: handleMessages_error_1.HandleMessages.INTERNAL_SERVER_ERROR });
        return;
    }
};
exports.deleteClient = deleteClient;
const getClientByDNI = async (req, res) => {
    try {
        const { dni } = req.params;
        const result = await (0, clients_services_1.getClientCooperativeByDNIService)(dni);
        res.status(result.status).json(result.json);
        return;
    }
    catch (error) {
        res.status(500).json({ msg: handleMessages_error_1.HandleMessages.INTERNAL_SERVER_ERROR });
        return;
    }
};
exports.getClientByDNI = getClientByDNI;
//# sourceMappingURL=clients.controllers.js.map