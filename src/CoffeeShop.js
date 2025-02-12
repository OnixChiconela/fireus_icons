import * as React from "react";
const SvgCoffeeShop = ({ title, titleId, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    id="coffee-shop_svg__Layer_2"
    data-name="Layer 2"
    viewBox="0 0 80.27 82.65"
    width="1em"
    height="1em"
    aria-labelledby={titleId}
    {...props}
  >
    {title ? <title id={titleId}>{title}</title> : null}
    <defs>
      <style>
        {
          ".coffee-shop_svg__cls-1,.coffee-shop_svg__cls-2{fill:none;stroke:#000;stroke-miterlimit:10;stroke-width:3px}.coffee-shop_svg__cls-2{stroke-linecap:round}"
        }
      </style>
    </defs>
    <g id="coffee-shop_svg__coffee_shop" data-name="coffee-shop">
      <path
        d="M66.8 81.15H13.47l-11.7-8.77c-.52-.39-.25-1.23.41-1.23h75.91c.66 0 .93.83.41 1.23zM69.01 33.83l-.29 1.48-4.8 24.31c-.19.96-.46 1.87-.82 2.74-2.1 5.25-6.98 8.79-12.52 8.79H31.15c-6.19 0-11.61-4.44-13.18-10.83l-6.51-26.37c-.42-1.67.77-3.3 2.39-3.3h52.74c1.57 0 2.75 1.55 2.42 3.18Z"
        className="coffee-shop_svg__cls-1"
      />
      <path
        d="M78.64 49.15c0 7.18-5.82 13-13 13-.87 0-1.72-.09-2.54-.25.36-.81.63-1.67.82-2.57l4.8-22.81c5.69 1.38 9.92 6.51 9.92 12.63Z"
        className="coffee-shop_svg__cls-1"
      />
      <path
        d="M29.37 1.66c1.79 3.4 1.75 6.12 1.35 8.02-.43 2.02-1.23 2.94-1.57 4.92-.53 3.06.6 5.46 1.66 7.03M42.8 1.5c1.79 3.4 1.75 6.12 1.35 8.02-.43 2.02-1.23 2.94-1.57 4.92-.53 3.06.6 5.46 1.66 7.03"
        className="coffee-shop_svg__cls-2"
      />
      <path
        d="m68.03 13.24-7.59 17.41h-5.63l-.77-.3 6.82-19.89c.71-2.04 2.97-3.1 4.99-2.31l.06.02c2.02.79 2.98 3.09 2.12 5.07Z"
        className="coffee-shop_svg__cls-1"
      />
    </g>
  </svg>
);
export default SvgCoffeeShop;
