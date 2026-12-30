import React from "react";
import Content from "./Content";

export default ({ title, children, styled }) => (
  <div>
    <title>{title ? `${title} - Josh Duck` : "Josh Duck"}</title>
    <Content styled={styled == null || styled}>{children}</Content>
  </div>
);
