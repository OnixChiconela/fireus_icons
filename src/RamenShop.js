import * as React from "react";
const SvgRamenShop = ({ title, titleId, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    id="ramen_shop_svg__Layer_2"
    data-name="Layer 2"
    viewBox="0 0 83 86.92"
    width="1em"
    height="1em"
    aria-labelledby={titleId}
    {...props}
  >
    {title ? <title id={titleId}>{title}</title> : null}
    <defs>
      <style>
        {
          ".ramen_shop_svg__cls-1{stroke-width:2px}.ramen_shop_svg__cls-1,.ramen_shop_svg__cls-2,.ramen_shop_svg__cls-3{fill:none;stroke:#000;stroke-miterlimit:10}.ramen_shop_svg__cls-1,.ramen_shop_svg__cls-3{stroke-linecap:round}.ramen_shop_svg__cls-2,.ramen_shop_svg__cls-3{stroke-width:3px}"
        }
      </style>
    </defs>
    <g id="ramen_shop_svg__ramen_shop" data-name="ramen shop">
      <path
        d="M81.5 35.42V55.7c0 10.89-8.83 19.72-19.72 19.72H60.5v7.38c0 1.45-1.17 2.62-2.62 2.62H24.12c-1.45 0-2.62-1.17-2.62-2.62v-7.38h-.28C10.33 75.42 1.5 66.59 1.5 55.7V35.42zM1.5 45.42h80M2 49.42h80M45.5 35.42H8.46c-.87 0-1.24-1.11-.56-1.64l13.86-10.73c1.1-.85 2.63-.93 3.81-.18l10.42 6.57 3.49 2.2 6.01 3.78Z"
        className="ramen_shop_svg__cls-2"
      />
      <path
        d="M30.74 27.61c2.09-3.03 5.69-6.61 9.76-3.48 6.44 4.95 5.94 11.29 5.94 11.29"
        className="ramen_shop_svg__cls-2"
      />
      <path
        d="M39.5 31.42c0 .07 0 .15-.01.22L36 29.44c.37-.63.9-1.02 1.5-1.02 1.1 0 2 1.34 2 3Z"
        className="ramen_shop_svg__cls-2"
      />
      <path
        d="m81.5 5.42-33 22M77.56 1.5 51.68 31.55"
        className="ramen_shop_svg__cls-3"
      />
      <path
        d="M49.23 26.94c1.71 3.64 1.73 6.4 1.27 8.47M53.99 24.22c1.71 3.64 1.97 4.12 1.51 6.19-.49 2.21-1.6 2.84-2 5M58.99 22.22c1.71 3.64 1.59 6.6 1.14 8.68-.49 2.21-1.23 2.36-1.62 4.52M63.99 19.22c1.71 3.64 1.59 6.6 1.14 8.68-.49 2.21-1.32 3.23-1.72 5.39"
        className="ramen_shop_svg__cls-1"
      />
      <path
        d="M79.2 36.33c-.07-3.06-.95-7.2-5.21-6.87-6.74.51-9.28 5.16-9.28 5.16"
        className="ramen_shop_svg__cls-2"
      />
    </g>
  </svg>
);
export default SvgRamenShop;
