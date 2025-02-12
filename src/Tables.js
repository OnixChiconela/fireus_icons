import * as React from "react";
const SvgTables = ({ title, titleId, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    id="tables_svg__Layer_2"
    data-name="Layer 2"
    viewBox="0 0 83.06 51.36"
    width="1em"
    height="1em"
    aria-labelledby={titleId}
    {...props}
  >
    {title ? <title id={titleId}>{title}</title> : null}
    <defs>
      <style>
        {
          ".tables_svg__cls-1{fill:none;stroke:#000;stroke-miterlimit:10;stroke-width:3px}"
        }
      </style>
    </defs>
    <g id="tables_svg__tables">
      <path
        d="M81.56 10.86v25c0 2.76-2.24 5-5 5h-70c-2.76 0-5-2.24-5-5v-25zM11.56 40.86h9v9h-9zM61.56 40.86h9v9h-9zM1.56 30.86h80M0 26.93h80M52.14 1.5l-4.68 9.36h-9.5L33.28 1.5z"
        className="tables_svg__cls-1"
      />
    </g>
  </svg>
);
export default SvgTables;
