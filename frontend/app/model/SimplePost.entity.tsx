import { API_URL } from "~/constants";
import GenericEntity, { type GEntity } from "./GenericEntity";
import axios from "axios";

export class SimplePostEntity extends GenericEntity<SimplePostEntity> {
    constructor(post?: any | undefined) {
        super({
            ...post,
            url: `${API_URL}/simplepost`
        } as SimplePostEntity);
        Object.assign(this, post);
    }

    title: string;
    description: string;
    initialDate: string;
    finalDate: string;
    create_at: Date;
    update_at: Date;
}

export async function getListSimplePost() {
    const resp = await axios.get(`${API_URL}/simplepost`);
    if (resp.status != 200) throw new Error(`undefined status: ${resp.status}`);
    const list = resp.data.map((x: unknown) => new SimplePostEntity(x));
    return list;
}