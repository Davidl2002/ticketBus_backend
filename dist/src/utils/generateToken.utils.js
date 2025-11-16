"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const generateTokenAndSetCookie = (dni, res) => {
    const token = jsonwebtoken_1.default.sign({ dni }, process.env.JWT_SECRET, { expiresIn: '5d' });
    res.cookie('jwt', token, {
        maxAge: 5 * 24 * 60 * 60 * 1000,
        httpOnly: true, //prevent XSS attacks
        sameSite: "none", //CSRF attacks cross-site request forgery attacks, if i use strict i need to use the same server
        secure: process.env.NODE_ENV === 'development' //cookie only works in https
    });
};
exports.default = generateTokenAndSetCookie;
//# sourceMappingURL=generateToken.utils.js.map