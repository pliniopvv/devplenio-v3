import { useEffect, useState } from "react";
import CardPost from "~/components/CardPost";
import { getListSimplePost, SimplePostEntity } from "~/model/SimplePost.entity";

let cached: any | undefined = null;
export default function Historico() {


    const [list, setList] = useState([]);

    useEffect(() => {
        (async () => {
            if (cached) return;
            setList(await getListSimplePost());
            cached = list;
        })();
    }, [list]);

    return (
        <div className="flex justify-center items-center">
            <div className="grid grid-cols-2 w-50">
                {list.map((x: SimplePostEntity, index: number) => {
                    return <CardPost key={index} post={x} />
                })}
            </div>
        </div>
    )
}