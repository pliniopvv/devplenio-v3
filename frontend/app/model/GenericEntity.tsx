import axios, { type AxiosStatic } from "axios";

export interface GEntity {
    id?: number | null;
    url: string | null;
}

const operations = {
    get: axios.get,
    post: axios.post,
    put: axios.put,
    delete: axios.delete,
};
type OperationName = keyof typeof operations;

export default class GenericEntity<T extends GEntity> implements GEntity {

    id?: number | undefined;
    url: string;

    constructor(model: T) {
        if (!model.url) throw new Error("url required.");
        Object.assign(this, model);
    }

    async load() {
        return await this._operation('get');
    }

    async save() {
        return await this._operation('post', this as unknown as T);
    }

    async _alter() {
        return await this._operation('put');
    }


    async _operation(operationName: OperationName, data?: T | undefined) {
        if (!this.id) throw new Error(`id required.`);


        let resp;
        if (data)
            resp = await axios[operationName](`${this.url}`, data);
        else
            resp = await axios[operationName](`${this.url}/${this.id}`);


        if (resp.status == 200) {
            Object.assign(this, resp.data);
            return this;
        }
        throw new Error(`undefined status: ${resp.status}`);
    }


}