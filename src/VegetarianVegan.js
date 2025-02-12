import * as React from "react";
const SvgVegetarianVegan = ({ title, titleId, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    id="vegetarian-vegan_svg__Layer_2"
    data-name="Layer 2"
    viewBox="0 0 86.38 92"
    width="1em"
    height="1em"
    aria-labelledby={titleId}
    {...props}
  >
    {title ? <title id={titleId}>{title}</title> : null}
    <defs>
      <style>
        {
          ".vegetarian-vegan_svg__cls-2,.vegetarian-vegan_svg__cls-3{fill:none;stroke:#000;stroke-miterlimit:10}.vegetarian-vegan_svg__cls-2{stroke-width:3px}.vegetarian-vegan_svg__cls-3{stroke-width:2px}"
        }
      </style>
    </defs>
    <g id="vegetarian-vegan_svg__vegetarian_vegan" data-name="vegetarian/vegan">
      <path
        d="M81.5 40.5v19.21c0 11.48-9.31 20.79-20.79 20.79H22.29C10.81 80.5 1.5 71.19 1.5 59.71V40.5zM21.5 80.5h40v5.38c0 2.55-2.07 4.62-4.62 4.62H26.12c-2.55 0-4.62-2.07-4.62-4.62V80.5ZM38.5 38.5c0 .69-.08 1.36-.22 2H6.02a8.94 8.94 0 0 1-1.52-5 9 9 0 0 1 10.2-8.92c.89-4.05 4.49-7.08 8.8-7.08a9 9 0 0 1 8.88 10.48 8.98 8.98 0 0 1 6.12 8.52Z"
        className="vegetarian-vegan_svg__cls-2"
      />
      <path
        d="M50.5 37.5c0 1.1-.29 2.12-.81 3H39.31c-.52-.88-.81-1.9-.81-3 0-3.31 2.69-6 6-6s6 2.69 6 6ZM74.53 28.67l-.97 1.13-2.33 2.71-3.71 4.32-2.33 2.7-.83.97H50.37l-.25-.16 9.35-21.37c1.49-3.4 5.67-4.65 8.78-2.63l4.99 3.25c3.08 2.01 3.69 6.28 1.29 9.08Z"
        className="vegetarian-vegan_svg__cls-2"
      />
      <path
        d="M78.5 36.5c0 1.49-.46 2.87-1.26 4H65.76c-.22-.31-.41-.63-.57-.97l8.37-9.73c2.86.89 4.94 3.55 4.94 6.7Z"
        className="vegetarian-vegan_svg__cls-3"
      />
      <path
        d="M75.5 36.5c0 2.21-1.79 4-4 4s-3.82-1.61-3.98-3.67l3.71-4.32c.09-.01.18-.01.27-.01 2.21 0 4 1.79 4 4Z"
        className="vegetarian-vegan_svg__cls-3"
      />
      <circle
        cx={71.5}
        cy={36.5}
        r={1}
        style={{
          fill: "none",
          stroke: "#000",
          strokeMiterlimit: 10,
        }}
      />
      <path
        d="m74.81 15.4-2.14 3.12-3.3-2.27 2.14-3.12 1.57 1.08zM60.33 19.73l5.28 3.62M68.35 34.74l-6.7-4.48M52.5 36.5l3 2"
        className="vegetarian-vegan_svg__cls-3"
      />
      <path
        d="m81 1-7.92 13.21M72 13V0M74.37 14.75l11.26-6.5"
        className="vegetarian-vegan_svg__cls-2"
      />
    </g>
  </svg>
);
export default SvgVegetarianVegan;
