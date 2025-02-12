import * as React from "react";
const SvgSecurityLight = ({ title, titleId, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    id="security-light_svg__Layer_2"
    data-name="Layer 2"
    viewBox="0 0 93.18 103"
    width="1em"
    height="1em"
    aria-labelledby={titleId}
    {...props}
  >
    {title ? <title id={titleId}>{title}</title> : null}
    <defs>
      <style>
        {
          ".security-light_svg__cls-1,.security-light_svg__cls-2{fill:none;stroke:#000;stroke-miterlimit:10;stroke-width:3px}.security-light_svg__cls-2{stroke-linecap:round}"
        }
      </style>
    </defs>
    <g id="security-light_svg__security-light">
      <path
        d="M1.5 11.33h5.56c7.97 0 14.44 6.47 14.44 14.44v51.62c0 7.97-6.47 14.44-14.44 14.44H1.5v-80.5ZM21.5 22.83h16c13.25 0 24 10.75 24 24v9.67c0 13.25-10.75 24-24 24h-16V22.83Z"
        className="security-light_svg__cls-1"
      />
      <circle
        cx={11.5}
        cy={21.83}
        r={2}
        className="security-light_svg__cls-1"
      />
      <path
        d="M91.68 51.5h-20M71.68 1.5l-15.4 15.92M71.68 101.5l-15.7-15.7"
        className="security-light_svg__cls-2"
      />
    </g>
  </svg>
);
export default SvgSecurityLight;
