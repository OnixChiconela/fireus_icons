import * as React from "react";
const SvgDelivery = ({ title, titleId, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    id="delivery_svg__Layer_2"
    data-name="Layer 2"
    viewBox="0 0 83 85"
    width="1em"
    height="1em"
    aria-labelledby={titleId}
    {...props}
  >
    {title ? <title id={titleId}>{title}</title> : null}
    <defs>
      <style>
        {
          ".delivery_svg__cls-1{fill:none;stroke:#000;stroke-miterlimit:10;stroke-width:3px}"
        }
      </style>
    </defs>
    <g id="delivery_svg__delivery">
      <path
        d="M11.5 23.5h60v60h-60zM21.5 1.5h60v12h-60z"
        className="delivery_svg__cls-1"
      />
      <path
        d="M50.5 58.06 41 72.63l-9.5-14.57h5V33.5h9v24.56zM1.5 33.5h10v40h-10zM71.5 33.5h10v41h-10z"
        className="delivery_svg__cls-1"
      />
    </g>
  </svg>
);
export default SvgDelivery;
