import * as React from "react";
const SvgDontSmoke = ({ title, titleId, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    id="dont-smoke_svg__Layer_2"
    data-name="Layer 2"
    viewBox="0 0 81.8 83.36"
    width="1em"
    height="1em"
    aria-labelledby={titleId}
    {...props}
  >
    {title ? <title id={titleId}>{title}</title> : null}
    <defs>
      <style>
        {
          ".dont-smoke_svg__cls-1{fill:none;stroke:#000;stroke-miterlimit:10;stroke-width:3px}"
        }
      </style>
    </defs>
    <g id="dont-smoke_svg__dont-smoke">
      <path
        d="M9.65 41.93v21M47.41 42.93h27.56c2.86 0 5.18 2.32 5.18 5.18v7.64c0 2.86-2.32 5.18-5.18 5.18H20.15v-18h16.58M47.41 42.93H36.73M13.9 17.43c1.09-.7 2.37-1.18 3.75-1.39.09-.01.18-.03.27-.04a10.592 10.592 0 0 1 2.72.04c-.33-.98-.5-2.02-.5-3.11 0-2.76 1.12-5.26 2.93-7.07a9.97 9.97 0 0 1 7.07-2.93c1.56 0 3.04.36 4.35 1h3.08c6.94 0 12.57 5.63 12.57 12.57a9.426 9.426 0 0 1-9.43 9.43H28.14c-.09 0-.19 0-.28.01a8 8 0 0 0-7.45 5.91M10.15 31.93v-8c0-2.55 1.35-4.83 3.44-6.29.1-.07.21-.14.31-.21M65.68 66.94l6.57 6.71 8.48 8.66M35.97 36.65l-5.18-5.28M11.22 11.4 1.07 1.05M20.15 52.47v.56l-.28-.28z"
        className="dont-smoke_svg__cls-1"
      />
    </g>
  </svg>
);
export default SvgDontSmoke;
