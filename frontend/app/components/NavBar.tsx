import logo from "/assets/imgs/logo.png";
import { useState } from "react";
import { Dropdown, NavLink } from "reactstrap";
import { DropdownItem, DropdownMenu, DropdownToggle, Nav, NavItem } from "reactstrap";
import { JournalFont } from "./JournalFont";
import { Link } from "react-router-dom";

export default function NavBar({ ...args }: any) {

    const links = []

    const [selected, setSelected] = useState('home');

    const makeLink = (href: string, label: string) => {
        return <NavItem onClick={() => setSelected(label)}>
            <Link className={`nav-link ${selected == label ? 'active' : ''}`} to={href}><JournalFont>{label}</JournalFont></Link>
        </NavItem>
    }

    const makeDropdown = (mlabel: string, list: string[][]) => {
        const [isOpen, setOpen] = useState(false);
        return <Dropdown nav isOpen={isOpen} toggle={() => setOpen(!isOpen)}>
            <DropdownToggle nav caret>
                <JournalFont>
                    {mlabel}
                </JournalFont>
            </DropdownToggle>
            <DropdownMenu>
                <JournalFont>
                    {list.map((tup, index) => <DropdownItem key={index} href={tup[0]}>{tup[1]}</DropdownItem>)}
                </JournalFont>
            </DropdownMenu>
        </Dropdown>
    }

    return <div className="">
        <JournalFont>
            <div className="flex justify-content-center">
                <img src={logo} width="100px" ></img>
            </div>
            <div className="flex justify-center text-5xl">
                DevPlenio
            </div>
        </JournalFont>
        <Nav tabs className="justify-center">
            {makeLink('/', 'Home')}
            {makeLink('/historico', 'Histórico')}
            {/* {makeLink('/snippets', 'Snippets')} */}
            {/* {makeDropdown('Dropdown', [
                ['#link', 'label']
            ])} */}
        </Nav>
    </div>
}