import * as React from "react";
const SvgDonutShop = ({ title, titleId, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    id="donut-shop_svg__Layer_2"
    data-name="Layer 2"
    viewBox="0 0 82 82"
    width="1em"
    height="1em"
    aria-labelledby={titleId}
    {...props}
  >
    {title ? <title id={titleId}>{title}</title> : null}
    <defs>
      <style>
        {
          ".donut-shop_svg__cls-1,.donut-shop_svg__cls-2,.donut-shop_svg__cls-3{fill:none;stroke:#000;stroke-miterlimit:10}.donut-shop_svg__cls-1,.donut-shop_svg__cls-3{stroke-width:3px}.donut-shop_svg__cls-2{stroke-width:2px}.donut-shop_svg__cls-3{stroke-linecap:round}"
        }
      </style>
    </defs>
    <g id="donut-shop_svg__donut_shop" data-name="donut shop">
      <circle cx={41} cy={41} r={39.5} className="donut-shop_svg__cls-1" />
      <circle cx={41} cy={41} r={18.43} className="donut-shop_svg__cls-1" />
      <path
        d="M14.5 70.29s5.47-9.28 13.35-6.78 7.88 9.08 7.88 9.08 2.63 6.58 7.9 5.27c5.27-1.32 4.13-11.21 4.13-11.21s.8-4.9 6.23-4.75 5.43 4.88 5.43 4.88-.9 1.87 3.5 3.18 9.57-5.15 9.57-5.15"
        className="donut-shop_svg__cls-1"
      />
      <path
        d="M13.27 20.93A34.06 34.06 0 0 0 6.77 41M25.19 10.63A34.2 34.2 0 0 0 18.74 15"
        className="donut-shop_svg__cls-3"
      />
      <path
        d="M65.93 64.46a34.2 34.2 0 0 0 6.81-10.62"
        className="donut-shop_svg__cls-1"
      />
      <path
        d="m35.31 10.52 8.09 5.66M21.11 26.24l-2.77 9.48M60.7 30.65l4.94 8.56M54.47 11.62l1.6 9.75M10.41 43.95l8.09 5.66M40.33 66.68l1.24 6.04M55.96 49.66l6.53 7.41M64.83 43.86l9.85.58M19.12 54.9l-9.75 1.57M28.49 58.78l-6.01-.17M32.56 17.81h-9.87M76.01 24.4h-9.87"
        className="donut-shop_svg__cls-2"
      />
    </g>
  </svg>
);
export default SvgDonutShop;
