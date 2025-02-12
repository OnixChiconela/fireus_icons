import * as React from "react";
const SvgPeruvian = ({ title, titleId, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    id="peruvian_svg__Layer_2"
    data-name="Layer 2"
    viewBox="0 0 83.87 76.63"
    width="1em"
    height="1em"
    aria-labelledby={titleId}
    {...props}
  >
    {title ? <title id={titleId}>{title}</title> : null}
    <defs>
      <style>
        {
          ".peruvian_svg__cls-1{fill:none;stroke:#000;stroke-miterlimit:10;stroke-width:3px}"
        }
      </style>
    </defs>
    <g id="peruvian_svg__peruvian">
      <path
        d="M61.5 36.13h.43-53s.01.01 0 0h-7L6.3 53.15c3.31 12.94 14.97 21.98 28.32 21.98h14.62c13.35 0 25.01-9.04 28.32-21.98l4.37-17.02z"
        className="peruvian_svg__cls-1"
      />
      <path
        d="m61.43 36.17-.02-.04h.09M21.53 36.13H8.93l.03.04s-.02-.03-.03-.04a9.94 9.94 0 0 1-1.94-7.35 9.96 9.96 0 0 1 3.83-6.63l6.08 7.94z"
        className="peruvian_svg__cls-1"
      />
      <path
        d="M16.9 30.09 6.49 28.71l-.82-.11M16.9 30.09l-.8 6.04M16.9 30.09l-7.89 6.04M62.803 20.21l8.223-18.231c5.032 2.27 7.274 8.195 5.004 13.227s-8.196 7.273-13.227 5.003Z"
        className="peruvian_svg__cls-1"
      />
      <path
        d="m66.91 11.1 9.82-3.72.78-.29M66.91 11.1l3.78 10.01.23.59M66.91 11.1l9.11 4.11M50.5 35.82l-.82-1.18 8.19-4.69.7-.4c1.81-1.03 3.74-1.64 5.65-1.83 2.53-.28 5.03.15 7.17 1.22 1.96.97 3.62 2.48 4.75 4.45l1.06 1.86c.16.28.29.57.4.88"
        className="peruvian_svg__cls-1"
      />
      <path
        d="M61.41 36.13H50.53l-1.6-1 8.94-5.18zM69.66 36.13l-.03-.06a3.95 3.95 0 0 0-2.38-1.86c-.99-.27-2.09-.17-3.06.38l-2.69 1.54"
        className="peruvian_svg__cls-1"
      />
      <path
        d="M64.22 27.71s1.48 1.48 2.19 2.73c.91 1.59.84 3.78.84 3.78M71.39 28.94s.83 2.71.61 4.07a6.4 6.4 0 0 1-1.4 3.12"
        className="peruvian_svg__cls-1"
      />
      <circle cx={55.48} cy={32.97} r={0.36} className="peruvian_svg__cls-1" />
      <path
        d="M25.29 36.13c1.09-1.57 2.55-2.8 4.23-3.63 2.15-1.07 4.64-1.5 7.17-1.22 1.91.19 3.84.8 5.65 1.83l.7.4 4.58 2.62"
        className="peruvian_svg__cls-1"
      />
      <path
        d="M47.62 36.13h-6.08l1.5-2.62zM33.8 36.13c.11-.68.32-1.46.71-2.13.67-1.18 2.04-2.57 2.18-2.72M28.88 36.13c-.03-1.42.64-3.63.64-3.63"
        className="peruvian_svg__cls-1"
      />
    </g>
  </svg>
);
export default SvgPeruvian;
