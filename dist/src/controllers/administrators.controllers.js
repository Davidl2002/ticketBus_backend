"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createNewStation = exports.createRoles = exports.createCooperative = exports.createSaasAdministrator = void 0;
const administrators_services_1 = require("../services/administrators.services");
const handleMessages_error_1 = require("../error/handleMessages.error");
// Crear un administrador SaaS
const createSaasAdministrator = async (req, res) => {
    try {
        const { dni, user_name, email, password } = req.body;
        const result = await (0, administrators_services_1.createSaasAdministratorService)({ dni, user_name, email, password, role_id: '' });
        res.status(result.status).json(result.json);
        return;
    }
    catch (error) {
        res.status(500).json({ msg: handleMessages_error_1.HandleMessages.INTERNAL_SERVER_ERROR });
        return;
    }
};
exports.createSaasAdministrator = createSaasAdministrator;
// Crear una cooperativa
const createCooperative = async (req, res) => {
    try {
        const { id, name, address, phone, email, logo } = req.body;
        const result = await (0, administrators_services_1.createCooperativeService)({ id, name, address, phone, email, logo, ticket_counter: 0 });
        res.status(result.status).json(result.json);
        return;
    }
    catch (error) {
        res.status(500).json({ msg: handleMessages_error_1.HandleMessages.INTERNAL_SERVER_ERROR });
        return;
    }
};
exports.createCooperative = createCooperative;
// Crear un rol
const createRoles = async (req, res) => {
    try {
        const { id, name, description } = req.body;
        const result = await (0, administrators_services_1.createRoleService)({ id, name, description });
        res.status(result.status).json(result.json);
        return;
    }
    catch (error) {
        res.status(500).json({ msg: handleMessages_error_1.HandleMessages.INTERNAL_SERVER_ERROR });
        return;
    }
};
exports.createRoles = createRoles;
const createNewStation = async (req, res) => {
    try {
        const { city_id, name, address, phone, open_time, close_time } = req.body;
        const values = {
            id: 0,
            city_id: city_id,
            name: name,
            address: address,
            phone: phone,
            open_time: open_time,
            close_time: close_time
        };
        const result = await (0, administrators_services_1.createNewStationService)(values);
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
exports.createNewStation = createNewStation;
//# sourceMappingURL=administrators.controllers.js.map