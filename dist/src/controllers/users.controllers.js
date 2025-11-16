"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateUser = exports.registerAndSendEmail = exports.getDrivers = exports.searchUserByFilter = exports.getUserById = exports.getUsersPaginated = exports.getUsers = void 0;
const handleMessages_error_1 = require("./../error/handleMessages.error");
const users_services_1 = require("../services/users.services");
const mail_services_1 = require("../services/mail.services");
const helpers_utils_1 = require("../utils/helpers.utils");
// Obtener lista de usuarios con paginación
const getUsers = async (req, res) => {
    try {
        const { cooperative_id, dni } = req.userReq ?? {};
        const result = await (0, users_services_1.getUsersService)(cooperative_id, dni);
        res.status(201).json(result);
        return;
    }
    catch (error) {
        res.status(500).json({ msg: handleMessages_error_1.HandleMessages.INTERNAL_SERVER_ERROR });
        return;
    }
};
exports.getUsers = getUsers;
const getUsersPaginated = async (req, res) => {
    try {
        const { cooperative_id, dni } = req.userReq ?? {};
        const paginationData = (0, helpers_utils_1.getPaginationData)(req.query);
        const result = await (0, users_services_1.getPaginatedUsersService)(cooperative_id, dni, paginationData);
        res.status(201).json(result);
        return;
    }
    catch (error) {
        res.status(500).json({ msg: handleMessages_error_1.HandleMessages.INTERNAL_SERVER_ERROR });
        return;
    }
};
exports.getUsersPaginated = getUsersPaginated;
//Lista de usuario por DNI
const getUserById = async (req, res) => {
    try {
        //:dni
        const { dni } = req.params;
        const result = await (0, users_services_1.getUserByIdService)(dni);
        res.status(201).json(result);
        return;
    }
    catch (error) {
        res.status(500).json({ msg: handleMessages_error_1.HandleMessages.INTERNAL_SERVER_ERROR });
        return;
    }
};
exports.getUserById = getUserById;
// Buscar usuarios con filtro
const searchUserByFilter = async (req, res) => {
    try {
        const { cooperative_id, dni } = req.userReq ?? {};
        const paginationData = (0, helpers_utils_1.getPaginationData)(req.query, req.query.pattern);
        // Llamar al servicio de búsqueda de usuarios
        const result = await (0, users_services_1.searchUserByFilterService)(cooperative_id, dni, paginationData);
        res.status(201).json(result);
        return;
    }
    catch (error) {
        res.status(500).json({ msg: handleMessages_error_1.HandleMessages.INTERNAL_SERVER_ERROR });
        return;
    }
};
exports.searchUserByFilter = searchUserByFilter;
const getDrivers = async (req, res) => {
    try {
        const { cooperative_id } = req.userReq ?? {};
        const result = await (0, users_services_1.getDriversService)(cooperative_id);
        res.status(201).json(result);
        return;
    }
    catch (error) {
        res.status(500).json({ msg: handleMessages_error_1.HandleMessages.INTERNAL_SERVER_ERROR });
        return;
    }
};
exports.getDrivers = getDrivers;
// Registrar usuario y enviar correo
const registerAndSendEmail = async (req, res) => {
    try {
        let { dni, name, last_name, user_name, email, phone, address, role_id, cooperative_id } = req.body;
        // Generar contraseña aleatoria
        const password = generateRandomPassword();
        if (cooperative_id === undefined || cooperative_id === null || cooperative_id === '') {
            cooperative_id = req.userReq?.cooperative_id;
        }
        // Crear el usuario llamando a la lógica de negocio
        const result = await (0, users_services_1.createUserService)({
            dni, name, last_name, user_name, email, phone, password, address, role_id, cooperative_id
        });
        if (result.status !== 201) {
            res.status(result.status).json({ msg: handleMessages_error_1.HandleMessages.USER_CREATED_SUCCESSFULLY });
            return;
        }
        // Enviar el correo si el usuario se creó
        await (0, mail_services_1.sendEmail)(email, generateMailMessage(password, name));
        res.status(result.status).json(result.json);
        return;
    }
    catch (error) {
        console.error('Error en el registro y envío de correo:', error);
        res.status(500).json({ msg: handleMessages_error_1.HandleMessages.INTERNAL_SERVER_ERROR });
        return;
    }
};
exports.registerAndSendEmail = registerAndSendEmail;
const updateUser = async (req, res) => {
    const { dni, name, last_name, user_name, phone, address, role_id, password } = req.body;
    const result = await (0, users_services_1.updateUserService)({ dni, name, last_name, user_name, phone, address, password });
    if (result.status !== 201) {
        res.status(result.status).json(result.json);
        return;
    }
    res.status(result.status).json(result.json);
    return;
};
exports.updateUser = updateUser;
// Generar contraseña aleatoria
const generateRandomPassword = () => {
    return Math.random().toString(36).slice(-8);
};
const generateMailMessage = (password, user_name) => {
    const html = `
            <h1>Bienvenido a ChaskiPass</h1>
            <p>Hola <strong>${user_name}</strong>,</p>
            <p>Gracias por registrarte en nuestra plataforma. Aquí tienes tu contraseña temporal:</p>
            <p style="font-size: 18px; font-weight: bold;">${password}</p>
            <p>Por favor, cámbiala después de iniciar sesión.</p>
            <p>Saludos,<br/>El equipo de ChaskiPass</p>
        `;
    return html;
};
//# sourceMappingURL=users.controllers.js.map