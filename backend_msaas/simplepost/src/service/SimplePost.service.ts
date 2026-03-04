import { inject } from "inversify";
import { DataSource, Repository } from "typeorm";
import { SimplePost } from "../model/SimplePost.entity.js";
import { IDS_IOC_DATABASE } from "./bind/ids/database.ioc.identifier.js";

export default class SimplePostService {

    private repository: Repository<SimplePost>;

    constructor(
        @inject(IDS_IOC_DATABASE.DATABASE)
        private database: DataSource) {
        this.repository = this.database.manager.getRepository(SimplePost);
    }

    async save(post: SimplePost) {
        return await this.repository.save(post);
    }

    async find(id: number) {
        return await this.repository.findOneBy({ id });
    }

    async findAll() {
        return await this.repository.find();
    }

    async delete(id: number) {
        return await this.repository.delete({ id: id });
    }

    async update(id: number, entity: SimplePost) {
        return await this.repository.update({ id }, entity);
    }

}