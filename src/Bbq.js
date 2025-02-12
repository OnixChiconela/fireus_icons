import * as React from "react";
const SvgBbq = ({ title, titleId, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    id="BBQ_svg__Layer_2"
    data-name="Layer 2"
    viewBox="0 0 92 75.5"
    width="1em"
    height="1em"
    aria-labelledby={titleId}
    {...props}
  >
    {title ? <title id={titleId}>{title}</title> : null}
    <defs>
      <style>
        {
          ".BBQ_svg__cls-1,.BBQ_svg__cls-2{fill:none;stroke:#000;stroke-miterlimit:10;stroke-width:3px}.BBQ_svg__cls-2{stroke-linecap:round}"
        }
      </style>
    </defs>
    <g id="BBQ_svg__BBQ">
      <path
        d="M31 50.5 23.5 73M62 50.5 68.5 74M46 54.5V71M26 2.49c4.41 3.18 5.69 6.27 6 8.56.34 2.44-.45 3.76 0 6.11.69 3.64 3.59 5.94 6 7.34M38.35 1.5c4.41 3.18 5.69 6.27 6 8.56.34 2.44-.45 3.76 0 6.11.69 3.64 3.59 5.94 6 7.34M50.35 1.5c4.41 3.18 5.69 6.27 6 8.56.34 2.44-.45 3.76 0 6.11.69 3.64 3.59 5.94 6 7.34"
        className="BBQ_svg__cls-2"
      />
      <path
        d="M86 14.5c0 21.17-17.16 38.33-38.33 38.33h-3.33c-21.17 0-38.33-17.16-38.33-38.33M26.5 64h39M7.67 24.84H0M92 24.84h-7.67M4 15h27M88 15H56.5"
        className="BBQ_svg__cls-1"
      />
    </g>
  </svg>
);
export default SvgBbq;
