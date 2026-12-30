import React from "react";
import "./Navigation.css";
import { NavLink } from "react-router-dom";

const links = {
  "/speaking.html": "Speaking",
  "/projects.html": "Projects",
  "/resume.html": "Resume"
};

export default ({ className }) => (
  <ul className={"Navigation Layout-content " + className}>
    {Object.keys(links).map((href, i) => (
      <li key={i}>
        <NavLink to={href} className={({ isActive }) => isActive ? "Navigation-active" : undefined}>
          <span>{links[href]}</span>
        </NavLink>
      </li>
    ))}
  </ul>
);
