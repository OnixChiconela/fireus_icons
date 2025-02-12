import * as React from "react";
const SvgCasualDining = ({ title, titleId, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    id="casual-dining_svg__Layer_2"
    data-name="Layer 2"
    viewBox="0 0 100 62.5"
    width="1em"
    height="1em"
    aria-labelledby={titleId}
    {...props}
  >
    {title ? <title id={titleId}>{title}</title> : null}
    <defs>
      <style>
        {
          ".casual-dining_svg__cls-1{fill:none;stroke:#000;stroke-miterlimit:10;stroke-width:3px}"
        }
      </style>
    </defs>
    <g id="casual-dining_svg__casual_dining" data-name="casual-dining">
      <rect
        width={59}
        height={59}
        x={20}
        y={2}
        className="casual-dining_svg__cls-1"
        rx={5.08}
        ry={5.08}
      />
      <path
        d="M1.5 31h5.2v27.73c0 .98-.8 1.77-1.77 1.77H1.5V31ZM1.5 1.5H3c2.76 0 5 2.24 5 5v23.09C8 30.37 7.37 31 6.59 31H1.5V1.5ZM98.5 13.83V.5M94.67 13.83V.5M90.83 13.83V.5M87 13.83V.5M87 14.57h11.5v2.33c0 1.99-1.61 3.6-3.6 3.6h-4.3c-1.99 0-3.6-1.61-3.6-3.6v-2.33ZM89.56 26.43h6.39V58a2.5 2.5 0 0 1-2.5 2.5h-1.39a2.5 2.5 0 0 1-2.5-2.5V26.43ZM92.11 20.5h1.28v5.93h-1.28z"
        className="casual-dining_svg__cls-1"
      />
      <ellipse
        cx={92.75}
        cy={56.8}
        className="casual-dining_svg__cls-1"
        rx={0.64}
        ry={0.74}
      />
      <rect
        width={40}
        height={40}
        x={30}
        y={12}
        className="casual-dining_svg__cls-1"
        rx={6.22}
        ry={6.22}
      />
    </g>
  </svg>
);
export default SvgCasualDining;
