import { DataSource } from "typeorm";

const DATABASE: string = process.env.DATABASE ?? "../database.db";

const Datasource = new DataSource({
    type: "sqlite",
    database: DATABASE
});

export default Datasource;