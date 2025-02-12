import * as React from "react";
const SvgReservations = ({ title, titleId, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    id="reservations_svg__Layer_2"
    data-name="Layer 2"
    viewBox="0 0 62.64 82.52"
    width="1em"
    height="1em"
    aria-labelledby={titleId}
    {...props}
  >
    {title ? <title id={titleId}>{title}</title> : null}
    <defs>
      <style>
        {
          ".reservations_svg__cls-1{fill:none;stroke:#000;stroke-linecap:round;stroke-miterlimit:10;stroke-width:3px}"
        }
      </style>
    </defs>
    <g id="reservations_svg__reservations">
      <path
        d="M61.14 17.21v58.05c0 3.18-2.58 5.77-5.77 5.77H7.27c-3.18 0-5.77-2.58-5.77-5.77V17.21c0-3.18 2.58-5.77 5.77-5.77h4.17v9.94H51.2v-9.94h4.17c3.18 0 5.77 2.58 5.77 5.77Z"
        className="reservations_svg__cls-1"
      />
      <path
        d="M51.2 11.44v9.94H11.44v-9.94h9.94V7.27a5.76 5.76 0 0 1 5.77-5.77h8.35a5.76 5.76 0 0 1 5.77 5.77v4.17h9.94Z"
        className="reservations_svg__cls-1"
      />
      <circle
        cx={11.44}
        cy={31.32}
        r={0.99}
        className="reservations_svg__cls-1"
      />
      <path d="M20.39 31.32h26.83" className="reservations_svg__cls-1" />
      <circle
        cx={11.44}
        cy={41.26}
        r={0.99}
        className="reservations_svg__cls-1"
      />
      <path d="M20.39 41.26h26.83" className="reservations_svg__cls-1" />
      <circle
        cx={11.44}
        cy={51.2}
        r={0.99}
        className="reservations_svg__cls-1"
      />
      <path d="M20.39 51.2h20.87" className="reservations_svg__cls-1" />
      <circle
        cx={31.32}
        cy={11.44}
        r={1.99}
        className="reservations_svg__cls-1"
      />
    </g>
  </svg>
);
export default SvgReservations;
