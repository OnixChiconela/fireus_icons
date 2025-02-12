import * as React from "react";
const SvgAllowedSmoke = ({ title, titleId, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    id="allowed-smoke_svg__Layer_2"
    data-name="Layer 2"
    viewBox="0 0 73.5 61.5"
    width="1em"
    height="1em"
    aria-labelledby={titleId}
    {...props}
  >
    {title ? <title id={titleId}>{title}</title> : null}
    <defs>
      <style>
        {
          ".allowed-smoke_svg__cls-1{fill:none;stroke:#000;stroke-miterlimit:10;stroke-width:3px}"
        }
      </style>
    </defs>
    <g id="allowed-smoke_svg__allowed-smoke">
      <path
        d="M1.5 40.5v21M72 46.68v7.64c0 2.86-2.32 5.18-5.18 5.18H12v-18h54.82c2.86 0 5.18 2.32 5.18 5.18ZM2 30.5v-8c0-4.42 4.03-8 9-8 .51 0 1.01.04 1.5.11-.33-.98-.5-2.02-.5-3.11 0-2.76 1.12-5.26 2.93-7.07A9.97 9.97 0 0 1 22 1.5c1.56 0 3.04.36 4.35 1h3.08C36.37 2.5 42 8.13 42 15.07a9.426 9.426 0 0 1-9.43 9.43H20c-.09 0-.19 0-.28.01a8 8 0 0 0-7.45 5.91"
        className="allowed-smoke_svg__cls-1"
      />
    </g>
  </svg>
);
export default SvgAllowedSmoke;
