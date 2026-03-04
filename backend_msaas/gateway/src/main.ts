import path from 'path';
import * as dotenv from 'dotenv';
dotenv.config({ path: './.env' });

import express from "express";
import { createProxyMiddleware } from "http-proxy-middleware";
import { fileURLToPath } from "url";
import logguing from "log4js";

const PORT = process.env.PORT_GATEWAY ?? 3000;


// const __filename = fileURLToPath(import.meta.url);
// const __dirname = path.dirname(__filename);
const logger = logguing.getLogger();
logger.level = "debug";


const app = express();
const pathDir = path.resolve("..//public");
logger.info(`Arquivos estáticos na pasta ${pathDir}`)
app.use(express.static(pathDir));
app.use((req, res, next) => {
    logger.info(`Requisição recebida: ${req.method} ${req.url}`);
    next();
});

logger.info("Iniciando proxy dos microserviços");
import loadIniConfig from "./utils/loaderIni.js";
const iniConfig = await loadIniConfig();
const servidores: Record<string, string> = iniConfig.servidores;
for (const service in servidores) {
    logger.debug(`Rota: /api/${service}/ mapeado na porta http://localhost:${servidores[service]}`);
    app.use(`/api/${service}`, createProxyMiddleware({
        target: `http://localhost:${iniConfig[service]}`,
        changeOrigin: true
    }));
}

app.get(/^\/(?!api).*/, (req, res) => { res.sendFile(path.resolve("public", "index.html")); });

app.listen(PORT, () => {
    logger.info(`API Gateway rodando na porta ${PORT} 🚀`);
});
