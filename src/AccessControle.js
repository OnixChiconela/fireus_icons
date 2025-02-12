import * as React from "react";
const SvgAccessControle = ({ title, titleId, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    id="access-controle_svg__Layer_2"
    data-name="Layer 2"
    viewBox="0 0 63 102.59"
    width="1em"
    height="1em"
    aria-labelledby={titleId}
    {...props}
  >
    {title ? <title id={titleId}>{title}</title> : null}
    <defs>
      <style>
        {
          ".access-controle_svg__cls-1{fill:none;stroke:#000;stroke-miterlimit:10;stroke-width:3px}"
        }
      </style>
    </defs>
    <g id="access-controle_svg__access-controle">
      <rect
        width={60}
        height={70}
        x={1.5}
        y={31.09}
        className="access-controle_svg__cls-1"
        rx={4.26}
        ry={4.26}
      />
      <path
        d="M21.5 21.09h19v10h-19zM30 69.09h3c10.21 0 18.5 8.29 18.5 18.5v1.5h-40v-1.5c0-10.21 8.29-18.5 18.5-18.5Z"
        className="access-controle_svg__cls-1"
      />
      <ellipse
        cx={31.5}
        cy={53.09}
        className="access-controle_svg__cls-1"
        rx={9}
        ry={10}
      />
      <path
        d="m1.5 1.09 21 22M61.5 1.09l-21 20"
        className="access-controle_svg__cls-1"
      />
    </g>
  </svg>
);
export default SvgAccessControle;
