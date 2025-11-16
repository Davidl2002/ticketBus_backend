"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createClientCooperativesService = exports.deleteClientService = exports.updateClientService = exports.createClientService = exports.getClientCooperativeByDNIService = exports.getClientsService = void 0;
const clients_models_1 = require("../models/clients.models");
const clientCooperatives_1 = require("../models/clientCooperatives");
const handleMessages_error_1 = require("../error/handleMessages.error");
const sequelize_1 = require("sequelize");
const helpers_utils_1 = require("../utils/helpers.utils");
// Servicio para obtener clientes con paginación
const getClientsService = async (dni, { page, limit }) => {
    try {
        const pageIndex = Math.max(1, parseInt(page.toString())); // Asegura que page sea al menos 1
        const offset = (pageIndex - 1) * parseInt(limit.toString());
        const { rows: clientsList, count: totalItems } = await clients_models_1.Clients.findAndCountAll({
            where: { dni: { [sequelize_1.Op.ne]: dni } },
            include: [{ model: clientCooperatives_1.ClientCooperatives, required: false, attributes: ['cooperative_id'] }],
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
                list: clientsList
            }
        };
    }
    catch (error) {
        return (0, helpers_utils_1.handleSequelizeError)(error);
    }
};
exports.getClientsService = getClientsService;
const getClientCooperativeByDNIService = async (dni) => {
    try {
        const clientCooperative = await clientCooperatives_1.ClientCooperatives.findOne({ where: { client_dni: dni } });
        let client;
        if (!clientCooperative) {
            // return {status:404, json:{error:HandleMessages.CLIENT_NOT_FOUND}};
            client = await clients_models_1.Clients.findOne({ where: { dni } });
            if (!client) {
                return { status: 404, json: { error: handleMessages_error_1.HandleMessages.CLIENT_NOT_FOUND } };
            }
            else {
                return { status: 200, json: { client, exist: false } };
            }
        }
        else {
            client = await clients_models_1.Clients.findOne({ where: { dni } });
            return { status: 200, json: { client, exist: true } };
        }
    }
    catch (error) {
        return (0, helpers_utils_1.handleSequelizeError)(error);
    }
};
exports.getClientCooperativeByDNIService = getClientCooperativeByDNIService;
// Servicio para crear un nuevo cliente
const createClientService = async ({ dni, name, last_name, email, phone, address }, transaction) => {
    try {
        const clientExists = await clients_models_1.Clients.findOne({ where: { dni } });
        if (clientExists) {
            return { status: 400, json: { error: handleMessages_error_1.HandleMessages.CLIENT_EXIST_DNI } };
        }
        const newClient = await clients_models_1.Clients.create({
            dni,
            name,
            last_name,
            email,
            phone,
            address
        });
        return { status: 201, json: { message: handleMessages_error_1.HandleMessages.CLIENT_CRTEATED_SUCESSFULLY, client: newClient } };
    }
    catch (error) {
        return (0, helpers_utils_1.handleSequelizeError)(error);
    }
};
exports.createClientService = createClientService;
// Servicio para actualizar un cliente
const updateClientService = async ({ dni, name, last_name, email, phone, address }) => {
    try {
        const client = await clients_models_1.Clients.findOne({ where: { dni } });
        if (!client) {
            return { status: 404, json: { error: handleMessages_error_1.HandleMessages.CLIENT_NOT_FOUND } };
        }
        // Actualizar cliente
        await client.update({
            name,
            last_name,
            email,
            phone,
            address
        });
        return { status: 200, json: { message: handleMessages_error_1.HandleMessages.CLIENT_UPDATE_SUCESSFULLY, client } };
    }
    catch (error) {
        return (0, helpers_utils_1.handleSequelizeError)(error);
    }
};
exports.updateClientService = updateClientService;
// Servicio para eliminar un cliente
const deleteClientService = async (dni) => {
    try {
        const client = await clients_models_1.Clients.findOne({ where: { dni } });
        if (!client) {
            return { status: 404, json: { error: handleMessages_error_1.HandleMessages.CLIENT_NOT_FOUND } };
        }
        // Eliminar cliente
        await client.destroy();
        return { status: 200, json: { message: handleMessages_error_1.HandleMessages.CLIENT_DELTETE_SUCESSFULLY } };
    }
    catch (error) {
        return (0, helpers_utils_1.handleSequelizeError)(error);
    }
};
exports.deleteClientService = deleteClientService;
const createClientCooperativesService = async ({ dni, cooperative_id }, transaction) => {
    try {
        const client = await clients_models_1.Clients.findOne({ where: { dni } });
        if (!client) {
            return { status: 404, json: { error: handleMessages_error_1.HandleMessages.CLIENT_NOT_FOUND } };
        }
        const clientCooperative = await clientCooperatives_1.ClientCooperatives.findOne({ where: { client_dni: dni, cooperative_id } });
        if (clientCooperative) {
            return { status: 400, json: { error: handleMessages_error_1.HandleMessages.CLIENT_COOPERATIVE_EXIST } };
        }
        const id = `${dni}-${cooperative_id}`;
        await clientCooperatives_1.ClientCooperatives.create({ id, client_dni: dni, cooperative_id }, { transaction });
        return { status: 201, json: { message: handleMessages_error_1.HandleMessages.CLIENT_COOPERATIVE_CREATED } };
    }
    catch (error) {
        return (0, helpers_utils_1.handleSequelizeError)(error);
    }
};
exports.createClientCooperativesService = createClientCooperativesService;
//# sourceMappingURL=clients.services.js.map