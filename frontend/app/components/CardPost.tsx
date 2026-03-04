import moment from "moment";
import { useEffect, useEffectEvent, useState } from "react";
import { Card, CardBody, CardHeader } from "reactstrap";

type Post = {
    id?: number | undefined;
    title: string;
    description: string;
}

export default function CardPost({ post }: any | undefined) {
    const [entity, setEntity] = useState(post ?? null);
    if (
        entity?.id != undefined &&
        entity.title == undefined &&
        entity.description == undefined
    )
        useEffect(() => {
            (async () => setEntity(await entity.load()))();
        }, [entity]);

    return <Card className="m-2">
        <CardHeader>
            <div className="grid grid-cols-2">
                <div>{entity.title}</div>
                <div className="text-end">
                    {moment(entity.initialDate).format('MM/YYYY')} - {moment(entity.finalDate).format('MM/YYYY')}
                </div>
            </div>
        </CardHeader>
        <CardBody>{entity.description}</CardBody>
    </Card>
}