"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
//Imports are called first for that reason we need to import dotenv first to use everywhere
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const server_server_1 = __importDefault(require("./src/server/server.server"));
const server = new server_server_1.default();
//# sourceMappingURL=index.js.map