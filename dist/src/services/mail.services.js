"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendEmail = void 0;
const nodemailer_1 = __importDefault(require("nodemailer"));
// Servicio para enviar email
const sendEmail = async (to, mailMessage) => {
    const transporter = nodemailer_1.default.createTransport({
        service: 'gmail',
        host: 'smtp.gmail.com',
        port: 587,
        secure: false,
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS
        }
    });
    return transporter.sendMail({
        from: {
            name: 'ChaskiPass',
            address: process.env.EMAIL_USER || 'default@example.com'
        },
        to: to,
        subject: 'Bienvenido a ChaskiPass',
        html: mailMessage
    });
};
exports.sendEmail = sendEmail;
//# sourceMappingURL=mail.services.js.map