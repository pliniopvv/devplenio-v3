import { useEffect, useState } from "react";
import CardPost from "~/components/CardPost";
import { getListSimplePost, SimplePostEntity } from "~/model/SimplePost.entity";

export default function Historico() {

    const [list, setList] = useState([]);

    useEffect(() => {
        (async () => {
            setList(await getListSimplePost());
        })();
    }, []);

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