"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const multer_1 = __importDefault(require("multer"));
// Configuración del almacenamiento en memoria
const storage = multer_1.default.memoryStorage();
// Configuración de multer
const upload = (0, multer_1.default)({
    storage: storage,
    limits: {
        fileSize: 5 * 1024 * 1024, // Tamaño máximo del archivo: 5MB (ajusta según necesites)
    },
    fileFilter: (req, file, cb) => {
        // Validar el tipo de archivo
        if (file.mimetype.startsWith('image/')) {
            cb(null, true);
        }
        else {
            cb(new Error('El archivo no es una imagen válida'));
        }
    },
});
exports.default = upload;
//# sourceMappingURL=multer.middleware.js.map