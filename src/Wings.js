import * as React from "react";
const SvgWings = ({ title, titleId, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    id="wings_svg__Layer_2"
    data-name="Layer 2"
    viewBox="0 0 81.43 71"
    width="1em"
    height="1em"
    aria-labelledby={titleId}
    {...props}
  >
    {title ? <title id={titleId}>{title}</title> : null}
    <defs>
      <style>
        {
          ".wings_svg__cls-1,.wings_svg__cls-2{fill:none;stroke:#000;stroke-miterlimit:10;stroke-width:3px}.wings_svg__cls-2{stroke-linecap:round}"
        }
      </style>
    </defs>
    <g id="wings_svg__wings">
      <path
        d="M34.71 30.18 47 6.22l.51-.93c1.31-2.35 3.67-3.78 6.22-3.78 1.32 0 2.62.39 3.75 1.13L74.69 13.3c0 4.95-9.16 5.95-13.41 4.08l-1.1-.48-4.43 18.86h-6.06l1.79 11.67c.4 2.59.29 5.24-.3 7.78l-.16.69c-.8 3.43-2.44 6.59-4.85 8.89l-.05.05c-.8.76-3.54 2.14-2.54 1.96M60.17 16.89l-4.42-3.14"
        className="wings_svg__cls-2"
      />
      <path
        d="m79.69 35.75-5 32.56h-20l-2.61-16.97-2.39-15.59z"
        className="wings_svg__cls-1"
      />
      <ellipse
        cx={15.69}
        cy={20.03}
        className="wings_svg__cls-1"
        rx={1}
        ry={1.12}
      />
      <ellipse
        cx={13.69}
        cy={34.62}
        className="wings_svg__cls-1"
        rx={1}
        ry={1.12}
      />
      <ellipse
        cx={24.69}
        cy={35.75}
        className="wings_svg__cls-1"
        rx={1}
        ry={1.12}
      />
      <ellipse
        cx={37.69}
        cy={59.33}
        className="wings_svg__cls-1"
        rx={1}
        ry={1.12}
      />
      <path
        d="M56.99 30.45c-4.3-1.45-6.3-4.81-6.3-4.81"
        className="wings_svg__cls-2"
      />
      <ellipse
        cx={64.69}
        cy={51.47}
        className="wings_svg__cls-1"
        rx={7}
        ry={7.86}
      />
      <path
        d="m45.68 65.2-3.64 2.36h0c-5.41 3.51-12.29 2.16-16.33-3.2L5.32 37.25C1.85 32.63.53 26.3 2.25 20.57c1.16-3.87 3.54-7.3 6.93-9.5h0c7.41-4.81 16.89-1.95 21.17 6.37l3.4 10.61 3.92 15.56"
        className="wings_svg__cls-2"
      />
    </g>
  </svg>
);
export default SvgWings;
