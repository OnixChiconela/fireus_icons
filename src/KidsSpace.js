import * as React from "react";
const SvgKidsSpace = ({ title, titleId, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    id="kids-space_svg__Layer_2"
    data-name="Layer 2"
    viewBox="0 0 100.5 71"
    width="1em"
    height="1em"
    aria-labelledby={titleId}
    {...props}
  >
    {title ? <title id={titleId}>{title}</title> : null}
    <defs>
      <style>
        {
          ".kids-space_svg__cls-1{fill:none;stroke:#000;stroke-miterlimit:10;stroke-width:3px}"
        }
      </style>
    </defs>
    <g id="kids-space_svg__kids-space">
      <path
        d="M21.5 0v70M1.5 70V0M21.5 10.23c29.74-.17 42.89 22.02 47.69 33.42C72.94 52.58 80.5 59 90.73 60.18c.14.02 9.63-.18 9.77-.18M1.5 60H91M1.5 50h20M1.5 40h20M1.5 30H61M1.5 20h20M1.5 10h20M81.5 57v14"
        className="kids-space_svg__cls-1"
      />
    </g>
  </svg>
);
export default SvgKidsSpace;
