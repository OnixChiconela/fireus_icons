import * as React from "react";
const SvgBbqSmokehouse = ({ title, titleId, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    id="BBQ-Smokehouse_svg__Layer_2"
    data-name="Layer 2"
    viewBox="0 0 102 83"
    width="1em"
    height="1em"
    aria-labelledby={titleId}
    {...props}
  >
    {title ? <title id={titleId}>{title}</title> : null}
    <defs>
      <style>
        {
          ".BBQ-Smokehouse_svg__cls-1,.BBQ-Smokehouse_svg__cls-2{fill:none;stroke:#000;stroke-linejoin:round;stroke-width:3px}.BBQ-Smokehouse_svg__cls-2{stroke-linecap:round}"
        }
      </style>
    </defs>
    <g id="BBQ-Smokehouse_svg__BBQ_Smokehouse" data-name="BBQ-Smokehouse">
      <path
        d="M81.5 15.64v30.72c0 1.79-1.12 3.3-2.71 3.88-.44.17-.93.26-1.43.26H25.64c-2.24 0-4.06-1.77-4.13-4-.01-.05-.01-.09-.01-.14V15.64c0-2.29 1.85-4.14 4.14-4.14h51.72c2.29 0 4.14 1.85 4.14 4.14Z"
        className="BBQ-Smokehouse_svg__cls-1"
      />
      <path
        d="M100.5 45.5V56c0 1.93-1.57 3.5-3.5 3.5H70.5v-9h6.86c.5 0 .99-.09 1.43-.26a4.11 4.11 0 0 0 2.71-3.88V42H97c1.93 0 3.5 1.57 3.5 3.5ZM36 1.5c2.48 0 4.5 2.02 4.5 4.5v5.5h-9V6c0-2.48 2.02-4.5 4.5-4.5ZM31.5 50.5v32M70.5 50.5v32M31.5 71.5h39"
        className="BBQ-Smokehouse_svg__cls-1"
      />
      <circle cx={35.5} cy={21.5} r={4} className="BBQ-Smokehouse_svg__cls-1" />
      <circle cx={51.5} cy={21.5} r={4} className="BBQ-Smokehouse_svg__cls-1" />
      <circle cx={66.5} cy={21.5} r={4} className="BBQ-Smokehouse_svg__cls-1" />
      <path d="M35.5 35.5h31" className="BBQ-Smokehouse_svg__cls-2" />
      <path
        d="M81.5 41.5h-61M81.5 47.5h18"
        className="BBQ-Smokehouse_svg__cls-1"
      />
      <path
        d="M91.03 41.2V39M96.03 41.2V39M86.03 41.2V39M21.51 46.5H3.34c-1.02 0-1.84-.82-1.84-1.84v-1.31c0-1.02.82-1.84 1.84-1.84H21.5v4.86s0 .09.01.14ZM26.5 81.5h9M66.5 81.5h9"
        className="BBQ-Smokehouse_svg__cls-2"
      />
    </g>
  </svg>
);
export default SvgBbqSmokehouse;
