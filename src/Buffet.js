import * as React from "react";
const SvgBuffet = ({ title, titleId, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    id="buffet_svg__Layer_2"
    data-name="Layer 2"
    viewBox="0 0 83.06 97.51"
    width="1em"
    height="1em"
    aria-labelledby={titleId}
    {...props}
  >
    {title ? <title id={titleId}>{title}</title> : null}
    <defs>
      <style>
        {
          ".buffet_svg__cls-1,.buffet_svg__cls-2{fill:none;stroke:#000;stroke-miterlimit:10;stroke-width:3px}.buffet_svg__cls-2{stroke-linecap:round}"
        }
      </style>
    </defs>
    <g id="buffet_svg__buffet">
      <path
        d="M1.56 57.01h80v25c0 2.76-2.24 5-5 5h-70c-2.76 0-5-2.24-5-5v-25ZM11.56 87.01h9v9h-9zM61.56 87.01h9v9h-9zM11.56 36.16h30V46.5c0 2.41-1.96 4.37-4.37 4.37H15.93c-2.41 0-4.37-1.96-4.37-4.37V36.16Z"
        className="buffet_svg__cls-1"
      />
      <rect
        width={40}
        height={3.68}
        x={6.56}
        y={31.75}
        className="buffet_svg__cls-1"
        rx={1.24}
        ry={1.24}
      />
      <path
        d="M41.56 31.75h-30c0-2.64 1.46-5.03 3.81-6.76 1.67-1.23 3.8-2.13 6.19-2.54.96-.17 1.97-.26 3-.26h4c1.03 0 2.04.09 3 .26 5.73.99 10 4.78 10 9.3ZM15.56 50.86h5v3.25a1.9 1.9 0 0 1-1.9 1.9h-1.2a1.9 1.9 0 0 1-1.9-1.9v-3.25ZM32.56 50.86h5v3.25a1.9 1.9 0 0 1-1.9 1.9h-1.2a1.9 1.9 0 0 1-1.9-1.9v-3.25Z"
        className="buffet_svg__cls-1"
      />
      <path
        d="M31.56 22.19v.26c-.96-.17-1.97-.26-3-.26h-4c-1.03 0-2.04.09-3 .26v-.26c0-2.03 2.24-3.68 5-3.68 1.38 0 2.63.41 3.54 1.07.9.67 1.46 1.59 1.46 2.6ZM74.56 56.01h-16l-2-3.5h20zM74.56 52.01h-16l-2-3.5h20zM74.7 47.76h-16l-2-3.5h20zM74.7 43.76h-16l-2-3.5h20zM1.56 77.01h80M0 73.08h80"
        className="buffet_svg__cls-1"
      />
      <path
        d="M22.34 1.5c.98 1.7.99 3.04.8 3.97-.2.99-.61 1.44-.77 2.41-.24 1.51.38 2.7.95 3.49M29.4 1.58c.98 1.7.99 3.04.8 3.97-.2.99-.61 1.44-.77 2.41-.24 1.51.38 2.7.95 3.49"
        className="buffet_svg__cls-2"
      />
    </g>
  </svg>
);
export default SvgBuffet;
