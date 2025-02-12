import * as React from "react";
const SvgSecurityCamera = ({ title, titleId, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    id="security-camera_svg__Layer_2"
    data-name="Layer 2"
    viewBox="0 0 91.5 73.57"
    width="1em"
    height="1em"
    aria-labelledby={titleId}
    {...props}
  >
    {title ? <title id={titleId}>{title}</title> : null}
    <defs>
      <style>
        {
          ".security-camera_svg__cls-1{fill:none;stroke:#000;stroke-miterlimit:10;stroke-width:3px}"
        }
      </style>
    </defs>
    <g id="security-camera_svg__security-camera">
      <path
        d="M67.31 4.94V42.2c0 .76-.7 1.37-1.55 1.37H32.41c-.77 0-1.39-.5-1.53-1.16-.62-2.75-3.38-4.84-6.68-4.84s-6.06 2.08-6.68 4.84c-.15.66-.77 1.16-1.53 1.16H3.05c-.86 0-1.55-.61-1.55-1.37V4.94c0-.76.7-1.37 1.55-1.37h62.7c.86 0 1.55.61 1.55 1.37Z"
        className="security-camera_svg__cls-1"
      />
      <ellipse
        cx={24.19}
        cy={43.57}
        className="security-camera_svg__cls-1"
        rx={6.81}
        ry={6}
      />
      <path
        d="M24.19 49.57v8.46c0 3.06-2.81 5.54-6.29 5.54H1.5v-9.54M1.5 63.57v10M67.31 13.57h12.48v20H67.31z"
        className="security-camera_svg__cls-1"
      />
      <path
        d="m90 43.57-10.21-10v-20L90 3.57z"
        className="security-camera_svg__cls-1"
      />
      <rect
        width={17.02}
        height={6}
        x={7.17}
        y={9.57}
        className="security-camera_svg__cls-1"
        rx={0.83}
        ry={0.83}
      />
    </g>
  </svg>
);
export default SvgSecurityCamera;
