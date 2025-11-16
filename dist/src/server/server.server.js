"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
// import { UserLoginT } from './../types/index.types';
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const cookie_parser_1 = __importDefault(require("cookie-parser"));
const users_routes_1 = __importDefault(require("../routes/users.routes"));
const auth_routes_1 = __importDefault(require("../routes/auth.routes"));
const administrators_routes_1 = __importDefault(require("../routes/administrators.routes"));
const buses_routes_1 = __importDefault(require("../routes/buses.routes"));
const clients_routes_1 = __importDefault(require("../routes/clients.routes"));
const ubications_routes_1 = __importDefault(require("../routes/ubications.routes"));
const seats_routes_1 = __importDefault(require("../routes/seats.routes"));
const busStructure_routes_1 = __importDefault(require("../routes/busStructure.routes"));
const stationCooperative_routes_1 = __importDefault(require("../routes/stationCooperative.routes"));
const serialStation_routes_1 = __importDefault(require("../routes/serialStation.routes"));
const typeSeats_routes_1 = __importDefault(require("../routes/typeSeats.routes"));
const paypal_routes_1 = __importDefault(require("../routes/paypal.routes"));
const frequencies_routes_1 = __importDefault(require("../routes/frequencies.routes"));
const tickets_routes_1 = __importDefault(require("../routes/tickets.routes"));
const cooperatives_routes_1 = __importDefault(require("../routes/cooperatives.routes"));
const dashboard_routes_1 = __importDefault(require("../routes/dashboard.routes"));
//Documentacion de la API
const swagger_ui_express_1 = __importDefault(require("swagger-ui-express"));
const tableAssociations_models_1 = require("../models/tableAssociations.models");
const swagger_swaggerDocumentation_1 = __importDefault(require("../swaggerDocumentation/swagger.swaggerDocumentation"));
class Server {
    app;
    port;
    constructor() {
        this.app = (0, express_1.default)();
        this.port = process.env.PORT || '3001';
        this.middlewares(); // primero middlewares
        this.routes(); // luego rutas
        this.listen(); // al final escuchar
    }
    ;
    listen() {
        this.app.listen(parseInt(this.port), '0.0.0.0', () => {
            this.dbConnect();
            console.log('Server running on port ' + this.port);
        });
    }
    ;
    routes() {
        const prefixUrl = '/chaski/api';
        this.app.use(`${prefixUrl}/admins`, administrators_routes_1.default);
        this.app.use(`${prefixUrl}/auth`, auth_routes_1.default);
        this.app.use(`${prefixUrl}/buses`, buses_routes_1.default);
        this.app.use(`${prefixUrl}/clients`, clients_routes_1.default);
        this.app.use(`${prefixUrl}/seats`, seats_routes_1.default);
        this.app.use(`${prefixUrl}/ubi`, ubications_routes_1.default);
        this.app.use(`${prefixUrl}/users`, users_routes_1.default);
        this.app.use(`${prefixUrl}/busStructure`, busStructure_routes_1.default);
        this.app.use(`${prefixUrl}/linkedStations`, stationCooperative_routes_1.default);
        this.app.use(`${prefixUrl}/serialNumbers`, serialStation_routes_1.default);
        this.app.use(`${prefixUrl}/typeSeats`, typeSeats_routes_1.default);
        this.app.use(`${prefixUrl}/paypal`, paypal_routes_1.default);
        this.app.use(`${prefixUrl}/frequency`, frequencies_routes_1.default);
        this.app.use(`${prefixUrl}/tickets`, tickets_routes_1.default);
        this.app.use(`${prefixUrl}/cooperatives`, cooperatives_routes_1.default);
        this.app.use(`${prefixUrl}/dashboard`, dashboard_routes_1.default);
        //Ruta para la documentación de la API
        this.app.use(`${prefixUrl}/docs`, swagger_ui_express_1.default.serve, swagger_ui_express_1.default.setup(swagger_swaggerDocumentation_1.default));
    }
    ;
    middlewares() {
        this.app.use(express_1.default.json({ limit: "50mb" }));
        this.app.use((0, cookie_parser_1.default)());
        const allowedOrigins = ['http://localhost:5173', 'https://tu-frontend-produccion.com'];
        this.app.use((0, cors_1.default)({
            credentials: true,
            origin: (origin, callback) => {
                if (!origin || allowedOrigins.includes(origin)) {
                    callback(null, true);
                }
                else {
                    callback(new Error('CORS not allowed'));
                }
            },
            allowedHeaders: ["Content-Type", "Authorization"],
            methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
        }));
        // Middleware para responder OPTIONS
        this.app.options('*', (0, cors_1.default)({
            credentials: true,
            origin: allowedOrigins
        }));
        this.app.disable('x-powered-by');
        this.app.use(this.securityHeaders);
    }
    ;
    securityHeaders(req, res, next) {
        res.setHeader("Content-Security-Policy", "default-src 'self'; script-src 'self' https://apis.google.com; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self' https://fonts.gstatic.com; connect-src 'self' https://api.example.com; frame-src 'none'; object-src 'none'");
        res.setHeader("Strict-Transport-Security", "max-age=31536000; includeSubDomains");
        res.setHeader("X-Content-Type-Options", "nosniff");
        res.setHeader("X-Frame-Options", "DENY");
        res.setHeader("X-XSS-Protection", "1; mode=block");
        res.setHeader("Referrer-Policy", "no-referrer");
        res.setHeader("Permissions-Policy", "geolocation=(self), microphone=()");
        next();
    }
    ;
    /*@dbConnect: Asynchronous function that creates the database based on
    sequelize rules*/
    async dbConnect() {
        try {
            // { alter: true } is used to update the database schema
            await tableAssociations_models_1.Admin.sync(),
                await tableAssociations_models_1.Provinces.sync(),
                await tableAssociations_models_1.Cities.sync(),
                await tableAssociations_models_1.Roles.sync(),
                await tableAssociations_models_1.Cooperatives.sync(),
                await tableAssociations_models_1.BusStructure.sync(),
                await tableAssociations_models_1.PaymentMethods.sync(),
                await tableAssociations_models_1.Users.sync(),
                await tableAssociations_models_1.Buses.sync(),
                await tableAssociations_models_1.BusStations.sync(),
                await tableAssociations_models_1.Routes.sync(),
                await tableAssociations_models_1.TypeSeats.sync(),
                await tableAssociations_models_1.Seats.sync(),
                await tableAssociations_models_1.StopOvers.sync(),
                await tableAssociations_models_1.Frequencies.sync(),
                await tableAssociations_models_1.SeatStatus.sync(),
                await tableAssociations_models_1.SerialStation.sync(),
                await tableAssociations_models_1.Clients.sync(),
                await tableAssociations_models_1.ClientCooperatives.sync(),
                await tableAssociations_models_1.Tickets.sync(),
                await tableAssociations_models_1.Payments.sync(),
                await tableAssociations_models_1.StationCooperative.sync(),
                console.log("Database connected successfully");
        }
        catch (error) {
            console.log("Unable to connect to the db: " + error);
        }
    }
    ;
}
exports.default = Server;
//# sourceMappingURL=server.server.js.map