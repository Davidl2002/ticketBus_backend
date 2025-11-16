"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateCooperative = exports.getCooperatives = exports.getCooperativeByID = void 0;
const cooperatives_services_1 = require("../services/cooperatives.services");
const handleMessages_error_1 = require("../error/handleMessages.error");
const path_1 = __importDefault(require("path"));
const uploadImagesFtp_1 = require("../utils/uploadImagesFtp");
const getCooperativeByID = async (req, res) => {
    try {
        const { cooperative_id } = req.userReq ?? {};
        const result = await (0, cooperatives_services_1.getCooperativeByIDService)(cooperative_id);
        res.status(result.status).json(result.json);
        return;
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ msg: handleMessages_error_1.HandleMessages.INTERNAL_SERVER_ERROR });
        return;
    }
};
exports.getCooperativeByID = getCooperativeByID;
const getCooperatives = async (req, res) => {
    try {
        const result = await (0, cooperatives_services_1.getCoopertivesService)();
        res.status(result.status).json(result.json);
        return;
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ msg: handleMessages_error_1.HandleMessages.INTERNAL_SERVER_ERROR });
        return;
    }
};
exports.getCooperatives = getCooperatives;
const updateCooperative = async (req, res) => {
    try {
        const { name, address, phone, email, logo, ticket_counter } = req.body;
        let remoteFileName = '';
        if (req.file) {
            remoteFileName = `${Date.now()}-${Math.round(Math.random() * 1E9)}${path_1.default.extname(req.file.originalname)}`;
            await (0, uploadImagesFtp_1.uploadAndReplaceToHostinger)(req.file.buffer, remoteFileName, logo);
        }
        ;
        const cooperativeData = {
            id: req.userReq?.cooperative_id || '',
            name,
            address,
            phone,
            email,
            logo: remoteFileName ? remoteFileName : logo,
            ticket_counter
        };
        await (0, cooperatives_services_1.updateCooperativeService)(cooperativeData);
        res.status(200).json({ msg: handleMessages_error_1.HandleMessages.COOPERATIVE_UPDATED });
        return;
    }
    catch (error) {
        res.status(500).json({ msg: handleMessages_error_1.HandleMessages.INTERNAL_SERVER_ERROR });
        return;
    }
};
exports.updateCooperative = updateCooperative;
//# sourceMappingURL=cooperatives.controllers.js.map