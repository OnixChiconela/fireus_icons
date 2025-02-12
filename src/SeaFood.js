import * as React from "react";
const SvgSeaFood = ({ title, titleId, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    id="sea-food_svg__Layer_2"
    data-name="Layer 2"
    viewBox="0 0 91 84"
    width="1em"
    height="1em"
    aria-labelledby={titleId}
    {...props}
  >
    {title ? <title id={titleId}>{title}</title> : null}
    <defs>
      <style>
        {
          ".sea-food_svg__cls-1{stroke-width:2px}.sea-food_svg__cls-1,.sea-food_svg__cls-2,.sea-food_svg__cls-3{fill:none;stroke:#000;stroke-miterlimit:10}.sea-food_svg__cls-1,.sea-food_svg__cls-3{stroke-linecap:round}.sea-food_svg__cls-2,.sea-food_svg__cls-3{stroke-width:3px}"
        }
      </style>
    </defs>
    <g id="sea-food_svg__sea-food">
      <path
        d="M27 82.5c-12.15 0-25.5-11.4-25.5-22.37v-5.97c0-18.59 16.68-33.65 37.25-33.65h28.61l-.36 4"
        className="sea-food_svg__cls-2"
      />
      <path
        d="M67.36 20.5h14.57c4.18 0 7.57-3.06 7.57-6.84v-.37c0-2.14-.82-4.22-2.33-5.73-3.79-3.79-17.14.55-27.67 1.88-5.1.65-10.27-.38-14.77-2.87C41.37 4.71 37.87 2.5 37 1.5"
        className="sea-food_svg__cls-3"
      />
      <path
        d="M41 20.5h26.36c0 11.04-8.96 20-20 20H41v-20ZM41 40.5h-8.88C25.98 40.5 21 45.48 21 51.62v6.59c0 3.17 1.1 6.29 3.26 8.61 2.5 2.68 4.79 2.68 7.74 2.68"
        className="sea-food_svg__cls-2"
      />
      <path
        d="M22.53 23.85S21 29.5 21 33.5c0 5.1 3.19 10.32 3.19 10.32M6.84 36.78S8.61 44.5 11 47.5c3.85 4.82 9 6.2 10 6.1"
        className="sea-food_svg__cls-2"
      />
      <circle cx={51} cy={24.5} r={1} className="sea-food_svg__cls-2" />
      <path
        d="M30.5 69.5h6.08c.73 0 1.21.76.9 1.42l-2.32 4.83 2.99 4.48c.38.57 0 1.34-.68 1.4l-10.48.87M2.09 60.45s4.1 3.13 8.91 4.05c3.89.74 8.31-.64 11-1M13.06 77.88s5.18-1.02 8.94-3.38c2.51-1.57 3.61-4.09 5-6"
        className="sea-food_svg__cls-2"
      />
      <path
        d="M23.61 42.96s4.18 5.64 6.96 5.17M20.86 53.41S28 56.5 31 53.5M22.21 63.55s7.14-3.09 10.14-.09"
        className="sea-food_svg__cls-3"
      />
      <path
        d="M21.42 49.29s5.08 2.85 7.2 1.55M20.96 59.61s7.02.23 8.38-2.24"
        className="sea-food_svg__cls-1"
      />
    </g>
  </svg>
);
export default SvgSeaFood;
