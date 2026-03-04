import { Outlet } from "react-router";
import { Wrapper } from "~/components/Wrapper";

export default function NavbarOutlet() {

    return (
        <Wrapper>
            <Outlet />
        </Wrapper>
    );
}
