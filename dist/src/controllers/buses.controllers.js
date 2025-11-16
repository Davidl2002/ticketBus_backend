"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.editBusById = exports.getBuses = exports.busRegister = void 0;
const buses_services_1 = require("../services/buses.services");
const handleMessages_error_1 = require("../error/handleMessages.error");
const path_1 = __importDefault(require("path"));
const uploadImagesFtp_1 = require("../utils/uploadImagesFtp");
// Registrar un nuevo bus
const busRegister = async (req, res) => {
    try {
        const { cooperative_id } = req.userReq ?? {};
        const { bus_number, license_plate, chassis_vin, bus_manufacturer, model, year, capacity, bus_structure_id } = req.body;
        let messageError;
        let remoteFileName = '';
        if (!req.file) {
            messageError = 'No se ha proporcionado la imagen del bus';
        }
        else {
            remoteFileName = `${Date.now()}-${Math.round(Math.random() * 1E9)}${path_1.default.extname(req.file.originalname)}`;
            await (0, uploadImagesFtp_1.uploadToHostinger)(req.file.buffer, remoteFileName);
        }
        const busInformation = {
            id: 0,
            bus_number,
            license_plate,
            chassis_vin,
            bus_manufacturer,
            model,
            year,
            capacity,
            picture: remoteFileName,
            cooperative_id: cooperative_id || '',
            bus_structure_id
        };
        const result = await (0, buses_services_1.busRegisterService)(busInformation);
        res.status(result.status).json(result.json);
        return;
    }
    catch (error) {
        res.status(500).json({ msg: handleMessages_error_1.HandleMessages.INTERNAL_SERVER_ERROR });
        return;
    }
};
exports.busRegister = busRegister;
// Obtener buses de una cooperativa
const getBuses = async (req, res) => {
    try {
        const { cooperative_id } = req.userReq ?? {};
        const result = await (0, buses_services_1.getBusesService)(cooperative_id);
        res.status(201).json(result);
        return;
    }
    catch (error) {
        res.status(500).json({ msg: handleMessages_error_1.HandleMessages.INTERNAL_SERVER_ERROR });
        return;
    }
};
exports.getBuses = getBuses;
// Editar un bus por ID
const editBusById = async (req, res) => {
    try {
        const { cooperative_id } = req.userReq ?? {};
        const { id } = req.params;
        const { bus_number, license_plate, chassis_vin, bus_manufacturer, model, year, capacity, picture } = req.body;
        const busInformation = {
            id: parseInt(id),
            bus_number,
            license_plate,
            chassis_vin,
            bus_manufacturer,
            model,
            year,
            capacity,
            picture,
            cooperative_id: cooperative_id || '',
            bus_structure_id: 0
        };
        const result = await (0, buses_services_1.editBusByIdService)(busInformation);
        res.status(result.status).json(result.json);
        return;
    }
    catch (error) {
        res.status(500).json({ msg: handleMessages_error_1.HandleMessages.INTERNAL_SERVER_ERROR });
        return;
    }
};
exports.editBusById = editBusById;
// Eliminar un bus por ID
// export const deleteBusById = async (req: Request, res: Response) => {
//     try {
//         const { cooperative_id} = req.userReq ?? {};
//         const { id } = req.params;
//         const result = await deleteBusByIdService(id, cooperative_id!);
//         res.status(result.status).json(result.json);
//         return;
//     } catch (error) {
//         res.status(500).json({ msg: HandleMessages.INTERNAL_SERVER_ERROR });
//         return;
//     }
// };
//# sourceMappingURL=buses.controllers.js.map