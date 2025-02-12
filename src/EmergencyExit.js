import * as React from "react";
const SvgEmergencyExit = ({ title, titleId, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    id="emergency-exit_svg__Layer_2"
    data-name="Layer 2"
    viewBox="0 0 91.5 71.67"
    width="1em"
    height="1em"
    aria-labelledby={titleId}
    {...props}
  >
    {title ? <title id={titleId}>{title}</title> : null}
    <defs>
      <style>
        {
          ".emergency-exit_svg__cls-2{fill:none;stroke:#000;stroke-miterlimit:10;stroke-width:3px}"
        }
      </style>
    </defs>
    <g id="emergency-exit_svg__emergency-exit">
      <path
        d="M38.5 1.5H90v68.67H38.5z"
        className="emergency-exit_svg__cls-2"
      />
      <path
        d="m89.24 69.91-24.99-8.33v-51.5L89.4 1.7M0 35.83h18.16"
        className="emergency-exit_svg__cls-2"
      />
      <path
        d="M15.75 44.06 30 35.83l-14.25-8.22z"
        style={{
          strokeWidth: 0,
        }}
      />
      <path d="M66.37 32.85v6" className="emergency-exit_svg__cls-2" />
    </g>
  </svg>
);
export default SvgEmergencyExit;
