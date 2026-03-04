import { Container } from "inversify";
import { IDS_IOC_DATABASE } from "../ids/database.ioc.identifier.js";
import Datasource from "../../../db/data-source.js";

export default (container: Container): Container => {
    container
        .bind(IDS_IOC_DATABASE.DATABASE)
        .toConstantValue(Datasource);
    return container;
}