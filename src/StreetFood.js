import * as React from "react";
const SvgStreetFood = ({ title, titleId, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    id="street_food_svg__Layer_2"
    data-name="Layer 2"
    viewBox="0 0 80.02 79"
    width="1em"
    height="1em"
    aria-labelledby={titleId}
    {...props}
  >
    {title ? <title id={titleId}>{title}</title> : null}
    <defs>
      <style>
        {
          ".street_food_svg__cls-1,.street_food_svg__cls-3{stroke:#000;stroke-miterlimit:10;stroke-width:3px;fill:none}.street_food_svg__cls-3{stroke-linecap:round}"
        }
      </style>
    </defs>
    <g id="street_food_svg__street_food" data-name="street food">
      <path
        d="M70.8 71.5H8.76a7.26 7.26 0 0 1-7.26-7.26V48.22c0-3.71 3.01-6.72 6.72-6.72h58.44c2.89 0 5.46 1.85 6.38 4.59l5.09 15.26c1.66 4.99-2.05 10.15-7.31 10.15ZM11.5 40.5v-29M60.88 40.8v-29"
        className="street_food_svg__cls-1"
      />
      <rect
        width={70}
        height={11}
        x={1.5}
        y={1.5}
        className="street_food_svg__cls-1"
        rx={5.38}
        ry={5.38}
      />
      <circle cx={16.5} cy={71.5} r={6} className="street_food_svg__cls-1" />
      <path d="M16.5 77.5v-12" className="street_food_svg__cls-1" />
      <circle cx={70.5} cy={72.5} r={2} className="street_food_svg__cls-1" />
      <path
        d="M41.5 45.5h20M68 58.5h8.5M68 53.5h7M68 63.5h10"
        className="street_food_svg__cls-3"
      />
      <path d="M42.5 28.5h18v12h-18z" className="street_food_svg__cls-1" />
      <path
        d="M9 31.5c.83 0 1.5.67 1.5 1.5v7.5h-3V33c0-.83.67-1.5 1.5-1.5Z"
        style={{
          stroke: "#000",
          strokeMiterlimit: 10,
          strokeWidth: 3,
          fill: "#fff",
        }}
      />
    </g>
  </svg>
);
export default SvgStreetFood;
