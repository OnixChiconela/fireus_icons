import * as React from "react";
const SvgPaidParking = ({ title, titleId, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    id="paid-parking_svg__Layer_2"
    data-name="Layer 2"
    viewBox="0 0 74 93.5"
    width="1em"
    height="1em"
    aria-labelledby={titleId}
    {...props}
  >
    {title ? <title id={titleId}>{title}</title> : null}
    <defs>
      <style>
        {
          ".paid-parking_svg__cls-1{fill:none;stroke:#000;stroke-linecap:round;stroke-miterlimit:10;stroke-width:3px}"
        }
      </style>
    </defs>
    <g id="paid-parking_svg__paid-parking">
      <path
        d="M72.5 36.21c0 10.54-4.8 30.48-12.39 46.28H13.89C6.3 66.69 1.5 46.75 1.5 36.21 1.5 17.04 17.39 1.5 37 1.5s35.5 15.54 35.5 34.71Z"
        className="paid-parking_svg__cls-1"
      />
      <path
        d="M62.7 37.7H10.42c1.45-15.53 12.6-27.6 26.14-27.6S61.25 22.17 62.7 37.7ZM37 37.7l-8.77-17.19"
        className="paid-parking_svg__cls-1"
      />
      <ellipse
        cx={37}
        cy={60.32}
        className="paid-parking_svg__cls-1"
        rx={7.89}
        ry={8.15}
      />
      <path d="M37 82.95V92" className="paid-parking_svg__cls-1" />
    </g>
  </svg>
);
export default SvgPaidParking;
