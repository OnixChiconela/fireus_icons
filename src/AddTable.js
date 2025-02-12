import * as React from "react";
const SvgAddTable = ({ title, titleId, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    id="add-table_svg__Layer_2"
    data-name="Layer 2"
    viewBox="0 0 83 71.5"
    width="1em"
    height="1em"
    aria-labelledby={titleId}
    {...props}
  >
    {title ? <title id={titleId}>{title}</title> : null}
    <defs>
      <style>
        {
          ".add-table_svg__cls-1{fill:none;stroke:#000;stroke-miterlimit:10;stroke-width:3px}"
        }
      </style>
    </defs>
    <g id="add-table_svg__add-table">
      <path
        d="M1.5 30h80v26.62c0 1.87-1.51 3.38-3.38 3.38H4.88c-1.87 0-3.38-1.51-3.38-3.38V30Z"
        className="add-table_svg__cls-1"
      />
      <path
        d="M11.5 60h10v10h-10zM61.5 60h10v10h-10zM1.5 50h79M71.5 0v20M61.5 10h20"
        className="add-table_svg__cls-1"
      />
    </g>
  </svg>
);
export default SvgAddTable;
