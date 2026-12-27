import React from "react";
import dayjs from "dayjs";
import { navLinks, navIcons } from "#constants";

const Navbar = () => {
  return (
    <nav>
      <div>
        <img src="/images/logo.svg" alt="logo" />
        <p className="font-bold">Sushant's Portfolio </p>

        <ul>
          {navLinks.map(({ id, name }) => (
            <li key={id}>{name}</li>
          ))}
        </ul>
      </div>

      <div>
        <ul>
          {navIcons.map(({ id, img }) => (
            <li>
              <img src={img} className="icon" alt={`icon-${id}`} />
            </li>
          ))}
        </ul>
        <time>{dayjs().format("dddd, MMMM D h:mm A")}</time>
      </div>
    </nav>
  );
};
export default Navbar;
