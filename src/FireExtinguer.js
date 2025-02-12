import * as React from "react";
const SvgFireExtinguer = ({ title, titleId, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    id="fire-extinguer_svg__Layer_2"
    data-name="Layer 2"
    viewBox="0 0 52 89.33"
    width="1em"
    height="1em"
    aria-labelledby={titleId}
    {...props}
  >
    {title ? <title id={titleId}>{title}</title> : null}
    <defs>
      <style>
        {
          ".fire-extinguer_svg__cls-1{fill:none;stroke:#000;stroke-miterlimit:10;stroke-width:3px}"
        }
      </style>
    </defs>
    <g id="fire-extinguer_svg__fire-extinguer">
      <path
        d="M50.5 32.38v55.45h-40V32.38c0-1.89.47-3.78 1.5-5.44 0 0 .01-.02.02-.03 3.56-5.7 10.5-9.57 18.48-9.57s14.92 3.87 18.48 9.57c0 0 .01.02.02.03 1.03 1.67 1.5 3.55 1.5 5.44Z"
        className="fire-extinguer_svg__cls-1"
      />
      <path
        d="M1.5 78.33V35.06c0-6.1 1.84-12.12 5.53-16.98C9.42 14.94 14.5 9.84 25.5 7.84M30.5 16.83v-5M10.5 67.83H.5"
        className="fire-extinguer_svg__cls-1"
      />
      <circle cx={30.5} cy={7.83} r={4} className="fire-extinguer_svg__cls-1" />
      <path
        d="M34.5 7.83h6M50.5 13.83l-10-2v-8l10-2z"
        className="fire-extinguer_svg__cls-1"
      />
      <path
        d="m16.58 1.8 9 5"
        style={{
          fill: "none",
          stroke: "#000",
          strokeMiterlimit: 10,
          strokeWidth: 3,
          strokeLinecap: "round",
        }}
      />
    </g>
  </svg>
);
export default SvgFireExtinguer;
