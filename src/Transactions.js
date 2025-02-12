import * as React from "react";
const SvgTransactions = ({ title, titleId, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    id="transactions_svg__Layer_2"
    data-name="Layer 2"
    viewBox="0 0 84.23 83.99"
    width="1em"
    height="1em"
    aria-labelledby={titleId}
    {...props}
  >
    {title ? <title id={titleId}>{title}</title> : null}
    <defs>
      <style>
        {
          ".transactions_svg__cls-1{fill:none;stroke:#000;stroke-miterlimit:10;stroke-width:3px}"
        }
      </style>
    </defs>
    <g id="transactions_svg__transactions">
      <path
        d="M82.08 82.49h-80l4.1-12.31c3.9-11.71 5.9-23.98 5.9-36.33V2.49l9.5 5 9.96-5 10.12 5 9.8-5 10.2 5 9.42-5v29.6c0 13.49 2.38 26.88 7.02 39.55zM22.08 22.49h40M22.08 32.49h40M22.08 42.49h30M22.08 52.49h30"
        className="transactions_svg__cls-1"
      />
    </g>
  </svg>
);
export default SvgTransactions;
