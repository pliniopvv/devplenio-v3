import "reflect-metadata";

import * as dotenv from "dotenv";
const isDebug = process.env.DEBUG === "true";
dotenv.config({ path: isDebug ? "./.env.dev" : "./.env" });

import express from "express";
import container from "./service/bind/container.js";
import { IDS_IOC_SERVICE } from "./service/bind/ids/services.ioc.identifier.js";
import { IDS_IOC_DATABASE } from "./service/bind/ids/database.ioc.identifier.js";
import logguing from "log4js";
import Datasource from "./db/data-source.js";
import SimplePostService from "./service/SimplePost.service.js";

const logger = logguing.getLogger();
logger.level = "debug";

const PORT = process.env.PORT ?? 3001;

container.bind(IDS_IOC_DATABASE.DATABASE).toConstantValue(Datasource);
container.bind(IDS_IOC_SERVICE.SIMPLEPOST).to(SimplePostService);

const app = express();

app.use('/', async (req, res, next) => {
    const service = container.get(IDS_IOC_SERVICE.SIMPLEPOST) as SimplePostService;
    res.json(await service.findAll());
    next();
})

app.listen(PORT, () => {
    logger.info(`SimplePost service escutando na porta http://localhost:${PORT}`);
})