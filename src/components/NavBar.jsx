import React from "react";
import { NavLink } from "react-router-dom";
import style from "./NavBar.module.css";
import MyNavLink from "./MyNavLink";

const NavBar = () => {
  return (
    <div className={style.mainContainer}>
      <h1>🌟 react app</h1>
      <div className={style.secondaryContainer}>
        <button type="button">
          <MyNavLink name="Home" />
        </button>
        <button type="button">
          <MyNavLink name="About" />
        </button>
        <button type="button">
          <MyNavLink name="Users" />
        </button>
      </div>
    </div>
  );
};

export default NavBar;
