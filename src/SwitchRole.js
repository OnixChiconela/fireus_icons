import * as React from "react";
const SvgSwitchRole = ({ title, titleId, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    id="switch-role_svg__Layer_2"
    data-name="Layer 2"
    viewBox="0 0 82 73.19"
    width="1em"
    height="1em"
    aria-labelledby={titleId}
    {...props}
  >
    {title ? <title id={titleId}>{title}</title> : null}
    <defs>
      <style>
        {
          ".switch-role_svg__cls-1{stroke-width:0}.switch-role_svg__cls-2{fill:none;stroke:#000;stroke-linecap:round;stroke-miterlimit:10;stroke-width:3px}"
        }
      </style>
    </defs>
    <g id="switch-role_svg__switch-role">
      <path
        d="M80.5 15.88v32.44c0 10.37-10.89 18.78-24.32 18.78H12.09"
        className="switch-role_svg__cls-2"
      />
      <path
        d="M1.5 67.1 16.42 61l-3.54 6.1 3.54 6.09z"
        className="switch-role_svg__cls-1"
      />
      <path
        d="M1.5 55.88v-31C1.5 14.5 12.39 6.1 25.82 6.1h44.09"
        className="switch-role_svg__cls-2"
      />
      <path
        d="m80.5 6.1-14.92 6.09 3.54-6.09L65.58 0z"
        className="switch-role_svg__cls-1"
      />
    </g>
  </svg>
);
export default SvgSwitchRole;
