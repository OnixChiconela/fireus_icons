import * as React from "react";
const SvgRules = ({ title, titleId, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    id="rules_svg__Layer_2"
    data-name="Layer 2"
    viewBox="0 0 73 83"
    width="1em"
    height="1em"
    aria-labelledby={titleId}
    {...props}
  >
    {title ? <title id={titleId}>{title}</title> : null}
    <defs>
      <style>
        {
          ".rules_svg__cls-1{fill:none;stroke:#000;stroke-miterlimit:10;stroke-width:3px}"
        }
      </style>
    </defs>
    <g id="rules_svg__rules">
      <path
        d="M51.5 71.5c0 4.82 3.42 8.85 7.96 9.79-.34.14-.71.21-1.1.21H4.64c-1.73 0-3.14-1.41-3.14-3.14V4.64c0-1.73 1.41-3.14 3.14-3.14h53.72c1.73 0 3.14 1.41 3.14 3.14V61.5c-5.52 0-10 4.48-10 10Z"
        className="rules_svg__cls-1"
      />
      <path
        d="M71.5 71.5c0 5.52-4.48 10-10 10q-1.05 0-2.04-.21c-4.54-.94-7.96-4.97-7.96-9.79 0-5.52 4.48-10 10-10s10 4.48 10 10ZM11.5 11.5h40M11.5 21.5h40M11.5 31.5h30"
        className="rules_svg__cls-1"
      />
    </g>
  </svg>
);
export default SvgRules;
