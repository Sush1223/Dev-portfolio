import React from "react";
import dayjs from "dayjs";
import {navIcons, navLinks} from "#constants";
import useWindowStore from "#store/window.js";

const Navbar = () => {
    const {openWindow} = useWindowStore()
    return (
        <nav>
            <div>
                <img src="/images/logo.svg" alt="logo"/>
                <p className="font-bold">Sushant's Portfolio </p>

                <ul>
                    {navLinks.map(({id, name, type}) => (
                        <li className="cursor-pointer" onClick={() => openWindow(type)} key={id}>{name}</li>
                    ))}
                </ul>
            </div>

            <div>
                <ul>
                    {navIcons.map(({id, img}) => (
                        <li>
                            <img src={img} className="icon" alt={`icon-${id}`}/>
                        </li>
                    ))}
                </ul>
                <time>{dayjs().format("dddd, MMMM D h:mm A")}</time>
            </div>
        </nav>
    );
};
export default Navbar;
