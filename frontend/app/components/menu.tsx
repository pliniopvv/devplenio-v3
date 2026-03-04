import { useState } from "react";
import { JournalFont } from "./JournalFont";
import Hamburguer from "./Hamburguer";
import { Link } from "react-router-dom";

function makeLink({ isOpen }: any, href: string, label: string) {
    return <div>
        <Link
            to={href}
        >
            <JournalFont className={['text-2xl']}>
                {label[0]}{isOpen ? label.substring(1) : null}
            </JournalFont>
        </Link>
    </div>
}

export default function Menu() {

    const [isOpen, setOpen] = useState(false);
    const [timer, setTimer] = useState<any>(false);
    const [hover, setHover] = useState(false);

    const toggle = () => {
        setOpen(true);
        if (!timer)
            setTimer(setTimeout(() => {
                setTimer(null);
                if (!hover) setOpen(false);
                else toggle();
            }, 2000));
    };

    return <aside
        className={`bg-white text-center border border-stone-300 h-screen transition-all duration-150 delay-150 ease-in ` + (isOpen ? 'w-52' : 'w-12')}
        onMouseEnter={() => { setHover(true); toggle() }}
        onMouseLeave={() => { setHover(false); console.log("saiu") }}>
        <JournalFont style={{ 'font-size': '2rem' }}>
            <div>D{isOpen ? 'evPlenio' : null} </div>
        </JournalFont>
        <div>
            <button className="cursor-pointer" onClick={() => setOpen(!isOpen)}>
                <Hamburguer />
            </button>
        </div>
        {makeLink({ isOpen }, '/', 'Home')}
        {makeLink({ isOpen }, '/posts', 'Posts')}
    </aside >
}