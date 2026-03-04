import type { PropsWithChildren } from "react";
import { Pagination, PaginationItem, PaginationLink } from "reactstrap";
import type Filter from "~/model/Filter";

export default function PaginationComponent({page, content}: any) {
    return <Pagination>
        <PaginationItem>
            <PaginationLink href="">
                1
            </PaginationLink>
        </PaginationItem>
    </Pagination>
}