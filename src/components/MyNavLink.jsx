import React from "react";
import { NavLink } from "react-router-dom";
import styles from "./MyNavLink.module.css";

const MyNavLink = ({ name }) => {
  const myRegex = /[0-9]/g;
  const letter = name.split(" ").pop();
  const value = myRegex.test(letter);

  //prop User 1 ---->  1

  //"User 1" -> "user 1" -> ["user", "1"] -> "user1"

  //   const navLinkStyles = ({ isActive, isPending }) => {
  //     return {
  //       color: isActive ? "green" : isPending ? "orange" : "red",
  //       fontWeight: isActive ? "bold" : "normal",
  //       textDecoration: isActive ? "underline" : "none",
  //     };
  //   };

  return (
    <NavLink
      to={`${value ? letter : name.toLowerCase().split(" ").join("")}`}
      className={({ isActive, isPending }) =>
        isActive ? styles.active : isPending ? styles.pending : styles.inactive
      }
    >
      {name}
    </NavLink>
  );
};

export default MyNavLink;
