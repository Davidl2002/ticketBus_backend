"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const protectRoute_middleware_1 = __importDefault(require("../middleware/protectRoute.middleware"));
const busStructure_controllers_1 = require("../controllers/busStructure.controllers");
const router = (0, express_1.Router)();
/**
 * @swagger
 * tags:
 *   name: BusStructure
 *   description: Gestión de estructuras de autobuses
 */
/**
 * @swagger
 * /chaski/api/busStructure/:
 *   get:
 *     summary: Obtener estructuras de autobuses
 *     description: Retorna las estructuras de autobuses asociadas a una cooperativa específica.
 *     tags: [BusStructure]
 *     security:
 *       - bearerAuth: [] # Token JWT necesario
 *     parameters:
 *       - in: query
 *         name: cooperative_id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID de la cooperativa cuyas estructuras se desean consultar.
 *     responses:
 *       200:
 *         description: Lista de estructuras de autobuses obtenida con éxito.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: integer
 *                     description: ID único de la estructura.
 *                   name:
 *                     type: string
 *                     description: Nombre de la estructura.
 *                   layout:
 *                     type: object
 *                     description: Diseño de la estructura en formato JSON.
 *       401:
 *         description: Usuario no autenticado.
 *       404:
 *         description: No se encontraron estructuras para la cooperativa.
 *       500:
 *         description: Error interno del servidor.
 */
router.get('/', protectRoute_middleware_1.default, busStructure_controllers_1.getBusStructure);
/**
 * @swagger
 * /chaski/api/busStructure/layout:
 *   post:
 *     summary: Crear nueva estructura de autobús
 *     description: Permite registrar una nueva estructura de autobús asociada a una cooperativa.
 *     tags: [BusStructure]
 *     security:
 *       - bearerAuth: [] # Token JWT necesario
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 description: Nombre de la estructura.
 *                 example: Estructura de 40 asientos
 *               layout:
 *                 type: object
 *                 description: Diseño de la estructura en formato JSON.
 *                 example: { "rows": 10, "columns": 4, "special_seats": ["1A", "2B"] }
 *               cooperative_id:
 *                 type: string
 *                 description: ID de la cooperativa a la que pertenece la estructura.
 *                 example: "12345"
 *     responses:
 *       201:
 *         description: Estructura creada con éxito.
 *       400:
 *         description: Datos inválidos o incompletos.
 *       500:
 *         description: Error interno del servidor.
 */
router.post('/layout', protectRoute_middleware_1.default, busStructure_controllers_1.createBusStructure);
exports.default = router;
//# sourceMappingURL=busStructure.routes.js.map