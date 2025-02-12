import * as React from "react";
const SvgMyReus = ({ title, titleId, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    id="my-reus_svg__Layer_2"
    data-name="Layer 2"
    viewBox="0 0 103 103"
    width="1em"
    height="1em"
    aria-labelledby={titleId}
    {...props}
  >
    {title ? <title id={titleId}>{title}</title> : null}
    <defs>
      <style>
        {
          ".my-reus_svg__cls-1{fill:none;stroke:#000;stroke-miterlimit:10;stroke-width:3px}"
        }
      </style>
    </defs>
    <g id="my-reus_svg__my-reus">
      <path d="M11.5 29.1h80v63.35h-80z" className="my-reus_svg__cls-1" />
      <path
        d="M21.5 47.2h32v28.96h-32zM61.5 47.2h20v45.25h-20zM1.5 11h100v18.1H1.5zM1.5 92.45h100v9.05H1.5zM21.5 1.5h9v9h-9z"
        className="my-reus_svg__cls-1"
      />
    </g>
  </svg>
);
export default SvgMyReus;
