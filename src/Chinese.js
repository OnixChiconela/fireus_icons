import * as React from "react";
const SvgChinese = ({ title, titleId, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    id="chinese_svg__Layer_2"
    data-name="Layer 2"
    viewBox="0 0 82.5 101"
    width="1em"
    height="1em"
    aria-labelledby={titleId}
    {...props}
  >
    {title ? <title id={titleId}>{title}</title> : null}
    <defs>
      <style>
        {
          ".chinese_svg__cls-1,.chinese_svg__cls-2,.chinese_svg__cls-3,.chinese_svg__cls-4{fill:none;stroke:#000;stroke-miterlimit:10}.chinese_svg__cls-1,.chinese_svg__cls-3{stroke-width:2px}.chinese_svg__cls-1,.chinese_svg__cls-4{stroke-linecap:round}.chinese_svg__cls-2,.chinese_svg__cls-4{stroke-width:3px}"
        }
      </style>
    </defs>
    <g id="chinese_svg__chinese">
      <path
        d="M31 43.66h50V99.5H31zM66 3.03v16.71H16V3.03c0-.84.6-1.53 1.34-1.53h47.32c.74 0 1.34.68 1.34 1.53Z"
        className="chinese_svg__cls-2"
      />
      <path
        d="m35.88 67.43 41 14.82M45.18 53.94 75.6 88.6"
        className="chinese_svg__cls-4"
      />
      <path d="M65.88 49.2h11M34.88 93.64h11" className="chinese_svg__cls-1" />
      <path
        d="M31 43.66V99.5H1.5V43.66l14.63-23.72.12-.21z"
        className="chinese_svg__cls-2"
      />
      <path
        d="M80.93 43.66H31.02s-.02 0-.03-.02l-14.6-23.29c-.16-.26 0-.63.28-.63h49.31s.02 0 .03.02l14.95 23.85s0 .06-.03.06ZM16 19.73v70.08M2 99.5l14-11.4M31 99.5 16 88.1"
        className="chinese_svg__cls-2"
      />
      <rect
        width={34}
        height={6.84}
        x={25}
        y={7.2}
        className="chinese_svg__cls-2"
        rx={3}
        ry={3}
      />
      <path
        d="M36 24.59h1v1.14h-1zM31 24.59h1v1.14h-1z"
        className="chinese_svg__cls-3"
      />
    </g>
  </svg>
);
export default SvgChinese;
