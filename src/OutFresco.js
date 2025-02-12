import * as React from "react";
const SvgOutFresco = ({ title, titleId, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    id="out-fresco_svg__Layer_2"
    data-name="Layer 2"
    viewBox="0 0 83 81.5"
    width="1em"
    height="1em"
    aria-labelledby={titleId}
    {...props}
  >
    {title ? <title id={titleId}>{title}</title> : null}
    <defs>
      <style>
        {
          ".out-fresco_svg__cls-1{fill:none;stroke:#000;stroke-miterlimit:10;stroke-width:3px}"
        }
      </style>
    </defs>
    <g id="out-fresco_svg__out-fresco">
      <path
        d="M41.5 81.5v-60M1.5 31v50.5M21.5 81.5v-21M1.5 61.5H25M81 31v50.5M61 81.5v-21M81 61.5H57.5"
        className="out-fresco_svg__cls-1"
      />
      <path
        d="M21.5 51.5h40"
        style={{
          fill: "none",
          stroke: "#000",
          strokeMiterlimit: 10,
          strokeWidth: 3,
          strokeLinecap: "round",
        }}
      />
      <path
        d="M81.5 21.5h-80c0-5.52 2.24-10.52 5.86-14.14S15.98 1.5 21.5 1.5h40c11.05 0 20 8.95 20 20Z"
        className="out-fresco_svg__cls-1"
      />
    </g>
  </svg>
);
export default SvgOutFresco;
