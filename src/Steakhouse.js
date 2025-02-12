import * as React from "react";
const SvgSteakhouse = ({ title, titleId, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    id="steakhouse_svg__Layer_2"
    data-name="Layer 2"
    viewBox="0 0 81.47 82"
    width="1em"
    height="1em"
    aria-labelledby={titleId}
    {...props}
  >
    {title ? <title id={titleId}>{title}</title> : null}
    <defs>
      <style>
        {
          ".steakhouse_svg__cls-1{fill:none;stroke:#000;stroke-miterlimit:10;stroke-width:3px}"
        }
      </style>
    </defs>
    <g id="steakhouse_svg__steakhouse">
      <path
        d="M37.78 80.5c-7.94 0-14.37-7.14-14.37-15.95V53.93c0-8.04-3.73-15.52-9.87-19.79L5.8 28.76a8.72 8.72 0 0 1-3.26-4.26C-1.03 14.32 4.95 2.32 15.24 1.54c.38-.03.76-.04 1.14-.04h26.16c8.6 0 15.15 8.58 13.73 18l-4.31 49.79c-.89 5.91-8.8 11.21-14.2 11.21ZM69.97 58.09h10v18.87c0 1.95-1.59 3.54-3.54 3.54h-2.92c-1.95 0-3.54-1.59-3.54-3.54V58.09ZM70.97 49.12h8v8.96h-8z"
        className="steakhouse_svg__cls-1"
      />
      <path
        d="M78.97 2.06v47.06h-8.18a3.82 3.82 0 0 1-3.82-3.82V14.06c0-6.62 5.38-12 12-12ZM37.87 75.46c-5.77 0-10.46-6.28-10.46-14.03v-9.34c0-3.63-.52-7.47-1.63-10.85-1.27-3.86-3.73-7.08-6.87-9.2l-2.11-1.42c-.4-.27-.8-.55-1.19-.84-.89-.66-2.88-2.34-4.6-3.82-2.15-1.84-3.58-4.61-3.78-7.64-.43-6.5 1.75-10.66 7.75-11.78.27-.05 7.05-.56 7.33-.56h19.04c6.26 0 11.02 7.54 9.99 15.83L48.21 65.6c-.65 5.2-6.41 9.85-10.33 9.85Z"
        className="steakhouse_svg__cls-1"
      />
      <path
        d="M44.97 15.01c0 .57 0 1.59-.6 1.59l-.6-.14c-.65-.16-1.31-.29-1.97-.39a1.43 1.43 0 0 0-1.66 1.4v6.17c0 1.29-.98 2.45-2.29 2.52a2.4 2.4 0 0 1-2.54-2.39v-6.3c0-.87-.79-1.53-1.66-1.4-.66.1-1.32.23-1.97.39l-.6.14c-.6 0-.6-1.03-.6-1.59 0-2.2 3.25-3.98 7.25-3.98s7.25 1.78 7.25 3.98Z"
        className="steakhouse_svg__cls-1"
      />
      <ellipse
        cx={74.97}
        cy={74.9}
        className="steakhouse_svg__cls-1"
        rx={1}
        ry={1.12}
      />
    </g>
  </svg>
);
export default SvgSteakhouse;
