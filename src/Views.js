import * as React from "react";
const SvgViews = ({ title, titleId, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    id="views_svg__Layer_2"
    data-name="Layer 2"
    viewBox="0 0 83.88 81.72"
    width="1em"
    height="1em"
    aria-labelledby={titleId}
    {...props}
  >
    {title ? <title id={titleId}>{title}</title> : null}
    <defs>
      <style>
        {
          ".views_svg__cls-1{stroke-width:2px}.views_svg__cls-1,.views_svg__cls-2{fill:none;stroke:#000;stroke-miterlimit:10}.views_svg__cls-1{stroke-linecap:round}.views_svg__cls-2{stroke-width:3px}"
        }
      </style>
    </defs>
    <g id="views_svg__views">
      <path
        d="m43.38 51.22-4.56-8.17-.18-.32-4.38-8.06c-.81-1.48-2.94-1.47-3.73.02l-3.63 6.8a42.2 42.2 0 0 1-6.14 8.68l-9.22 10.05"
        style={{
          fill: "none",
          stroke: "#000",
          strokeMiterlimit: 10,
          strokeLinecap: "round",
          strokeWidth: 3,
        }}
      />
      <path
        d="m74.57 60.22-.41-.55c-5.17-6.94-9.56-14.44-13.09-22.35l-4.43-9.93c-1.92-3.23-6.6-3.23-8.52 0l-9.3 15.66 4.56 8.17M2.38 60.22h80v20h-80z"
        className="views_svg__cls-2"
      />
      <path
        d="m15.23 4.39-.86.88M5.35 14.45l-.86.88M15.33 15.23l-.88-.86M5.27 5.35l-.88-.86M18.71 9.77l-2.94.03M3.95 9.91 1 9.94M12.21 7.45c.67.65 1 1.51 1.01 2.37 0 .86-.31 1.73-.96 2.39-.65.67-1.51 1-2.37 1.01-.86 0-1.73-.31-2.39-.96s-1-1.51-1.01-2.37c0-.86.31-1.73.96-2.39s1.51-1 2.37-1.01c.86 0 1.73.31 2.39.96ZM9.77 1l.03 2.95M9.91 15.77l.03 2.94M44.88 11.72c0 1.66-1.34 3-3 3-1.37 0-2.52-.91-2.88-2.17-.43.11-.88.17-1.34.17-.75 0-1.47-.15-2.11-.43a3.98 3.98 0 0 1-3.67 2.43c-2.21 0-4-1.79-4-4s1.79-4 4-4q.345 0 .66.06c.45-2.31 2.57-4.06 5.12-4.06 2.88 0 5.22 2.24 5.22 5 0 .39-.05.77-.14 1.13 1.24.37 2.14 1.51 2.14 2.87ZM59.26 10.53s1.32-4.4 3.62-3.65"
        className="views_svg__cls-1"
      />
      <path
        d="M59.5 10.45s-1.32-4.4-3.62-3.65M65.83 15.43s1.32-4.4 3.62-3.65"
        className="views_svg__cls-1"
      />
      <path
        d="M66.07 15.35s-1.32-4.4-3.62-3.65M71.88 8.72s1.32-4.4 3.62-3.65"
        className="views_svg__cls-1"
      />
      <path d="M72.12 8.64s-1.32-4.4-3.62-3.65" className="views_svg__cls-1" />
      <path
        d="M12.38 60.22v20M22.38 60.22v20M32.38 60.22v20M42.38 60.22v20M52.38 60.22v20M62.38 60.22v20M72.38 60.22v20M11.54 60.22c-9.16 8-9.16 7-9.16 7M74.57 60.22s5.81 7 6.81 7"
        className="views_svg__cls-2"
      />
    </g>
  </svg>
);
export default SvgViews;
