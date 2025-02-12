import * as React from "react";
const SvgSmoothieBar = ({ title, titleId, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    id="smoothie_bar_svg__Layer_2"
    data-name="Layer 2"
    viewBox="0 0 62.04 78.98"
    width="1em"
    height="1em"
    aria-labelledby={titleId}
    {...props}
  >
    {title ? <title id={titleId}>{title}</title> : null}
    <defs>
      <style>
        {
          ".smoothie_bar_svg__cls-1,.smoothie_bar_svg__cls-3,.smoothie_bar_svg__cls-4{fill:none;stroke:#000;stroke-miterlimit:10}.smoothie_bar_svg__cls-1,.smoothie_bar_svg__cls-4{stroke-linecap:round}.smoothie_bar_svg__cls-3,.smoothie_bar_svg__cls-4{stroke-width:3px}"
        }
      </style>
    </defs>
    <g id="smoothie_bar_svg__smoothie_bar" data-name="smoothie bar">
      <path
        d="M38.72 59.16a6.25 6.25 0 0 0-1.18 3.63c0 .59.09 1.17.25 1.71-3.02.71-5.25 3.26-5.25 6.29s2.1 5.43 4.99 6.23l-.03.46h-22l-3.27-49.1-.73-10.9h30z"
        className="smoothie_bar_svg__cls-3"
      />
      <path
        d="M20.43 17.48H11.5l.73 10.9c-.4.06-.81.1-1.23.1-5.25 0-9.5-5.6-9.5-12.5 0-3.39 1.03-6.47 2.69-8.72.74-1 1.7-1.1 2.76-.89.18.03.36.08.55.13 1.27.35 2.67.98 4 .98.99 0 1.87-.37 2.68-.71.46-.19.9-.37 1.31-.47.8-.2 1.53-.08 2.23.84 1.72 2.26 2.78 5.39 2.78 8.84 0 .51-.02 1.01-.07 1.5Z"
        className="smoothie_bar_svg__cls-3"
      />
      <path
        d="M14.92 6.31c-.25.12-.49.28-.74.46-.81.34-1.69.71-2.68.71-1.33 0-2.73-.63-4-.98-.19-.05-.37-.1-.55-.13-.02-2.4 1.04-4.39 2.74-4.79 2.11-.51 4.42 1.6 5.23 4.73Z"
        className="smoothie_bar_svg__cls-3"
      />
      <ellipse
        cx={39.5}
        cy={70.98}
        className="smoothie_bar_svg__cls-3"
        rx={7}
        ry={6.5}
      />
      <path
        d="M46.54 70.79c0 3.59-3.13 6.5-7 6.5-.7 0-1.37-.1-2.01-.27-2.89-.8-4.99-3.29-4.99-6.23s2.23-5.58 5.25-6.29c.19-.05.38-.09.58-.12q.57-.09 1.17-.09c3.23 0 5.94 2.03 6.75 4.79.16.54.25 1.12.25 1.71ZM60.54 70.79c0 3.59-3.13 6.5-7 6.5s-7-2.91-7-6.5c0-.65.1-1.27.29-1.86.64-2 2.29-3.6 4.41-4.27.72-.24 1.49-.37 2.3-.37 3.87 0 7 2.91 7 6.5Z"
        className="smoothie_bar_svg__cls-3"
      />
      <path
        d="M51.54 62.79c0 .65-.1 1.28-.3 1.87-2.12.67-3.77 2.27-4.41 4.27q-.27.09-.54.15c-.81-2.76-3.52-4.79-6.75-4.79q-.6 0-1.17.09c-.2.03-.39.07-.58.12-.16-.54-.25-1.12-.25-1.71 0-1.34.44-2.59 1.18-3.63 1.26-1.73 3.4-2.87 5.82-2.87 3.87 0 7 2.91 7 6.5Z"
        className="smoothie_bar_svg__cls-3"
      />
      <path
        d="M37.23 64.65s-1.73-7.6-4.73-7.39M45.88 56.41s1.62-7.93 3.62-7.93M54.62 63.98s1.76-8.06 4.45-6.72"
        className="smoothie_bar_svg__cls-4"
      />
      <path
        d="m10.58 26.97 1.49 1.48c2.03 2.01 4.82 2.55 7.29 1.41l3.95-1.83c1.46-.68 3.08-.66 4.53.04l3.66 1.78c2.38 1.15 5.1.73 7.14-1.12l1.94-1.75"
        className="smoothie_bar_svg__cls-3"
      />
      <path
        d="M4.5 11.48v2M6.5 15.48v2M8.5 23.48v3M4.5 20.48v3M15.5 9.48v2M17.5 14.48v3"
        className="smoothie_bar_svg__cls-1"
      />
      <path
        d="m33.5 30.48 7.08-22.01 9.92-5.99"
        style={{
          fill: "none",
          stroke: "#000",
          strokeLinejoin: "round",
          strokeWidth: 3,
        }}
      />
    </g>
  </svg>
);
export default SvgSmoothieBar;
