import * as React from "react";
const SvgCuban = ({ title, titleId, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    id="cuban_svg__Layer_2"
    data-name="Layer 2"
    viewBox="0 0 83 61"
    width="1em"
    height="1em"
    aria-labelledby={titleId}
    {...props}
  >
    {title ? <title id={titleId}>{title}</title> : null}
    <defs>
      <style>
        {
          ".cuban_svg__cls-1{fill:none;stroke:#000;stroke-miterlimit:10;stroke-width:3px}"
        }
      </style>
    </defs>
    <g id="cuban_svg__cuban">
      <path
        d="M72.5 20.5h-64l2-13.52c0-3.03 2.45-5.48 5.48-5.48h49.04c3.03 0 5.48 2.45 5.48 5.48zM81.5 30.66v6.68c0 1.75-1.41 3.16-3.16 3.16H4.66c-1.75 0-3.16-1.41-3.16-3.16v-6.68c0-1.75 1.41-3.16 3.16-3.16h7.77c1.03 0 1.94.68 2.28 1.69l.79 2.39c.35 1.03 1.77 1.09 2.2.1l.18-.42c1-2.29 3.19-3.76 5.6-3.76h54.86c1.75 0 3.16 1.41 3.16 3.16ZM65.53 59.5H17.47a5.23 5.23 0 0 1-5.23-4.97L11.5 40.5h60l-.74 14.03c-.15 2.78-2.45 4.97-5.23 4.97Z"
        className="cuban_svg__cls-1"
      />
      <path
        d="M80 24.02v3.48H23.48c-2.41 0-4.6 1.47-5.6 3.76l-.18.42c-.43.99-1.85.93-2.2-.1l-.79-2.39c-.34-1.01-1.25-1.69-2.28-1.69H3v-3.61c0-1.87 1.46-3.39 3.26-3.39h70.22c1.94 0 3.52 1.58 3.52 3.52Z"
        className="cuban_svg__cls-1"
      />
    </g>
  </svg>
);
export default SvgCuban;
