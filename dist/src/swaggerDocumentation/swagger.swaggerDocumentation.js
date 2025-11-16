"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const swagger_jsdoc_1 = __importDefault(require("swagger-jsdoc"));
const options = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'ChaskiPass API',
            version: '1.0.0',
            description: 'API para la gestión del SaaS ChaskiPass',
            contact: {
                name: 'Ariel Navas',
                email: 'arielnavas05@gmail.com',
            },
            servers: [
                {
                    url: 'http://localhost:3001',
                    description: 'Local server'
                }
            ]
        }
    },
    //Especifico donde va a buscar la definicion de las APIs
    apis: ['./src/routes/*.ts'],
};
const openapiSpecification = (0, swagger_jsdoc_1.default)(options);
exports.default = openapiSpecification;
//# sourceMappingURL=swagger.swaggerDocumentation.js.map