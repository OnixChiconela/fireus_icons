import * as React from "react";
const SvgBakery = ({ title, titleId, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    id="bakery_svg__Layer_2"
    data-name="Layer 2"
    viewBox="0 0 103 78.94"
    width="1em"
    height="1em"
    aria-labelledby={titleId}
    {...props}
  >
    {title ? <title id={titleId}>{title}</title> : null}
    <defs>
      <style>
        {
          ".bakery_svg__cls-1,.bakery_svg__cls-2{fill:none;stroke:#000;stroke-miterlimit:10;stroke-width:3px}.bakery_svg__cls-2{stroke-linecap:round}"
        }
      </style>
    </defs>
    <g id="bakery_svg__bakery">
      <path
        d="M1.5 48.44h100v11.91c0 4.46-3.63 8.09-8.09 8.09H9.59c-4.46 0-8.09-3.63-8.09-8.09V48.44Z"
        className="bakery_svg__cls-1"
      />
      <rect
        width={60}
        height={9}
        x={21}
        y={68.44}
        className="bakery_svg__cls-1"
        rx={3.52}
        ry={3.52}
      />
      <path
        d="M61 39.68v4c0 2.63-2.13 4.76-4.76 4.76H18.76c-2.63 0-4.76-2.13-4.76-4.76v-4c0-6.21 5.03-11.24 11.24-11.24h24.52c6.21 0 11.24 5.03 11.24 11.24Z"
        className="bakery_svg__cls-1"
      />
      <path
        d="M88 19.66v18.87c0 1.48-.43 2.88-1.21 4.14-2.09 3.41-6.69 5.77-12.01 5.77H61v-7.5c1-4.5-4.48-12.5-10-12.5v-10h35.38c.89 0 1.62.54 1.62 1.22ZM23.56 28.62l1.59 4.02c.39.98 1.46 1.09 1.96.19l2.45-4.39M34.12 28.44l1.18 3.75c.3.96 1.55 1.19 2.18.41l3.73-4.65M43.91 29.3l1.18 3.75c.3.96 1.55 1.19 2.18.41L51 28.81"
        className="bakery_svg__cls-1"
      />
      <path
        d="M56.39 1.5c1.36 2.28 1.39 4.07 1.15 5.32-.26 1.33-.82 1.91-1.02 3.21-.31 2.01.55 3.61 1.35 4.68M66.06 1.69c1.36 2.28 1.39 4.07 1.15 5.32-.26 1.33-.82 1.91-1.02 3.21-.31 2.01.55 3.61 1.35 4.68M76.77 1.79c1.36 2.28 1.39 4.07 1.15 5.32-.26 1.33-.82 1.91-1.02 3.21-.31 2.01.55 3.61 1.35 4.68"
        className="bakery_svg__cls-2"
      />
      <path
        d="M96 32.94c0 4.73-3.93 8.7-9.21 9.73.93-1.26 1.45-2.66 1.45-4.14V23.57c4.53 1.42 7.76 5.08 7.76 9.37Z"
        className="bakery_svg__cls-1"
      />
    </g>
  </svg>
);
export default SvgBakery;
