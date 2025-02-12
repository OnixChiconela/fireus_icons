import * as React from "react";
const SvgAddReus = ({ title, titleId, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    id="add-reus_svg__Layer_2"
    data-name="Layer 2"
    viewBox="0 0 102 92"
    width="1em"
    height="1em"
    aria-labelledby={titleId}
    {...props}
  >
    {title ? <title id={titleId}>{title}</title> : null}
    <defs>
      <style>
        {
          ".add-reus_svg__cls-1{fill:none;stroke:#000;stroke-miterlimit:10;stroke-width:3px}"
        }
      </style>
    </defs>
    <g id="add-reus_svg__add-reus">
      <path
        d="M11.5 21.5h80v59h-80zM1.5 1.5h99v20h-99zM50.5 31.5v40M31.5 51.5h40M1.5 80.5h99v10h-99z"
        className="add-reus_svg__cls-1"
      />
    </g>
  </svg>
);
export default SvgAddReus;
