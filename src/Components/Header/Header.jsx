import React from "react";
import { Link, NavLink } from "react-router";

const Header = () => {
  return (
    <div>
      <h3>This Is Header</h3>
      <nav className="flex gap-2 ">
        {/* <a className="m-2 p-2 bg-cyan-700 rounded-lg text-white" href="/">Home</a>
        <a className="m-2 p-2 bg-cyan-700 rounded-lg text-white" href="/mobile">Mobile</a>
         */}

         <NavLink className="p-2 m-3 bg-cyan-600 text-white rounded-lg font-bold" to={'/'}>Home</NavLink>
         <NavLink className="p-2 m-3 bg-cyan-600 text-white rounded-lg font-bold" to={'mobile'}>Mobile</NavLink>
         <NavLink className="p-2 m-3 bg-cyan-600 text-white rounded-lg font-bold" to={'laptop'}>Laptop</NavLink>
         <NavLink className="p-2 m-3 bg-cyan-600 text-white rounded-lg font-bold" to={'users'}>User</NavLink>
         <NavLink className="p-2 m-3 bg-cyan-600 text-white rounded-lg font-bold" to={'users2'}>User2</NavLink>
      </nav>
    </div>
  );
};

export default Header;
