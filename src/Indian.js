import * as React from "react";
const SvgIndian = ({ title, titleId, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    id="indian_svg__Layer_2"
    data-name="Layer 2"
    viewBox="0 0 90.55 127.17"
    width="1em"
    height="1em"
    aria-labelledby={titleId}
    {...props}
  >
    {title ? <title id={titleId}>{title}</title> : null}
    <defs>
      <style>
        {
          ".indian_svg__cls-1{fill:none;stroke:#000;stroke-miterlimit:10;stroke-width:3px}"
        }
      </style>
    </defs>
    <g id="indian_svg__indian">
      <text
        style={{
          fontFamily: "MontserratRoman-Bold,Montserrat",
          fontSize: 14,
          fontVariationSettings: "&quot",
          fontWeight: 700,
        }}
        transform="translate(18.27 123.54)"
      >
        <tspan x={0} y={0}>
          {"Indian"}
        </tspan>
      </text>
      <path
        d="M61.5 40.82v.44c0 12.79-8.41 23.61-20 27.25-2.7.85-5.58 1.31-8.56 1.31h-2.88C14.29 69.82 1.5 57.03 1.5 41.26v-.44z"
        className="indian_svg__cls-1"
      />
      <path
        d="M59.19 40.82H3.81c.6-1.57 2.03-2.67 3.69-2.67.82 0 1.59.27 2.23.74.54-1.69 2.02-2.9 3.77-2.9 1.46 0 2.73.84 3.42 2.1.7-.63 1.6-1.02 2.58-1.02s1.88.39 2.58 1.02c.69-1.26 1.96-2.1 3.42-2.1.82 0 1.59.27 2.23.73.54-1.69 2.02-2.9 3.77-2.9 1.46 0 2.73.84 3.42 2.1.7-.63 1.6-1.02 2.58-1.02 1.75 0 3.23 1.22 3.77 2.91.07-.05.15-.11.23-.16.59-.37 1.27-.58 2-.58.98 0 1.88.39 2.58 1.02.69-1.26 1.96-2.1 3.42-2.1 1.75 0 3.23 1.21 3.77 2.9.64-.47 1.41-.74 2.23-.74 1.66 0 3.09 1.1 3.69 2.67Z"
        className="indian_svg__cls-1"
      />
      <path
        d="m86.45 50.94 1.24 10.24a7.107 7.107 0 0 1-5.77 7.84l-1.04.19c-2.23.41-4.5.48-6.75.24l-12.27-1.36a21.7 21.7 0 0 0-4.7 0l-15.65 1.74c0-.79.5-1.46 1.23-1.73 10.95-4 18.77-14.5 18.77-26.83v-.44h-1.22c-.63 0-1.19-.35-1.54-.88-.73-1.09-1.91-1.79-3.24-1.79-.33 0-.65.04-.96.13-.72.19-1.47-.04-1.91-.64-.73-1-1.86-1.64-3.14-1.64-.97 0-1.86.37-2.55 1-.57.51-1.34.65-2.05.36-.44-.18-.91-.27-1.4-.27h-.09c-1.04.02-1.91-.76-1.91-1.8v-6.6c0-3.16.97-6.24 2.78-8.83l2.67-3.81c1.02-1.45 2.38-2.63 3.96-3.42l3.14-1.58c1.6-.8 3.08-1.82 4.41-3.02L63 3.92a9.23 9.23 0 0 1 10.02-1.56l3.55 1.61c1.28.58 2.46 1.35 3.51 2.28l4.95 4.4a5.56 5.56 0 0 1 1.72 5.41l-1.45 6.27a9.4 9.4 0 0 0 .94 6.67l1.74 3.14a8.37 8.37 0 0 1 .88 5.74L86.5 49.37c-.11.53-.13 1.07-.07 1.6Z"
        className="indian_svg__cls-1"
      />
      <path
        d="M57.87 62.49s13.74-14.32 13.27-30.35"
        className="indian_svg__cls-1"
      />
      <circle cx={65} cy={14.32} r={0.5} className="indian_svg__cls-1" />
      <circle cx={48.6} cy={24.43} r={0.5} className="indian_svg__cls-1" />
      <circle cx={79.6} cy={25.43} r={0.5} className="indian_svg__cls-1" />
      <circle cx={78.6} cy={11.43} r={0.5} className="indian_svg__cls-1" />
      <circle cx={64.6} cy={36.43} r={0.5} className="indian_svg__cls-1" />
      <circle cx={54.6} cy={64.43} r={0.5} className="indian_svg__cls-1" />
      <circle cx={78.6} cy={53.43} r={0.5} className="indian_svg__cls-1" />
    </g>
  </svg>
);
export default SvgIndian;
