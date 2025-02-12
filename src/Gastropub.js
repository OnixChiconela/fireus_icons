import * as React from "react";
const SvgGastropub = ({ title, titleId, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    id="gastropub_svg__Layer_2"
    data-name="Layer 2"
    viewBox="0 0 87.96 88"
    width="1em"
    height="1em"
    aria-labelledby={titleId}
    {...props}
  >
    {title ? <title id={titleId}>{title}</title> : null}
    <defs>
      <style>
        {
          ".gastropub_svg__cls-1,.gastropub_svg__cls-2{fill:none;stroke:#000;stroke-miterlimit:10;stroke-width:3px}.gastropub_svg__cls-2{stroke-linecap:round}"
        }
      </style>
    </defs>
    <g id="gastropub_svg__gastropub">
      <path
        d="m56.08 28.88-.23 2.62-.18 1.99-3.34 38.01-.06.74-.42 4.75c-.2 2.26-2.2 4.01-4.6 4.01h-31.5c-2.4 0-4.4-1.75-4.6-4.01L7.38 34.15c2.29 2.11 5.1 3.35 8.12 3.35.59 0 1.16-.05 1.73-.14h.01c4.9-.78 9.01-4.81 10.99-10.36.61-1.7 2.18-2.86 3.99-2.86h19.27c1.72 0 3.21.88 4.01 2.19.45.74.67 1.62.59 2.55ZM76.46 63.57h10v19.09c0 1.95-1.59 3.54-3.54 3.54H80c-1.95 0-3.54-1.59-3.54-3.54V63.57Z"
        className="gastropub_svg__cls-1"
      />
      <path
        d="M77.46 54.52h8v9.05h-8zM85.46 7v47.52h-8.18a3.82 3.82 0 0 1-3.82-3.82V19c0-6.62 5.38-12 12-12Z"
        className="gastropub_svg__cls-1"
      />
      <path
        d="m46.5 31.5-.03.22-4.94 39.5-.03.28M21.46 71.21l-4.22-33.85M31.5 31.5v40"
        className="gastropub_svg__cls-2"
      />
      <path
        d="M66.5 39.62v23.76c0 4.48-3.64 8.12-8.12 8.12h-6.05l3.34-38.01.18-1.99h2.53c4.48 0 8.12 3.64 8.12 8.12Z"
        className="gastropub_svg__cls-1"
      />
      <rect
        width={60}
        height={5}
        x={6.5}
        y={81.5}
        className="gastropub_svg__cls-1"
        rx={2.1}
        ry={2.1}
      />
      <path
        d="M55.58 24.84c0 .51-.03 1.01-.09 1.49-.8-1.31-2.29-2.19-4.01-2.19H32.39c-1.91 0-3.56 1.23-4.22 3.03-2 5.47-6.08 9.42-10.93 10.19h-.01c-.57.09-1.14.14-1.73.14-3.02 0-5.83-1.24-8.12-3.35C3.82 30.9 1.5 25.55 1.5 19.5c0-9.94 6.27-18 14-18 4.63 0 8.74 2.9 11.28 7.35.08.14.26.18.39.09 1.3-.86 2.81-1.33 4.41-1.33 4.42 0 8.1 3.66 8.85 8.49.07.45.53.65.85.38 1.48-1.24 3.32-1.98 5.3-1.98 4.97 0 9 4.63 9 10.34Z"
        className="gastropub_svg__cls-2"
      />
    </g>
  </svg>
);
export default SvgGastropub;
