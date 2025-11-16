"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createTypeSeat = exports.getTypeSeats = void 0;
const typeSeats_services_1 = require("../services/typeSeats.services");
const getTypeSeats = async (req, res) => {
    try {
        const cooperative_id = req.userReq?.cooperative_id || "";
        const result = await (0, typeSeats_services_1.getTypeSeatsService)(cooperative_id);
        res.status(201).json(result);
    }
    catch (error) {
        res.status(500).json({ msg: 'Internal server error' });
    }
};
exports.getTypeSeats = getTypeSeats;
const createTypeSeat = async (req, res) => {
    try {
        const cooperative_id = req.userReq?.cooperative_id || "";
        const { name, description, additional_cost, special_caracter } = req.body;
        const values = {
            cooperative_id,
            name: name,
            description: description,
            special_caracter: special_caracter,
            additional_cost: additional_cost
        };
        const result = await (0, typeSeats_services_1.createTypeSeatService)(values);
        if (result.status !== 201) {
            res.status(201).json(result.json);
            return;
        }
        res.status(201).json(result.json);
        return;
    }
    catch (error) {
        res.status(500).json({ msg: 'Internal server error' });
    }
};
exports.createTypeSeat = createTypeSeat;
//# sourceMappingURL=typeSeats.controllers.js.map